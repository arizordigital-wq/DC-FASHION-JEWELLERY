import React, {useEffect, useState} from 'react';
import {
  Check,
  Heart,
  MapPin,
  Maximize2,
  MessageCircle,
  MessageSquare,
  Phone,
  X,
  ZoomIn,
} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {JewelleryImage} from '../components/JewelleryImage';
import {ProductCard} from '../components/ProductCard';
import {Link, useRouter} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';
import {BRAND_INFO, getProductBySlug, PRODUCTS} from '../data/catalogue';

export function ProductDetailPage({slug}: {slug: string}) {
  const {setPageMeta} = useRouter();
  const {isWishlisted, toggleWishlist, openEnquiryModal, storeConfig} = useStore();

  const product = getProductBySlug(slug);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
    setIsZoomed(false);
    setLightboxOpen(false);
  }, [slug]);

  useEffect(() => {
    if (product) {
      setPageMeta(
        `${product.name} – DC Fashion Jewellery | Malad West, Mumbai`,
        product.shortDescription
      );
    }
  }, [product, setPageMeta]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && lightboxOpen) {
        setLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen]);

  if (!product) {
    return (
      <div className="mx-auto max-w-[900px] px-4 py-20 text-center sm:px-7">
        <h1 className="font-display text-4xl font-medium text-[#292522]">
          Design Not Found
        </h1>
        <p className="mt-3 text-sm text-[#706963]">
          The requested jewellery showcase could not be located. Browse our active collections or contact our Malad West showroom.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/collections"
            className="rounded-full bg-[#64243B] px-6 py-3 text-xs font-semibold text-white"
          >
            Browse Collections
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

  const saved = isWishlisted(product.slug);
  const activeMedia = product.galleryImages[activeImageIndex] || product.galleryImages[0];
  const relatedProducts = PRODUCTS.filter(
    (p) =>
      p.slug !== product.slug &&
      (p.categorySlug === product.categorySlug ||
        p.collectionSlugs.some((s) => product.collectionSlugs.includes(s)))
  ).slice(0, 3);

  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/product/${product.slug}`;
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappDigits}?text=${encodeURIComponent(
    `Hello DC Fashion Jewellery, I would like to enquire about "${product.name}" (${pageUrl}).`
  )}`;

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-7 lg:px-12 lg:py-14 xl:px-16">
      <Breadcrumbs
        items={[
          {label: 'Collections', to: '/collections'},
          {label: product.categoryName, to: `/collections/${product.categorySlug}`},
          {label: product.name},
        ]}
      />

      <div className="mt-4 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-28">
            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-[18px] border border-[#292522]/8 bg-[#F1E9DD]">
              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                className="block h-full w-full cursor-zoom-in overflow-hidden"
                aria-label={isZoomed ? 'Reset zoom' : 'Zoom in on jewellery image'}
              >
                <JewelleryImage
                  src={activeMedia.src}
                  alt={activeMedia.alt}
                  objectPosition={activeMedia.cropPosition || 'center center'}
                  priority
                  imgClassName={`transition-transform duration-500 ${
                    isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'
                  }`}
                />
              </button>

              <div className="absolute right-4 bottom-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => setIsZoomed((z) => !z)}
                  className="glass-floating inline-flex h-10 w-10 items-center justify-center rounded-full text-[#292522] hover:text-[#64243B]"
                  aria-label="Toggle image zoom"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="glass-floating inline-flex h-10 w-10 items-center justify-center rounded-full text-[#292522] hover:text-[#64243B]"
                  aria-label="Open full-screen image viewer"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="mt-4 flex items-center gap-3">
              {product.galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setActiveImageIndex(idx);
                    setIsZoomed(false);
                  }}
                  className={`relative h-20 w-16 overflow-hidden rounded-[10px] border-2 transition-all ${
                    activeImageIndex === idx
                      ? 'border-[#64243B]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                  aria-label={`View image ${idx + 1}: ${img.caption}`}
                >
                  <JewelleryImage
                    src={img.src}
                    alt={img.alt}
                    objectPosition={img.cropPosition || 'center center'}
                  />
                </button>
              ))}
              <p className="ml-2 text-xs text-[#706963]">{activeMedia.caption}</p>
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase / Enquiry Module */}
        <div className="lg:col-span-6">
          <div className="lg:sticky lg:top-28">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
              {product.categoryName} · {product.designStyle}
            </p>
            <h1 className="mt-2 font-display text-[clamp(2.1rem,3.6vw,3rem)] leading-[1.12] font-medium text-[#292522]">
              {product.name}
            </h1>

            <p className="mt-3 text-sm font-medium text-[#64243B]">
              {product.price !== null
                ? `₹${product.price.toLocaleString('en-IN')}`
                : 'Illustrative Showcase Design · Enquire for In-Store Selection & Pricing'}
            </p>

            <p className="mt-5 text-base leading-[1.7] text-[#706963]">
              {product.description}
            </p>

            {/* Verified Attributes */}
            <div className="mt-6 space-y-3 border-y border-[#DCD4C9] py-5 text-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[#706963]">Jewellery Type</span>
                <span className="text-right font-medium text-[#292522]">
                  {product.jewelleryType}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#706963]">Recommended Occasions</span>
                <span className="text-right font-medium text-[#292522]">
                  {product.occasion.join(' · ')}
                </span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#706963]">Colour Tone</span>
                <span className="text-right font-medium text-[#292522]">{product.colour}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[#706963]">Visual Note</span>
                <span className="text-right font-medium text-[#292522]">
                  Illustrative campaign image
                </span>
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-7 space-y-3">
              <button
                type="button"
                onClick={() => openEnquiryModal(product)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#64243B] px-7 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#351421] active:scale-[0.98]"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Enquire About This Design</span>
              </button>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => toggleWishlist(product)}
                  className={`flex min-h-[46px] items-center justify-center gap-2 rounded-full border px-5 text-xs font-semibold transition-colors ${
                    saved
                      ? 'border-[#64243B] bg-[#64243B]/10 text-[#64243B]'
                      : 'border-[#64243B] text-[#64243B] hover:bg-[#F1E9DD]'
                  }`}
                >
                  <Heart className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
                  <span>{saved ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                </button>

                <a
                  href={BRAND_INFO.phoneHref}
                  className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#B9975B] px-5 text-xs font-semibold text-[#8D6C37] transition-colors hover:bg-[#F1E9DD]"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {BRAND_INFO.phoneDisplay}</span>
                </a>
              </div>

              {storeConfig.whatsappConfirmed && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#2F7558] px-5 text-xs font-semibold text-[#2F7558] transition-colors hover:bg-[#2F7558]/8"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire via WhatsApp</span>
                </a>
              )}

              <Link
                to="/visit-store"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 text-xs font-semibold text-[#64243B] hover:underline"
              >
                <MapPin className="h-4 w-4" />
                <span>Visit Our Crystal Plaza Showroom ({storeConfig.businessHours})</span>
              </Link>
            </div>

            {/* Styling Notes */}
            <div className="mt-8 rounded-[16px] bg-[#F5F0E8] p-6">
              <h2 className="font-display text-2xl font-medium text-[#292522]">
                Styling Guidance
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm text-[#706963]">
                {product.stylingNotes.map((note, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B9975B]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Related Designs */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 border-t border-[#DCD4C9] pt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
                Complementary Showcase
              </p>
              <h2 className="mt-1 font-display text-3xl font-medium text-[#292522]">
                Related Designs
              </h2>
            </div>
            <Link
              to={`/collections/${product.categorySlug}`}
              className="text-xs font-semibold tracking-[0.06em] uppercase text-[#64243B] hover:underline"
            >
              View {product.categoryName}
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.slug} product={rel} />
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#191214]/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Full screen jewellery viewer"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#292522]"
            aria-label="Close full-screen viewer"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="max-h-[88vh] max-w-[900px] overflow-hidden rounded-[16px] bg-[#FAF6EF]">
            <JewelleryImage
              src={activeMedia.src}
              alt={activeMedia.alt}
              objectPosition={activeMedia.cropPosition || 'center center'}
              imgClassName="max-h-[80vh] w-auto object-contain"
            />
            <p className="px-5 py-3 text-center text-xs text-[#706963]">
              {product.name} — {activeMedia.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
