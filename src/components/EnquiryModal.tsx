import {useEffect} from 'react';
import {Phone, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {useStore} from '../context/StoreContext';
import {BRAND_INFO} from '../data/catalogue';
import {ContactForm} from './ContactForm';

export function EnquiryModal() {
  const {isEnquiryModalOpen, closeEnquiryModal, enquiryProduct} = useStore();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isEnquiryModalOpen) {
        closeEnquiryModal();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isEnquiryModalOpen, closeEnquiryModal]);

  return (
    <AnimatePresence>
      {isEnquiryModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Send jewellery enquiry"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            onClick={closeEnquiryModal}
            className="fixed inset-0 bg-[#191214]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={shouldReduceMotion ? {opacity: 0} : {opacity: 0, scale: 0.96, y: 12}}
            animate={{opacity: 1, scale: 1, y: 0}}
            exit={shouldReduceMotion ? {opacity: 0} : {opacity: 0, scale: 0.96, y: 12}}
            transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
            className="glass-modal relative z-10 max-h-[90vh] w-full max-w-[620px] overflow-y-auto rounded-[20px] bg-white/95 p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#DCD4C9] pb-4">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
                  DC Fashion Jewellery · Malad West
                </p>
                <h2 className="mt-1 font-display text-3xl font-medium text-[#292522]">
                  {enquiryProduct ? `Enquire: ${enquiryProduct.name}` : 'Send an Enquiry'}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeEnquiryModal}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#292522] hover:bg-[#F1E9DD]"
                aria-label="Close enquiry modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5">
              <ContactForm initialProduct={enquiryProduct} compact />
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCD4C9] pt-4 text-xs text-[#706963]">
              <span>Prefer speaking directly with our staff?</span>
              <a
                href={BRAND_INFO.phoneHref}
                className="tabular-nums inline-flex items-center gap-1.5 font-semibold text-[#64243B] hover:underline"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
