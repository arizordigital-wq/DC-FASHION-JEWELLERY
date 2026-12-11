import React, {useEffect, useMemo, useState} from 'react';
import {Search} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {CollectionCard} from '../components/CollectionCard';
import {ProductCard} from '../components/ProductCard';
import {useRouter} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';
import {PRODUCTS} from '../data/catalogue';

export function SearchPage() {
  const {search, navigate, setPageMeta} = useRouter();
  const {activeCategories} = useStore();

  const initialQuery = useMemo(() => {
    const params = new URLSearchParams(search);
    return params.get('q') || '';
  }, [search]);

  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setPageMeta(
      initialQuery
        ? `Search: ${initialQuery} – DC Fashion Jewellery`
        : 'Search Catalogue – DC Fashion Jewellery',
      'Search bridal jewellery, American Diamond sets, earrings, necklaces, bangles, and rings at DC Fashion Jewellery.'
    );
  }, [initialQuery, setPageMeta]);

  const trimmed = query.trim().toLowerCase();

  const matchingProducts = useMemo(() => {
    if (!trimmed) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.categoryName.toLowerCase().includes(trimmed) ||
        p.jewelleryType.toLowerCase().includes(trimmed) ||
        p.designStyle.toLowerCase().includes(trimmed) ||
        p.colour.toLowerCase().includes(trimmed) ||
        p.occasion.some((o) => o.toLowerCase().includes(trimmed))
    );
  }, [trimmed]);

  const matchingCategories = useMemo(() => {
    if (!trimmed) return [];
    return activeCategories.filter(
      (c) =>
        c.title.toLowerCase().includes(trimmed) ||
        c.description.toLowerCase().includes(trimmed)
    );
  }, [trimmed, activeCategories]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(query.trim() ? `/search?q=${encodeURIComponent(query.trim())}` : '/search');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-7 lg:px-12 lg:py-16 xl:px-16">
      <Breadcrumbs items={[{label: 'Search'}]} />

      <div className="max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
          Catalogue Search
        </p>
        <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-tight font-medium text-[#292522]">
          Search Jewellery & Collections
        </h1>

        <form onSubmit={handleSubmit} className="mt-6 flex gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[#706963]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Bridal, AD Diamond, Jhumka, Bangles, Rings..."
              aria-label="Search jewellery catalogue"
              className="w-full rounded-full border border-[#DCD4C9] bg-white py-3 pr-5 pl-11 text-sm text-[#292522] focus:border-[#64243B] focus:outline-none"
            />
          </div>
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                navigate('/search');
              }}
              className="rounded-full border border-[#DCD4C9] bg-white px-5 text-xs font-semibold text-[#706963] hover:text-[#292522]"
            >
              Clear
            </button>
          )}
        </form>
      </div>

      {matchingCategories.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-medium text-[#292522]">
            Matching Collections
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {matchingCategories.map((cat) => (
              <CollectionCard key={cat.slug} category={cat} />
            ))}
          </div>
        </section>
      )}

      <section className="mt-12">
        <div className="flex items-center justify-between border-b border-[#DCD4C9] pb-4">
          <h2 className="font-display text-2xl font-medium text-[#292522]">
            {trimmed ? `Designs Matching "${query.trim()}"` : 'All Showcase Designs'}
          </h2>
          <span className="tabular-nums text-xs text-[#706963]">
            {matchingProducts.length} {matchingProducts.length === 1 ? 'result' : 'results'}
          </span>
        </div>

        {matchingProducts.length === 0 ? (
          <div className="mt-8 rounded-[18px] border border-[#DCD4C9] bg-white p-10 text-center">
            <h3 className="font-display text-3xl font-medium text-[#292522]">
              No Matching Showcase Designs
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#706963]">
              Try searching for Bridal, AD Diamond, Jhumkas, Bangles, or Rings—or contact our Crystal Plaza showroom to ask about specific pieces.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                navigate('/search');
              }}
              className="mt-5 rounded-full bg-[#64243B] px-6 py-2.5 text-xs font-semibold text-white"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {matchingProducts.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
