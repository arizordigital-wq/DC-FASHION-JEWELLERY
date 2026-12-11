import React, {useEffect, useRef, useState} from 'react';
import {
  ChevronDown,
  ChevronRight,
  Heart,
  MapPin,
  Menu,
  Phone,
  Search,
  X,
} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {Link, useRouter} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';
import {BRAND_INFO, CAMPAIGN_IMAGES} from '../data/catalogue';
import {JewelleryImage} from './JewelleryImage';

export function Header() {
  const {pathname} = useRouter();
  const {
    activeCategories,
    wishlistSlugs,
    openSearch,
    openWishlist,
    storeConfig,
  } = useStore();

  const [isScrolled, setIsScrolled] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCollectionsExpanded, setMobileCollectionsExpanded] = useState(true);
  const closeTimeoutRef = useRef<number | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMegaMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const handleMegaEnter = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setMegaMenuOpen(true);
  };

  const handleMegaLeave = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setMegaMenuOpen(false);
    }, 150);
  };

  const navItems = [
    {label: 'Home', to: '/'},
    {label: 'About Us', to: '/about'},
    {label: 'Collections', to: '/collections', hasMega: true},
    {label: 'New Arrivals', to: '/new-arrivals'},
    {label: 'Gallery', to: '/gallery'},
    {label: 'Contact', to: '/contact'},
  ];

  const isActiveRoute = (to: string) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'glass-nav'
            : 'border-b border-[#292522]/10 bg-[#FAF6EF]/95'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:h-[74px] sm:px-7 lg:h-[88px] lg:gap-8 lg:px-12 xl:px-16">
          {/* Left: Brand Mark */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#292522] transition-colors hover:bg-[#F1E9DD] lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link
              to="/"
              className="font-display text-lg font-semibold tracking-[0.06em] text-[#351421] whitespace-nowrap shrink-0 sm:text-xl lg:text-[22px]"
            >
              DC FASHION JEWELLERY
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 lg:flex xl:gap-8"
          >
            {navItems.map((item) => {
              const active = isActiveRoute(item.to);
              if (item.hasMega) {
                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={handleMegaEnter}
                    onMouseLeave={handleMegaLeave}
                  >
                    <Link
                      to={item.to}
                      onFocus={handleMegaEnter}
                      className={`group inline-flex items-center gap-1 py-2 text-[13px] font-medium tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                        active
                          ? 'text-[#64243B]'
                          : 'text-[#292522] hover:text-[#64243B]'
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${
                          megaMenuOpen ? 'rotate-180 text-[#64243B]' : ''
                        }`}
                      />
                      <span
                        className={`absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-[#64243B] transition-transform duration-200 ${
                          active
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }`}
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`group relative py-2 text-[13px] font-medium tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'text-[#64243B]'
                      : 'text-[#292522] hover:text-[#64243B]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute right-0 bottom-0 left-0 h-[1.5px] origin-left bg-[#64243B] transition-transform duration-200 ${
                      active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Utility Actions */}
          <div className="flex items-center gap-1.5 shrink-0 sm:gap-2.5">
            <button
              type="button"
              onClick={openSearch}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#292522] transition-colors hover:bg-[#F1E9DD] hover:text-[#64243B]"
              aria-label="Search jewellery catalogue"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={openWishlist}
              className="relative inline-flex h-11 w-11 items-center justify-center rounded-full text-[#292522] transition-colors hover:bg-[#F1E9DD] hover:text-[#64243B]"
              aria-label={`Open wishlist (${wishlistSlugs.length} saved)`}
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.75} />
              {wishlistSlugs.length > 0 && (
                <span className="tabular-nums absolute top-1.5 right-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#64243B] px-1 text-[10px] font-semibold text-white">
                  {wishlistSlugs.length}
                </span>
              )}
            </button>

            <Link
              to="/visit-store"
              className="hidden h-10 items-center gap-1.5 rounded-full border border-[#64243B] px-4 text-xs font-semibold tracking-[0.04em] text-[#64243B] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#64243B] hover:text-white sm:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Visit Store</span>
            </Link>
          </div>
        </div>

        {/* Desktop Collection Mega Menu */}
        <AnimatePresence>
          {megaMenuOpen && (
            <motion.div
              initial={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: -6}}
              animate={{opacity: 1, y: 0}}
              exit={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: -6}}
              transition={{duration: 0.22, ease: [0.22, 1, 0.36, 1]}}
              onMouseEnter={handleMegaEnter}
              onMouseLeave={handleMegaLeave}
              className="glass-modal absolute right-0 left-0 z-30 hidden border-t border-[#DCD4C9]/80 lg:block"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-8 px-12 py-8 xl:px-16">
                <div className="col-span-8">
                  <div className="mb-4 flex items-center justify-between border-b border-[#DCD4C9] pb-3">
                    <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#706963]">
                      Curated Store Collections
                    </p>
                    <Link
                      to="/collections"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#64243B] hover:text-[#351421]"
                    >
                      <span>View All Collections</span>
                      <ChevronRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                    {activeCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        to={`/collections/${cat.slug}`}
                        className="group rounded-lg p-2.5 transition-colors hover:bg-[#FAF6EF]"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-display text-xl font-medium text-[#292522] transition-colors group-hover:text-[#64243B]">
                            {cat.title}
                          </span>
                          <ChevronRight className="h-4 w-4 text-[#B9975B] opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
                        </div>
                        <p className="mt-1 line-clamp-1 text-xs text-[#706963]">
                          {cat.description}
                        </p>
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="col-span-4">
                  <Link
                    to="/collections/bridal-jewellery"
                    className="group relative block overflow-hidden rounded-[14px] bg-[#351421]"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <JewelleryImage
                        src={CAMPAIGN_IMAGES.bridalBanner}
                        alt="Illustrative bridal kundan choker and maang tikka showcase"
                        imgClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4 text-white">
                      <span className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#D3B77E]">
                        Editorial Showcase · Illustrative
                      </span>
                      <p className="mt-1 font-display text-xl font-medium">
                        Bridal & Festive Styling
                      </p>
                      <p className="mt-1 text-xs text-[#E8DED5]">
                        Visit Crystal Plaza, Malad West · {storeConfig.businessHours}
                      </p>
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile menu">
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.25}}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#191214]/45 backdrop-blur-xs"
            />
            <motion.aside
              initial={shouldReduceMotion ? {opacity: 0} : {x: '-100%'}}
              animate={{x: 0, opacity: 1}}
              exit={shouldReduceMotion ? {opacity: 0} : {x: '-100%'}}
              transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
              className="fixed top-0 bottom-0 left-0 flex w-full max-w-[360px] flex-col bg-[#FAF6EF] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#DCD4C9] px-5 py-4">
                <Link
                  to="/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-display text-lg font-semibold tracking-[0.06em] text-[#351421]"
                >
                  DC FASHION JEWELLERY
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#292522] hover:bg-[#F1E9DD]"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6">
                <nav className="space-y-1">
                  <Link
                    to="/"
                    className="flex min-h-[44px] items-center justify-between border-b border-[#DCD4C9]/60 py-2.5 text-sm font-medium text-[#292522]"
                  >
                    Home
                  </Link>
                  <Link
                    to="/about"
                    className="flex min-h-[44px] items-center justify-between border-b border-[#DCD4C9]/60 py-2.5 text-sm font-medium text-[#292522]"
                  >
                    About Us
                  </Link>

                  <div className="border-b border-[#DCD4C9]/60 py-1">
                    <button
                      type="button"
                      onClick={() => setMobileCollectionsExpanded((v) => !v)}
                      className="flex min-h-[44px] w-full items-center justify-between py-2 text-sm font-medium text-[#292522]"
                      aria-expanded={mobileCollectionsExpanded}
                    >
                      <span>Collections</span>
                      <ChevronDown
                        className={`h-4 w-4 text-[#64243B] transition-transform ${
                          mobileCollectionsExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {mobileCollectionsExpanded && (
                      <div className="mb-2 space-y-1 pl-3">
                        <Link
                          to="/collections"
                          className="flex min-h-[40px] items-center text-xs font-semibold tracking-[0.06em] uppercase text-[#64243B]"
                        >
                          All Collections
                        </Link>
                        {activeCategories.map((cat) => (
                          <Link
                            key={cat.slug}
                            to={`/collections/${cat.slug}`}
                            className="flex min-h-[40px] items-center text-sm text-[#706963] hover:text-[#64243B]"
                          >
                            {cat.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <Link
                    to="/new-arrivals"
                    className="flex min-h-[44px] items-center justify-between border-b border-[#DCD4C9]/60 py-2.5 text-sm font-medium text-[#292522]"
                  >
                    New Arrivals
                  </Link>
                  <Link
                    to="/gallery"
                    className="flex min-h-[44px] items-center justify-between border-b border-[#DCD4C9]/60 py-2.5 text-sm font-medium text-[#292522]"
                  >
                    Gallery
                  </Link>
                  <Link
                    to="/reviews"
                    className="flex min-h-[44px] items-center justify-between border-b border-[#DCD4C9]/60 py-2.5 text-sm font-medium text-[#292522]"
                  >
                    Customer Reviews
                  </Link>
                  <Link
                    to="/contact"
                    className="flex min-h-[44px] items-center justify-between border-b border-[#DCD4C9]/60 py-2.5 text-sm font-medium text-[#292522]"
                  >
                    Contact
                  </Link>
                </nav>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openSearch();
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#DCD4C9] bg-white px-4 text-xs font-semibold text-[#292522]"
                  >
                    <Search className="h-4 w-4 text-[#64243B]" />
                    <span>Search</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      openWishlist();
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#DCD4C9] bg-white px-4 text-xs font-semibold text-[#292522]"
                  >
                    <Heart className="h-4 w-4 text-[#64243B]" />
                    <span>Wishlist ({wishlistSlugs.length})</span>
                  </button>
                </div>
              </div>

              <div className="border-t border-[#DCD4C9] bg-[#F5F0E8] px-5 py-4 space-y-2.5">
                <a
                  href={BRAND_INFO.phoneHref}
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#64243B] px-5 text-xs font-semibold text-white"
                >
                  <Phone className="h-4 w-4" />
                  <span className="tabular-nums">Call {BRAND_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={BRAND_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#64243B] px-5 text-xs font-semibold text-[#64243B]"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Get Store Directions</span>
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
