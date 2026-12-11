import {useEffect, useRef} from 'react';
import {
  ArrowDown,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Gem,
  HeartHandshake,
  MapPin,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';
import {
  BRAND_INFO,
  CAMPAIGN_IMAGES,
  PRODUCTS,
  VERIFIED_FEEDBACK_THEMES,
} from '../data/catalogue';
import {CollectionCard} from '../components/CollectionCard';
import {JewelleryImage} from '../components/JewelleryImage';
import {EditorialImageReveal, ParallaxFrame, Reveal} from '../components/MotionPrimitives';
import {ProductCard} from '../components/ProductCard';
import {StoreLocationCard} from '../components/StoreLocationCard';

export function HomePage() {
  const {activeCategories, storeConfig} = useStore();
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title =
      'DC Fashion Jewellery – Luxury Imitation Jewellery in Malad West, Mumbai';
  }, []);

  const homeCollections = activeCategories.filter((c) => c.featuredOnHome);
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 4);
  const bridalEnabled = storeConfig.enabledCategories.includes('bridal-jewellery');

  const scrollCarousel = (dir: -1 | 1) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({left: dir * 340, behavior: 'smooth'});
  };

  return (
    <div>
      {/* SECTION 01: LUXURY EDITORIAL HERO */}
      <section className="relative overflow-hidden bg-[#FAF6EF]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch gap-8 px-4 pt-6 pb-12 sm:px-7 sm:pt-10 sm:pb-16 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:pt-10 lg:pb-20 xl:px-16">
          {/* Left ~45% Editorial Text */}
          <div className="flex flex-col justify-center lg:col-span-5 lg:py-8">
            <Reveal delay={0.04}>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#64243B]">
                {BRAND_INFO.name} · MALAD WEST, MUMBAI
              </p>
            </Reveal>

            <Reveal delay={0.12}>
              <h1 className="mt-4 font-display text-[clamp(2.65rem,4.4vw,4.35rem)] leading-[1.08] font-normal text-[#292522]">
                Elegance{' '}
                <span className="font-script text-[1.22em] font-normal text-[#64243B]">
                  Beyond
                </span>{' '}
                Every Occasion.
              </h1>
            </Reveal>

            <Reveal delay={0.2}>
              <p className="mt-5 max-w-md text-base leading-[1.7] text-[#706963] sm:text-lg">
                Discover beautiful jewellery designs that bring grace, charm and confidence to every special moment.
              </p>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/collections"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#64243B] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#351421] hover:shadow-[0_6px_20px_rgba(41,37,34,0.14)] active:scale-[0.97]"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/visit-store"
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#64243B] bg-transparent px-7 py-3.5 text-sm font-semibold text-[#64243B] transition-colors duration-200 hover:bg-[#F1E9DD] active:scale-[0.97]"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Visit Our Store</span>
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.36}>
              <div className="mt-10 hidden items-center gap-3 text-xs font-medium tracking-[0.08em] uppercase text-[#706963] lg:flex">
                <ArrowDown className="h-3.5 w-3.5 animate-bounce text-[#B9975B]" />
                <span>Scroll to discover collections</span>
              </div>
            </Reveal>
          </div>

          {/* Right ~55% Editorial Portrait */}
          <div className="lg:col-span-7">
            <EditorialImageReveal className="relative h-full min-h-[380px] overflow-hidden rounded-[24px] bg-[#F1E9DD] sm:min-h-[480px] lg:min-h-[580px]">
              <ParallaxFrame className="h-full w-full" offset={18}>
                <JewelleryImage
                  src={CAMPAIGN_IMAGES.heroModel}
                  alt="Illustrative campaign portrait featuring Indian model wearing layered pearl and American Diamond jewellery"
                  objectPosition="center top"
                  priority
                  imgClassName="h-[106%] w-full object-cover"
                />
              </ParallaxFrame>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#351421]/75 via-[#351421]/20 to-transparent p-6 text-white">
                <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#D3B77E]">
                  Illustrative Campaign Editorial · Crystal Plaza, Malad West
                </p>
              </div>
            </EditorialImageReveal>
          </div>
        </div>
      </section>

      {/* SECTION 02: TRUST STRIP */}
      <section aria-label="Verified store highlights" className="border-y border-[#B9975B]/30 bg-[#F5F0E8]">
        <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-7 lg:px-12 xl:px-16">
          <div className="grid grid-cols-2 gap-y-5 text-center md:grid-cols-4 md:divide-x md:divide-[#B9975B]/45">
            <div className="px-4">
              <p className="tabular-nums font-display text-2xl font-semibold text-[#351421] sm:text-3xl">
                4.9 / 5
              </p>
              <p className="mt-0.5 text-xs font-medium tracking-[0.06em] uppercase text-[#706963]">
                Google Rating
              </p>
            </div>
            <div className="px-4">
              <p className="tabular-nums font-display text-2xl font-semibold text-[#351421] sm:text-3xl">
                271
              </p>
              <p className="mt-0.5 text-xs font-medium tracking-[0.06em] uppercase text-[#706963]">
                Customer Reviews
              </p>
            </div>
            <div className="px-4">
              <p className="font-display text-2xl font-semibold text-[#351421] sm:text-3xl">
                In-Store
              </p>
              <p className="mt-0.5 text-xs font-medium tracking-[0.06em] uppercase text-[#706963]">
                Shopping & Styling
              </p>
            </div>
            <div className="px-4">
              <p className="font-display text-2xl font-semibold text-[#351421] sm:text-3xl">
                Pickup & Delivery
              </p>
              <p className="mt-0.5 text-xs font-medium tracking-[0.06em] uppercase text-[#706963]">
                Convenient Options
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: SHOP BY COLLECTION */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 lg:px-12 lg:py-24 xl:px-16">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
                Curated Categories
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.2vw,2.65rem)] leading-tight font-medium text-[#292522]">
                Shop by Collection
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#64243B] hover:text-[#351421]"
            >
              <span>View All Collections</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {homeCollections.map((cat, idx) => (
            <Reveal key={cat.slug} delay={idx * 0.05}>
              <CollectionCard category={cat} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 04: BRAND STORY */}
      <section className="bg-[#F5F0E8]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-16 sm:px-7 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-24 xl:px-16">
          <div className="lg:col-span-6">
            <EditorialImageReveal className="overflow-hidden rounded-[24px] bg-[#E9DCC5]">
              <div className="aspect-[4/3] w-full">
                <JewelleryImage
                  src={CAMPAIGN_IMAGES.festiveBangles}
                  alt="Illustrative studio photograph of intricate kundan and crystal bangles"
                />
              </div>
            </EditorialImageReveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
                Our Philosophy · {BRAND_INFO.hindiName}
              </p>
              <h2 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.85rem)] leading-tight font-medium text-[#292522]">
                Beauty in Every Detail.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-[1.75] text-[#706963]">
                Discover beautiful jewellery styles for celebrations, special occasions and everyday elegance. From bridal sets and American Diamond pieces to delicate earrings, our Malad West showroom pairs thoughtful variety with patient, personal guidance.
              </p>
              <div className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#64243B] px-7 text-sm font-semibold text-[#64243B] transition-colors duration-200 hover:bg-[#64243B] hover:text-white"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 05: FEATURED DESIGNS */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 lg:px-12 lg:py-24 xl:px-16">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
                Illustrative Showcase
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.2vw,2.65rem)] leading-tight font-medium text-[#292522]">
                Featured Designs
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#706963]">
                Illustrative showcase pieces representing our signature styles. Contact or visit our store to view current in-stock pieces and pricing.
              </p>
            </div>
            <Link
              to="/new-arrivals"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#64243B] hover:text-[#351421]"
            >
              <span>See New Arrivals</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {featuredProducts.map((product, idx) => (
            <Reveal key={product.slug} delay={idx * 0.05}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 06: BRIDAL EDITORIAL (Configurable) */}
      {bridalEnabled && (
        <section className="bg-[#351421] text-white">
          <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-16 sm:px-7 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-24 xl:px-16">
            <div className="lg:col-span-5">
              <Reveal>
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D3B77E]">
                  Bridal Edit · Illustrative Campaign
                </p>
                <h2 className="mt-3 font-display text-[clamp(2.15rem,3.6vw,3.25rem)] leading-[1.12] font-normal text-white">
                  For Moments That{' '}
                  <span className="font-script text-[1.22em] text-[#D3B77E]">
                    Deserve
                  </span>{' '}
                  to Shine.
                </h2>
                <p className="mt-4 max-w-md text-sm leading-[1.75] text-[#E8DED5]">
                  From mehendi florals and sangeet sparkles to regal kundan wedding suites, let our showroom staff help style your bridal trousseau with unhurried attention.
                </p>
                <div className="mt-8">
                  <Link
                    to="/collections/bridal-jewellery"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#D3B77E] bg-[#64243B] px-7 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#8A5265]"
                  >
                    <span>Explore Bridal Collection</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <EditorialImageReveal className="overflow-hidden rounded-[24px] border border-white/10 bg-[#250D17]">
                <div className="aspect-[16/9] w-full">
                  <JewelleryImage
                    src={CAMPAIGN_IMAGES.bridalBanner}
                    alt="Illustrative bridal kundan necklace, maang tikka, and bridal bangles on deep burgundy velvet"
                  />
                </div>
              </EditorialImageReveal>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 07: MODERN VS TRADITIONAL */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 lg:px-12 lg:py-24 xl:px-16">
        <Reveal>
          <div className="mb-10 max-w-xl">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
              Two Expressions of Style
            </p>
            <h2 className="mt-2 font-display text-[clamp(2rem,3.2vw,2.65rem)] leading-tight font-medium text-[#292522]">
              Contemporary Poise & Heritage Craft
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          <Reveal>
            <Link
              to="/collections/ad-diamond-jewellery"
              className="group relative block overflow-hidden rounded-[20px] bg-[#292522]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <JewelleryImage
                  src={CAMPAIGN_IMAGES.adDiamond}
                  alt="Modern Elegance contemporary AD diamond necklace set"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1518]/85 via-[#1D1518]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D3B77E]">
                  Contemporary Styling
                </p>
                <h3 className="mt-1 font-display text-3xl font-medium">
                  Modern Elegance
                </h3>
                <p className="mt-1.5 max-w-md text-sm text-[#E8DED5]">
                  Luminous American Diamond necklaces, cocktail rings, and sleek evening silhouettes.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] uppercase text-white">
                  <span>Explore AD Diamond</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <Link
              to="/collections/earrings"
              className="group relative block overflow-hidden rounded-[20px] bg-[#292522]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <JewelleryImage
                  src={CAMPAIGN_IMAGES.jhumkaEarrings}
                  alt="Traditional Charm antique gold-toned kundan pearl jhumkas"
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.05]"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1D1518]/85 via-[#1D1518]/25 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D3B77E]">
                  Indian Heritage
                </p>
                <h3 className="mt-1 font-display text-3xl font-medium">
                  Traditional Charm
                </h3>
                <p className="mt-1.5 max-w-md text-sm text-[#E8DED5]">
                  Pearl-fringed jhumkas, kundan chokers, and festive bangles made for celebrations.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.06em] uppercase text-white">
                  <span>Explore Heritage Earrings</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* SECTION 08: WHY DC FASHION JEWELLERY */}
      <section className="bg-[#E9DCC5]/45">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 lg:px-12 lg:py-20 xl:px-16">
          <Reveal>
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
                The Showroom Standard
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.2vw,2.65rem)] leading-tight font-medium text-[#292522]">
                Why Shoppers Choose DC Fashion Jewellery
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                icon: Gem,
                title: 'Beautiful Designs',
                desc: 'Curated imitation jewellery spanning bridal elegance to contemporary party looks.',
              },
              {
                icon: Sparkles,
                title: 'Wide Collection',
                desc: 'Distinctive varieties across AD diamond sets, necklaces, earrings, bangles, and rings.',
              },
              {
                icon: HeartHandshake,
                title: 'Helpful Staff',
                desc: 'Warm, patient product guidance to match jewellery effortlessly with your outfit.',
              },
              {
                icon: ShoppingBag,
                title: 'In-Store Shopping',
                desc: 'Examine finishes, stones, and proportions first-hand at Crystal Plaza, Malad West.',
              },
              {
                icon: Truck,
                title: 'Pickup & Delivery',
                desc: 'Flexible in-store pickup and delivery support arranged directly through our store.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="h-full rounded-[16px] border border-[#292522]/8 bg-white p-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B9975B]/45 bg-[#FAF6EF] text-[#64243B]">
                      <Icon className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-medium text-[#292522]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#706963]">
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 09: CUSTOMER REVIEWS */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 lg:px-12 lg:py-24 xl:px-16">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
              Verified Customer Trust
            </p>
            <div className="mt-2 flex flex-wrap items-baseline gap-4">
              <h2 className="tabular-nums font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-tight font-medium text-[#292522]">
                4.9 / 5
              </h2>
              <div className="flex items-center gap-1 text-[#B9975B]" aria-label="4.9 out of 5 stars">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star key={n} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="tabular-nums text-sm font-medium text-[#706963]">
                271 Google Reviews
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollCarousel(-1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCD4C9] bg-white text-[#292522] transition-colors hover:border-[#64243B] hover:text-[#64243B]"
              aria-label="Scroll reviews left"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(1)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#DCD4C9] bg-white text-[#292522] transition-colors hover:border-[#64243B] hover:text-[#64243B]"
              aria-label="Scroll reviews right"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={carouselRef}
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {VERIFIED_FEEDBACK_THEMES.map((theme) => (
            <article
              key={theme.id}
              className="min-w-[290px] flex-1 snap-start rounded-[16px] border border-[#292522]/8 bg-white p-6 sm:min-w-[320px]"
            >
              <p className="text-[11px] font-semibold tracking-[0.1em] uppercase text-[#8D6C37]">
                {theme.aspect}
              </p>
              <h3 className="mt-2 font-display text-2xl font-medium text-[#292522]">
                {theme.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#706963]">
                {theme.summary}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-5">
          <Link
            to="/reviews"
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#64243B] hover:underline"
          >
            <span>Read Customer Feedback Summary</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>

          {storeConfig.googleReviewsUrl && (
            <a
              href={storeConfig.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] uppercase text-[#8D6C37] hover:underline"
            >
              <span>View Google Reviews</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </section>

      {/* SECTION 10: VISIT OUR STORE */}
      <section className="bg-[#F5F0E8] py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-7 lg:px-12 xl:px-16">
          <Reveal>
            <div className="mb-10 max-w-xl">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
                Malad West · Mumbai
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.85rem)] leading-tight font-medium text-[#292522]">
                Discover Your Favourite Designs in Person.
              </h2>
            </div>
          </Reveal>

          <StoreLocationCard />
        </div>
      </section>

      {/* SECTION 11: IMAGE GALLERY PREVIEW */}
      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 lg:px-12 lg:py-24 xl:px-16">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
                Illustrative Campaign Visuals
              </p>
              <h2 className="mt-2 font-display text-[clamp(2rem,3.2vw,2.65rem)] leading-tight font-medium text-[#292522]">
                The Editorial Lookbook
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.08em] uppercase text-[#64243B] hover:text-[#351421]"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {[
            {src: CAMPAIGN_IMAGES.heroModel, alt: 'Editorial bridal lookbook portrait'},
            {src: CAMPAIGN_IMAGES.bridalBanner, alt: 'Kundan bridal choker and maang tikka'},
            {src: CAMPAIGN_IMAGES.adDiamond, alt: 'American Diamond floral collar set'},
            {src: CAMPAIGN_IMAGES.jhumkaEarrings, alt: 'Heritage pearl kundan jhumkas'},
            {src: CAMPAIGN_IMAGES.festiveBangles, alt: 'Festive kundan AD bangles'},
            {src: CAMPAIGN_IMAGES.cocktailRing, alt: 'Solitaire AD ring and pearl accent'},
          ].map((item, i) => (
            <Link
              key={i}
              to="/gallery"
              className="group aspect-[4/5] overflow-hidden rounded-[12px] bg-[#F1E9DD]"
            >
              <JewelleryImage
                src={item.src}
                alt={item.alt}
                imgClassName="transition-transform duration-500 group-hover:scale-105"
              />
            </Link>
          ))}
        </div>
        <p className="mt-4 text-xs text-[#706963]">
          Note: Displayed visuals are illustrative campaign photography; please visit our Crystal Plaza store to view live in-store inventory.
        </p>
      </section>
    </div>
  );
}
