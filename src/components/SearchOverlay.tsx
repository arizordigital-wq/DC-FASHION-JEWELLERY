import React, {useEffect, useMemo, useRef, useState} from 'react';
import {ArrowRight, Search, X} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {useRouter} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';
import {PRODUCTS} from '../data/catalogue';
import {JewelleryImage} from './JewelleryImage';

const RECENT_KEY = 'dc_fashion_recent_searches_v1';

export function SearchOverlay() {
  const {isSearchOpen, closeSearch, activeCategories} = useStore();
  const {navigate} = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [query, setQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(RECENT_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((s): s is string => typeof s === 'string').slice(0, 5)
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (isSearchOpen) {
      const t = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(t);
    }
  }, [isSearchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        closeSearch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isSearchOpen, closeSearch]);

  const trimmed = query.trim().toLowerCase();

  const matchingCategories = useMemo(() => {
    if (!trimmed) return activeCategories.slice(0, 4);
    return activeCategories.filter(
      (c) =>
        c.title.toLowerCase().includes(trimmed) ||
        c.description.toLowerCase().includes(trimmed) ||
        c.occasionFocus.toLowerCase().includes(trimmed)
    );
  }, [trimmed, activeCategories]);

  const matchingProducts = useMemo(() => {
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.categoryName.toLowerCase().includes(trimmed) ||
        p.jewelleryType.toLowerCase().includes(trimmed) ||
        p.colour.toLowerCase().includes(trimmed) ||
        p.occasion.some((occ) => occ.toLowerCase().includes(trimmed))
    );
  }, [trimmed]);

  const recordSearch = (term: string) => {
    const clean = term.trim();
    if (!clean) return;
    const next = [clean, ...recentSearches.filter((r) => r.toLowerCase() !== clean.toLowerCase())].slice(
      0,
      5
    );
    setRecentSearches(next);
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage error
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    recordSearch(query);
    closeSearch();
    navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search');
  };

  const handleGoTo = (path: string, recordTerm?: string) => {
    if (recordTerm) recordSearch(recordTerm);
    closeSearch();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-6 sm:p-8 sm:pt-14"
          role="dialog"
          aria-modal="true"
          aria-label="Search DC Fashion Jewellery"
        >
          <motion.div
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            transition={{duration: 0.25}}
            onClick={closeSearch}
            className="fixed inset-0 bg-[#191214]/45 backdrop-blur-sm"
          />

          <motion.div
            initial={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: -12, scale: 0.98}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: -12, scale: 0.98}}
            transition={{duration: 0.28, ease: [0.22, 1, 0.36, 1]}}
            className="glass-modal relative z-10 max-h-[85vh] w-full max-w-[860px] overflow-y-auto rounded-[20px] p-5 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#DCD4C9] pb-4">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#64243B]">
                Search Catalogue
              </p>
              <button
                type="button"
                onClick={closeSearch}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#292522] hover:bg-[#F1E9DD]"
                aria-label="Close search"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5">
              <label htmlFor="global-search-input" className="sr-only">
                Search jewellery designs or categories
              </label>
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-4 h-5 w-5 text-[#706963]" />
                <input
                  id="global-search-input"
                  ref={inputRef}
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Bridal, AD Diamond, Jhumkas, Bangles, Rings..."
                  className="w-full rounded-full border border-[#DCD4C9] bg-white py-3.5 pr-28 pl-12 text-sm text-[#292522] placeholder:text-[#928981] focus:border-[#64243B] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-24 px-2 py-1 text-xs font-medium text-[#706963] hover:text-[#292522]"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="submit"
                  className="absolute right-1.5 rounded-full bg-[#64243B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#351421]"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Recent Searches */}
            {recentSearches.length > 0 && !trimmed && (
              <div className="mt-5">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#706963]">
                  Recent Searches
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {recentSearches.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="rounded-full border border-[#DCD4C9] bg-[#FAF6EF] px-3.5 py-1.5 text-xs font-medium text-[#292522] transition-colors hover:border-[#64243B] hover:text-[#64243B]"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Live Results */}
            <div className="mt-7 grid grid-cols-1 gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#706963]">
                  {trimmed ? 'Matching Collections' : 'Suggested Collections'}
                </p>
                {matchingCategories.length === 0 ? (
                  <p className="mt-3 text-sm text-[#706963]">No matching categories.</p>
                ) : (
                  <ul className="mt-3 space-y-1.5">
                    {matchingCategories.map((cat) => (
                      <li key={cat.slug}>
                        <button
                          type="button"
                          onClick={() => handleGoTo(`/collections/${cat.slug}`, cat.title)}
                          className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#292522] transition-colors hover:bg-[#FAF6EF] hover:text-[#64243B]"
                        >
                          <span>{cat.title}</span>
                          <ArrowRight className="h-4 w-4 text-[#B9975B]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="md:col-span-7">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#706963]">
                    {trimmed ? 'Matching Designs' : 'Featured Showcase'}
                  </p>
                  {matchingProducts.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        handleGoTo(
                          trimmed ? `/search?q=${encodeURIComponent(query.trim())}` : '/search',
                          query.trim()
                        )
                      }
                      className="text-xs font-semibold text-[#64243B] hover:underline"
                    >
                      View all results
                    </button>
                  )}
                </div>

                {matchingProducts.length === 0 ? (
                  <div className="mt-4 rounded-[12px] border border-[#DCD4C9] bg-[#FAF6EF] p-5 text-center">
                    <p className="font-display text-xl text-[#292522]">
                      No designs matched "{query.trim()}"
                    </p>
                    <p className="mt-1 text-xs text-[#706963]">
                      Try searching for Bridal, AD Diamond, Jhumka, Bangles, or contact our store directly.
                    </p>
                  </div>
                ) : (
                  <div className="mt-3 space-y-2.5">
                    {matchingProducts.slice(0, 4).map((item) => (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => handleGoTo(`/product/${item.slug}`, item.name)}
                        className="flex w-full items-center gap-3.5 rounded-[12px] border border-[#292522]/8 bg-white p-2.5 text-left transition-colors hover:border-[#64243B]/40 hover:bg-[#FAF6EF]"
                      >
                        <div className="h-16 w-14 shrink-0 overflow-hidden rounded-lg bg-[#F1E9DD]">
                          <JewelleryImage src={item.primaryImage} alt={item.name} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#706963]">
                            {item.categoryName}
                          </p>
                          <p className="truncate font-display text-lg font-semibold text-[#292522]">
                            {item.name}
                          </p>
                          <p className="truncate text-xs text-[#706963]">
                            {item.jewelleryType}
                          </p>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
