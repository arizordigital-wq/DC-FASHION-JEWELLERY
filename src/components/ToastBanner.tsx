import {AlertCircle, CheckCircle2, Info, X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {useStore} from '../context/StoreContext';

export function ToastBanner() {
  const {toast, dismissToast} = useStore();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          initial={{opacity: 0, y: 16}}
          animate={{opacity: 1, y: 0}}
          exit={{opacity: 0, y: 16}}
          transition={{duration: 0.22}}
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-3 rounded-full border border-[#DCD4C9] bg-[#351421] px-4 py-3 text-xs font-medium text-white shadow-xl sm:right-6 sm:bottom-6"
        >
          {toast.tone === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D3B77E]" />}
          {toast.tone === 'error' && <AlertCircle className="h-4 w-4 shrink-0 text-[#F2A3A3]" />}
          {toast.tone === 'info' && <Info className="h-4 w-4 shrink-0 text-[#D3B77E]" />}
          <span className="leading-snug">{toast.message}</span>
          <button
            type="button"
            onClick={dismissToast}
            className="ml-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white/75 hover:bg-white/10 hover:text-white"
            aria-label="Dismiss notification"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
