import React, {useEffect, useMemo, useState} from 'react';
import {SlidersHorizontal, X} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {CategoryMotifArtwork, JewelleryImage} from '../components/JewelleryImage';
import {Reveal} from '../components/MotionPrimitives';
import {ProductCard} from '../components/ProductCard';
import {Link, useRouter} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';
import {getCategoryBySlug, getProductsForCategory, PRODUCTS} from '../data/catalogue';

interface CategoryPageProps {
  categorySlug?: string;
  mode?: 'category' | 'new-arrivals';
}

type SortOption = 'featured' | 'newest' | 'name-asc' | 'price-asc' | 'price-desc';

export function CategoryPage({categorySlug, mode = 'category'}: CategoryPageProps) {
  const {activeCategories, openEnquiryModal} = useStore();
  const {setPageMeta} = useRouter();

  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;
  const isCategoryEnabled =
    mode === 'new-arrivals' ||
    (category ? activeCategories.some((c) => c.slug === category.slug) : false);

  const baseProducts = useMemo(() => {
    if (mode === 'new-arrivals') {
      return PRODUCTS.filter((p) => p.isNewArrival);
    }
    if (!categorySlug) return PRODUCTS;
    return getProductsForCategory(categorySlug);
  }, [categorySlug, mode]);

  const [selectedStyle, setSelectedStyle] = useState<string>('All');
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Reset filters when navigating between categories
  useEffect(() => {
    setSelectedStyle('All');
    setSelectedOccasion('All');
    setSelectedType('All');
    setSortBy(mode === 'new-arrivals' ? 'newest' : 'featured');
    setMobileFiltersOpen(false);
  }, [categorySlug, mode]);

  useEffect(() => {
    if (mode === 'new-arrivals') {
      setPageMeta(
        'New Arrivals – DC Fashion Jewellery | Malad West, Mumbai',
        'Explore the latest bridal, AD diamond, necklace, and festive bangle arrivals at DC Fashion Jewellery.'
      );
    } else if (category) {
      setPageMeta(
        `${category.title} – DC Fashion Jewellery | Malad West, Mumbai`,
        category.editorialIntro
      );
    }
  }, [category, mode, setPageMeta]);

  const styleOptions = useMemo(
    () => Array.from(new Set(baseProducts.map((p) => p.designStyle))),
    [baseProducts]
  );
  const occasionOptions = useMemo(
    () => Array.from(new Set(baseProducts.flatMap((p) => p.occasion))),
    [baseProducts]
  );
  const typeOptions = useMemo(
    () => Array.from(new Set(baseProducts.map((p) => p.jewelleryType))),
    [baseProducts]
  );
  const hasVerifiedPrices = useMemo(
    () => baseProducts.some((p) => p.price !== null),
    [baseProducts]
  );

  const filteredProducts = useMemo(() => {
    let list = [...baseProducts];
    if (selectedStyle !== 'All') {
      list = list.filter((p) => p.designStyle === selectedStyle);
    }
    if (selectedOccasion !== 'All') {
      list = list.filter((p) => p.occasion.includes(selectedOccasion));
    }
    if (selectedType !== 'All') {
      list = list.filter((p) => p.jewelleryType === selectedType);
    }

    list.sort((a, b) => {
      if (sortBy === 'newest') {
        return Number(b.isNewArrival) - Number(a.isNewArrival);
      }
      if (sortBy === 'name-asc') {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === 'price-asc' && a.price !== null && b.price !== null) {
        return a.price - b.price;
      }
      if (sortBy === 'price-desc' && a.price !== null && b.price !== null) {
        return b.price - a.price;
      }
      return Number(b.isFeatured) - Number(a.isFeatured);
    });

    return list;
  }, [baseProducts, selectedStyle, selectedOccasion, selectedType, sortBy]);

  const activeFilterCount =
    (selectedStyle !== 'All' ? 1 : 0) +
    (selectedOccasion !== 'All' ? 1 : 0) +
    (selectedType !== 'All' ? 1 : 0);

  const clearFilters = () => {
    setSelectedStyle('All');
    setSelectedOccasion('All');
    setSelectedType('All');
  };

  if (mode === 'category' && (!category || !isCategoryEnabled)) {
    return (
      <div className="mx-auto max-w-[900px] px-4 py-20 text-center sm:px-7">
        <h1 className="font-display text-4xl font-medium text-[#292522]">
          Collection Not Currently Active
        </h1>
        <p className="mt-3 text-sm text-[#706963]">
          This category is currently unconfirmed or disabled in store settings. Explore our active collections or contact the showroom directly.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/collections"
            className="rounded-full bg-[#64243B] px-6 py-3 text-xs font-semibold text-white"
          >
            Browse Active Collections
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-[#64243B] px-6 py-3 text-xs font-semibold text-[#64243B]"
          >
            Contact Store
          </Link>
        </div>
      </div>
    );
  }

  const pageTitle = mode === 'new-arrivals' ? 'New Arrivals' : category!.title;
  const pageIntro =
    mode === 'new-arrivals'
      ? 'Fresh seasonal highlights curated across bridal suites, American Diamond sets, and festive bangles.'
      : category!.editorialIntro;

  const filterControls = (
    <div className="space-y-6">
      {styleOptions.length > 1 && (
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#292522]">
            Design Style
          </p>
          <div className="flex flex-wrap gap-2">
            {['All', ...styleOptions].map((style) => (
              <button
                key={style}
                type="button"
                onClick={() => setSelectedStyle(style)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedStyle === style
                    ? 'bg-[#64243B] text-white'
                    : 'bg-[#F1E9DD] text-[#292522] hover:bg-[#E9DCC5]'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>
      )}

      {occasionOptions.length > 1 && (
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#292522]">
            Occasion
          </p>
          <div className="flex flex-wrap gap-2">
            {['All', ...occasionOptions].map((occ) => (
              <button
                key={occ}
                type="button"
                onClick={() => setSelectedOccasion(occ)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedOccasion === occ
                    ? 'bg-[#64243B] text-white'
                    : 'bg-[#F1E9DD] text-[#292522] hover:bg-[#E9DCC5]'
                }`}
              >
                {occ}
              </button>
            ))}
          </div>
        </div>
      )}

      {typeOptions.length > 1 && (
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#292522]">
            Jewellery Type
          </p>
          <select
            aria-label="Filter by jewellery type"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full rounded-[8px] border border-[#DCD4C9] bg-white px-3 py-2 text-xs text-[#292522] focus:border-[#64243B] focus:outline-none"
          >
            <option value="All">All Types</option>
            {typeOptions.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      )}

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearFilters}
          className="text-xs font-semibold text-[#64243B] underline-offset-4 hover:underline"
        >
          Clear all filters ({activeFilterCount})
        </button>
      )}
    </div>
  );

  return (
    <div>
      {/* Category Editorial Hero */}
      <section className="bg-[#F5F0E8]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-8 px-4 py-10 sm:px-7 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-16 xl:px-16">
          <div className="lg:col-span-6">
            <Breadcrumbs
              items={
                mode === 'new-arrivals'
                  ? [{label: 'New Arrivals'}]
                  : [{label: 'Collections', to: '/collections'}, {label: pageTitle}]
              }
            />
            <Reveal>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.12] font-medium text-[#292522]">
                {pageTitle}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#706963]">
                {pageIntro}
              </p>
              <p className="mt-4 text-xs text-[#706963]">
                Showcase visuals are illustrative. Visit Crystal Plaza, Malad West or send an enquiry to view current in-store designs.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] overflow-hidden rounded-[20px] bg-[#E9DCC5]">
              {category?.heroImage ? (
                <JewelleryImage
                  src={category.heroImage}
                  alt={`${pageTitle} collection visual`}
                  priority
                />
              ) : category ? (
                <CategoryMotifArtwork category={category} />
              ) : (
                <JewelleryImage
                  src={PRODUCTS[1].primaryImage}
                  alt="New arrivals illustrative showcase"
                  priority
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filters + Product Grid */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-7 lg:px-12 lg:py-16 xl:px-16">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DCD4C9] pb-5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#DCD4C9] bg-white px-4 text-xs font-semibold text-[#292522] lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#64243B]" />
              <span>Filters{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
            </button>

            <p className="tabular-nums text-xs font-medium text-[#706963]">
              Showing {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'illustrative design' : 'illustrative designs'}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <label htmlFor="sort-select" className="text-xs font-medium text-[#706963]">
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="rounded-full border border-[#DCD4C9] bg-white px-4 py-2 text-xs font-medium text-[#292522] focus:border-[#64243B] focus:outline-none"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="name-asc">Name: A to Z</option>
              {hasVerifiedPrices && <option value="price-asc">Price: Low to High</option>}
              {hasVerifiedPrices && <option value="price-desc">Price: High to Low</option>}
            </select>
          </div>
        </div>

        {/* Active Filter Indicator */}
        {activeFilterCount > 0 && (
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[#706963]">
            <span>Active filters:</span>
            {selectedStyle !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedStyle('All')}
                className="inline-flex items-center gap-1 rounded-md bg-[#F1E9DD] px-2.5 py-1 font-medium text-[#292522]"
              >
                <span>Style: {selectedStyle}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {selectedOccasion !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedOccasion('All')}
                className="inline-flex items-center gap-1 rounded-md bg-[#F1E9DD] px-2.5 py-1 font-medium text-[#292522]"
              >
                <span>Occasion: {selectedOccasion}</span>
                <X className="h-3 w-3" />
              </button>
            )}
            {selectedType !== 'All' && (
              <button
                type="button"
                onClick={() => setSelectedType('All')}
                className="inline-flex items-center gap-1 rounded-md bg-[#F1E9DD] px-2.5 py-1 font-medium text-[#292522]"
              >
                <span>Type: {selectedType}</span>
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 rounded-[16px] border border-[#292522]/8 bg-white p-6">
              <h2 className="font-display text-2xl font-medium text-[#292522]">
                Refine Designs
              </h2>
              <div className="mt-5">{filterControls}</div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length === 0 ? (
              <div className="rounded-[18px] border border-[#DCD4C9] bg-white p-10 text-center">
                <h2 className="font-display text-3xl font-medium text-[#292522]">
                  No Matching Designs Found
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm text-[#706963]">
                  Try clearing your active filters or contact our showroom directly—our full Malad West inventory includes many more seasonal designs.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="rounded-full bg-[#64243B] px-6 py-2.5 text-xs font-semibold text-white"
                    >
                      Clear Filters
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => openEnquiryModal(null)}
                    className="rounded-full border border-[#64243B] px-6 py-2.5 text-xs font-semibold text-[#64243B]"
                  >
                    Enquire With Showroom
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter designs"
        >
          <div
            onClick={() => setMobileFiltersOpen(false)}
            className="fixed inset-0 bg-[#191214]/45 backdrop-blur-xs"
          />
          <div className="relative z-10 flex h-full w-full max-w-[340px] flex-col bg-[#FAF6EF] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#DCD4C9] pb-4">
              <h2 className="font-display text-2xl font-medium text-[#292522]">
                Filter Designs
              </h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#F1E9DD]"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-6 flex-1 overflow-y-auto">{filterControls}</div>
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-4 min-h-[44px] w-full rounded-full bg-[#64243B] text-xs font-semibold text-white"
            >
              Show {filteredProducts.length} Results
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
