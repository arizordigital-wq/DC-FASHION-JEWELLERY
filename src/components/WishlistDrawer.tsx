import {useEffect} from 'react';
import {ArrowRight, Heart, MessageSquare, Trash2, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {useRouter} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';
import {JewelleryImage} from './JewelleryImage';

export function WishlistDrawer() {
  const {
    isWishlistOpen,
    closeWishlist,
    wishlistProducts,
    removeFromWishlist,
    openEnquiryModal,
  } = useStore();
  const {navigate} = useRouter();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isWishlistOpen) {
        closeWishlist();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isWishlistOpen, closeWishlist]);

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved jewellery wishlist"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            onClick={closeWishlist}
            className="fixed inset-0 bg-[#191214]/45 backdrop-blur-xs"
          />

          <motion.aside
            initial={shouldReduceMotion ? {opacity: 0} : {x: '100%'}}
            animate={{x: 0, opacity: 1}}
            exit={shouldReduceMotion ? {opacity: 0} : {x: '100%'}}
            transition={{duration: 0.35, ease: [0.22, 1, 0.36, 1]}}
            className="glass-modal relative z-10 flex h-full w-full max-w-[420px] flex-col bg-[#FAF6EF]/95 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#DCD4C9] px-6 py-5">
              <div>
                <h2 className="font-display text-2xl font-medium text-[#292522]">
                  Saved Designs
                </h2>
                <p className="tabular-nums text-xs text-[#706963]">
                  {wishlistProducts.length} {wishlistProducts.length === 1 ? 'design' : 'designs'} saved
                </p>
              </div>
              <button
                type="button"
                onClick={closeWishlist}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#292522] hover:bg-[#F1E9DD]"
                aria-label="Close wishlist drawer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {wishlistProducts.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[#B9975B]/40 bg-[#F1E9DD] text-[#64243B]">
                    <Heart className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium text-[#292522]">
                    Your wishlist is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#706963]">
                    Save favourite bridal sets, AD diamond pieces, or festive bangles to enquire or show in-store.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      closeWishlist();
                      navigate('/collections');
                    }}
                    className="mt-6 rounded-full bg-[#64243B] px-6 py-3 text-xs font-semibold text-white transition-colors hover:bg-[#351421]"
                  >
                    Explore Collections
                  </button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {wishlistProducts.map((product) => (
                    <li
                      key={product.slug}
                      className="flex gap-4 rounded-[12px] border border-[#292522]/8 bg-white p-3"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          closeWishlist();
                          navigate(`/product/${product.slug}`);
                        }}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-lg bg-[#F1E9DD]"
                      >
                        <JewelleryImage src={product.primaryImage} alt={product.name} />
                      </button>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div>
                          <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#706963]">
                            {product.categoryName}
                          </p>
                          <button
                            type="button"
                            onClick={() => {
                              closeWishlist();
                              navigate(`/product/${product.slug}`);
                            }}
                            className="mt-0.5 block truncate text-left font-display text-lg font-semibold text-[#292522] hover:text-[#64243B]"
                          >
                            {product.name}
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              closeWishlist();
                              openEnquiryModal(product);
                            }}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#64243B] hover:text-[#351421]"
                          >
                            <MessageSquare className="h-3.5 w-3.5" />
                            <span>Enquire</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => removeFromWishlist(product.slug)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#706963] hover:bg-[#F1E9DD] hover:text-[#B33A3A]"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {wishlistProducts.length > 0 && (
              <div className="space-y-2.5 border-t border-[#DCD4C9] bg-white px-6 py-4">
                <button
                  type="button"
                  onClick={() => {
                    closeWishlist();
                    openEnquiryModal(wishlistProducts[0]);
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#64243B] px-5 text-xs font-semibold text-white transition-colors hover:bg-[#351421]"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Enquire About Saved Designs</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeWishlist();
                    navigate('/wishlist');
                  }}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#64243B] px-5 text-xs font-semibold text-[#64243B] transition-colors hover:bg-[#FAF6EF]"
                >
                  <span>Open Full Wishlist Page</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
