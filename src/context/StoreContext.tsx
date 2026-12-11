import React, {createContext, useCallback, useContext, useEffect, useState} from 'react';
import {BRAND_INFO, CATEGORIES, PRODUCTS} from '../data/catalogue';
import type {ProductItem, StoreConfig} from '../types/store';

interface ToastState {
  id: number;
  message: string;
  tone: 'success' | 'info' | 'error';
}

interface StoreContextValue {
  storeConfig: StoreConfig;
  isConfigLoaded: boolean;
  updateStoreConfigState: (next: StoreConfig) => void;
  refreshStoreConfig: () => Promise<void>;
  activeCategories: typeof CATEGORIES;
  wishlistSlugs: string[];
  wishlistProducts: ProductItem[];
  isWishlisted: (slug: string) => boolean;
  toggleWishlist: (product: ProductItem) => void;
  removeFromWishlist: (slug: string) => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isWishlistOpen: boolean;
  openWishlist: () => void;
  closeWishlist: () => void;
  quickViewProduct: ProductItem | null;
  openQuickView: (product: ProductItem) => void;
  closeQuickView: () => void;
  enquiryProduct: ProductItem | null;
  openEnquiryModal: (product?: ProductItem | null) => void;
  isEnquiryModalOpen: boolean;
  closeEnquiryModal: () => void;
  isOwnerPanelOpen: boolean;
  openOwnerPanel: () => void;
  closeOwnerPanel: () => void;
  toast: ToastState | null;
  showToast: (message: string, tone?: 'success' | 'info' | 'error') => void;
  dismissToast: () => void;
}

const DEFAULT_CONFIG: StoreConfig = {
  announcementMessage: 'Discover Beautiful Jewellery for Every Occasion.',
  businessHours: BRAND_INFO.defaultHours,
  hoursVerified: false,
  hoursNote: 'Store hours subject to owner verification prior to publishing.',
  whatsappConfirmed: false,
  googleReviewsUrl: '',
  instagramUrl: '',
  enabledCategories: CATEGORIES.map((c) => c.slug),
  updatedAt: new Date().toISOString(),
};

const WISHLIST_STORAGE_KEY = 'dc_fashion_jewellery_wishlist_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({children}: {children: React.ReactNode}) {
  const [storeConfig, setStoreConfig] = useState<StoreConfig>(DEFAULT_CONFIG);
  const [isConfigLoaded, setIsConfigLoaded] = useState(false);

  const [wishlistSlugs, setWishlistSlugs] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed)
        ? parsed.filter((s): s is string => typeof s === 'string')
        : [];
    } catch {
      return [];
    }
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<ProductItem | null>(null);
  const [enquiryProduct, setEnquiryProduct] = useState<ProductItem | null>(null);
  const [isEnquiryModalOpen, setIsEnquiryModalOpen] = useState(false);
  const [isOwnerPanelOpen, setIsOwnerPanelOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  const showToast = useCallback(
    (message: string, tone: 'success' | 'info' | 'error' = 'info') => {
      setToast({id: Date.now(), message, tone});
    },
    []
  );

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3600);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const refreshStoreConfig = useCallback(async () => {
    try {
      const res = await fetch('/api/store-config');
      if (res.ok) {
        const data = (await res.json()) as StoreConfig;
        setStoreConfig(data);
      }
    } catch {
      // Retain default config gracefully if offline
    } finally {
      setIsConfigLoaded(true);
    }
  }, []);

  useEffect(() => {
    void refreshStoreConfig();
  }, [refreshStoreConfig]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistSlugs));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistSlugs]);

  const isWishlisted = useCallback(
    (slug: string) => wishlistSlugs.includes(slug),
    [wishlistSlugs]
  );

  const toggleWishlist = useCallback(
    (product: ProductItem) => {
      setWishlistSlugs((prev) => {
        if (prev.includes(product.slug)) {
          showToast(`Removed "${product.name}" from your wishlist.`, 'info');
          return prev.filter((s) => s !== product.slug);
        }
        showToast(`Saved "${product.name}" to your wishlist.`, 'success');
        return [product.slug, ...prev];
      });
    },
    [showToast]
  );

  const removeFromWishlist = useCallback(
    (slug: string) => {
      setWishlistSlugs((prev) => prev.filter((s) => s !== slug));
      showToast('Removed design from your wishlist.', 'info');
    },
    [showToast]
  );

  const activeCategories = CATEGORIES.filter((cat) =>
    storeConfig.enabledCategories.includes(cat.slug)
  );

  const wishlistProducts = wishlistSlugs
    .map((slug) => PRODUCTS.find((p) => p.slug === slug))
    .filter((p): p is ProductItem => Boolean(p));

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);
  const openWishlist = useCallback(() => setIsWishlistOpen(true), []);
  const closeWishlist = useCallback(() => setIsWishlistOpen(false), []);
  const openQuickView = useCallback((p: ProductItem) => setQuickViewProduct(p), []);
  const closeQuickView = useCallback(() => setQuickViewProduct(null), []);
  const openEnquiryModal = useCallback((p?: ProductItem | null) => {
    setEnquiryProduct(p || null);
    setIsEnquiryModalOpen(true);
  }, []);
  const closeEnquiryModal = useCallback(() => {
    setIsEnquiryModalOpen(false);
    setEnquiryProduct(null);
  }, []);
  const openOwnerPanel = useCallback(() => setIsOwnerPanelOpen(true), []);
  const closeOwnerPanel = useCallback(() => setIsOwnerPanelOpen(false), []);

  // Lock background scroll whenever any modal/drawer is open
  useEffect(() => {
    const anyOverlayOpen =
      isSearchOpen ||
      isWishlistOpen ||
      Boolean(quickViewProduct) ||
      isEnquiryModalOpen ||
      isOwnerPanelOpen;
    if (anyOverlayOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isSearchOpen, isWishlistOpen, quickViewProduct, isEnquiryModalOpen, isOwnerPanelOpen]);

  return (
    <StoreContext.Provider
      value={{
        storeConfig,
        isConfigLoaded,
        updateStoreConfigState: setStoreConfig,
        refreshStoreConfig,
        activeCategories,
        wishlistSlugs,
        wishlistProducts,
        isWishlisted,
        toggleWishlist,
        removeFromWishlist,
        isSearchOpen,
        openSearch,
        closeSearch,
        isWishlistOpen,
        openWishlist,
        closeWishlist,
        quickViewProduct,
        openQuickView,
        closeQuickView,
        enquiryProduct,
        openEnquiryModal,
        isEnquiryModalOpen,
        closeEnquiryModal,
        isOwnerPanelOpen,
        openOwnerPanel,
        closeOwnerPanel,
        toast,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
