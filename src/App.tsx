import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {AnnouncementBar} from './components/AnnouncementBar';
import {EnquiryModal} from './components/EnquiryModal';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {OwnerSettingsDrawer} from './components/OwnerSettingsDrawer';
import {QuickViewModal} from './components/QuickViewModal';
import {SearchOverlay} from './components/SearchOverlay';
import {ToastBanner} from './components/ToastBanner';
import {WishlistDrawer} from './components/WishlistDrawer';
import {Link, RouterProvider, useRouter} from './context/RouterContext';
import {StoreProvider} from './context/StoreContext';
import {AboutPage} from './pages/AboutPage';
import {CategoryPage} from './pages/CategoryPage';
import {CollectionsIndexPage} from './pages/CollectionsIndexPage';
import {ContactPage} from './pages/ContactPage';
import {GalleryPage} from './pages/GalleryPage';
import {HomePage} from './pages/HomePage';
import {LegalPage} from './pages/LegalPage';
import {ProductDetailPage} from './pages/ProductDetailPage';
import {ReviewsPage} from './pages/ReviewsPage';
import {SearchPage} from './pages/SearchPage';
import {VisitStorePage} from './pages/VisitStorePage';
import {WishlistPage} from './pages/WishlistPage';

function NotFoundView() {
  return (
    <div className="mx-auto max-w-[760px] px-4 py-24 text-center sm:px-7">
      <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
        Page Not Found
      </p>
      <h1 className="mt-2 font-display text-5xl font-medium text-[#292522]">
        We Could Not Find That Page
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-[#706963]">
        Explore our jewellery collections or visit our showroom details at Crystal Plaza, Malad West.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex min-h-[44px] items-center rounded-full bg-[#64243B] px-7 text-xs font-semibold text-white hover:bg-[#351421]"
        >
          Return Home
        </Link>
        <Link
          to="/collections"
          className="inline-flex min-h-[44px] items-center rounded-full border border-[#64243B] px-7 text-xs font-semibold text-[#64243B] hover:bg-[#F1E9DD]"
        >
          View Collections
        </Link>
      </div>
    </div>
  );
}

function PageContent() {
  const {pathname} = useRouter();
  const shouldReduceMotion = useReducedMotion();

  const renderRoute = () => {
    if (pathname === '/') return <HomePage />;
    if (pathname === '/about') return <AboutPage />;
    if (pathname === '/collections') return <CollectionsIndexPage />;
    if (pathname.startsWith('/collections/')) {
      const slug = pathname.replace('/collections/', '');
      return <CategoryPage categorySlug={slug} mode="category" />;
    }
    if (pathname === '/new-arrivals') return <CategoryPage mode="new-arrivals" />;
    if (pathname.startsWith('/product/')) {
      const slug = pathname.replace('/product/', '');
      return <ProductDetailPage slug={slug} />;
    }
    if (pathname === '/gallery') return <GalleryPage />;
    if (pathname === '/reviews') return <ReviewsPage />;
    if (pathname === '/contact') return <ContactPage />;
    if (pathname === '/visit-store') return <VisitStorePage />;
    if (pathname === '/wishlist') return <WishlistPage />;
    if (pathname === '/search') return <SearchPage />;
    if (pathname === '/privacy-policy') return <LegalPage type="privacy" />;
    if (pathname === '/terms-and-conditions') return <LegalPage type="terms" />;
    return <NotFoundView />;
  };

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={pathname}
        initial={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: 10}}
        animate={{opacity: 1, y: 0}}
        exit={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: -6}}
        transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
        className="min-h-[65vh]"
      >
        {renderRoute()}
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <StoreProvider>
        <div className="flex min-h-screen flex-col bg-[#FAF6EF] text-[#292522]">
          <AnnouncementBar />
          <Header />
          <div className="flex-1">
            <PageContent />
          </div>
          <Footer />

          {/* Global Interactive Overlays & Drawers */}
          <SearchOverlay />
          <WishlistDrawer />
          <QuickViewModal />
          <EnquiryModal />
          <OwnerSettingsDrawer />
          <ToastBanner />
        </div>
      </StoreProvider>
    </RouterProvider>
  );
}
