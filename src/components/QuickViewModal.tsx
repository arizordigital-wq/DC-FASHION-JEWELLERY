import {useEffect} from 'react';
import {ArrowRight, Heart, MessageSquare, Phone, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {useRouter} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';
import {BRAND_INFO} from '../data/catalogue';
import {JewelleryImage} from './JewelleryImage';

export function QuickViewModal() {
  const {
    quickViewProduct,
    closeQuickView,
    isWishlisted,
    toggleWishlist,
    openEnquiryModal,
  } = useStore();
  const {navigate} = useRouter();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && quickViewProduct) {
        closeQuickView();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [quickViewProduct, closeQuickView]);

  const saved = quickViewProduct ? isWishlisted(quickViewProduct.slug) : false;

  return (
    <AnimatePresence>
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${quickViewProduct.name}`}
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            onClick={closeQuickView}
            className="fixed inset-0 bg-[#191214]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={shouldReduceMotion ? {opacity: 0} : {opacity: 0, scale: 0.96, y: 10}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={shouldReduceMotion ? {opacity: 0} : {opacity: 0, scale: 0.96, y: 10}}
            transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
            className="glass-modal relative z-10 max-h-[90vh] w-full max-w-[820px] overflow-y-auto rounded-[20px] bg-white/95 shadow-2xl"
          >
            <button
              type="button"
              onClick={closeQuickView}
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#292522] shadow-sm hover:bg-[#F1E9DD]"
              aria-label="Close quick view"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="aspect-[4/5] bg-[#F1E9DD] md:col-span-6">
                <JewelleryImage
                  src={quickViewProduct.primaryImage}
                  alt={quickViewProduct.name}
                  fallbackTitle={quickViewProduct.name}
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.1em] uppercase text-[#8D6C37]">
                    {quickViewProduct.categoryName} · {quickViewProduct.designStyle}
                  </p>
                  <h2 className="mt-2 font-display text-3xl leading-tight font-medium text-[#292522]">
                    {quickViewProduct.name}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#706963]">
                    {quickViewProduct.description}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-[#DCD4C9] pt-4 text-xs text-[#706963]">
                    <div className="flex justify-between gap-4">
                      <span className="font-medium text-[#292522]">Type</span>
                      <span className="text-right">{quickViewProduct.jewelleryType}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="font-medium text-[#292522]">Occasion</span>
                      <span className="text-right">{quickViewProduct.occasion.join(', ')}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="font-medium text-[#292522]">Tone</span>
                      <span className="text-right">{quickViewProduct.colour}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="font-medium text-[#292522]">Showcase Note</span>
                      <span className="text-right">Illustrative visual · Store enquiry</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      const target = quickViewProduct;
                      closeQuickView();
                      openEnquiryModal(target);
                    }}
                    className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#64243B] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#351421]"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Enquire About This Design</span>
                  </button>

                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => toggleWishlist(quickViewProduct)}
                      className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border px-4 text-xs font-semibold transition-colors ${
                        saved
                          ? 'border-[#64243B] bg-[#64243B]/10 text-[#64243B]'
                          : 'border-[#DCD4C9] text-[#292522] hover:border-[#64243B]'
                      }`}
                    >
                      <Heart className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
                      <span>{saved ? 'Saved' : 'Save'}</span>
                    </button>

                    <a
                      href={BRAND_INFO.phoneHref}
                      className="flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#B9975B] px-4 text-xs font-semibold text-[#8D6C37] transition-colors hover:bg-[#FAF6EF]"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call Store</span>
                    </a>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      const slug = quickViewProduct.slug;
                      closeQuickView();
                      navigate(`/product/${slug}`);
                    }}
                    className="inline-flex w-full items-center justify-center gap-1.5 pt-2 text-xs font-semibold text-[#64243B] hover:underline"
                  >
                    <span>Open Full Product Page</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
