import {Clock, ExternalLink, MapPin, Phone, SlidersHorizontal} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';
import {BRAND_INFO} from '../data/catalogue';

export function Footer() {
  const {activeCategories, storeConfig, openOwnerPanel} = useStore();

  return (
    <footer className="bg-[#351421] text-white">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-7 lg:px-12 lg:py-20 xl:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <span className="font-display text-2xl font-semibold tracking-[0.06em] text-white">
                DC FASHION JEWELLERY
              </span>
              <span className="mt-1 block text-sm text-[#D3B77E]">
                {BRAND_INFO.hindiName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#E8DED5]">
              Fashionable, elegant and premium imitation jewellery in Malad West, Mumbai—curated for brides, wedding guests, celebrations, and everyday grace.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-[#D3B77E]">
              <span className="tabular-nums font-semibold">4.9 / 5 Google Rating</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">271 Customer Reviews</span>
            </div>
            <p className="mt-3 text-xs text-[#E8DED5]/80">
              In-store Shopping · In-store Pickup · Delivery
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D3B77E]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E8DED5]">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="transition-colors hover:text-white">
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="transition-colors hover:text-white">
                  Visual Gallery
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="transition-colors hover:text-white">
                  Customer Reviews
                </Link>
              </li>
              <li>
                <Link to="/visit-store" className="transition-colors hover:text-white">
                  Visit Store
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact & Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Active Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D3B77E]">
              Collections
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2.5 text-sm text-[#E8DED5] sm:grid-cols-2 lg:grid-cols-1">
              {activeCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/collections/${cat.slug}`}
                    className="transition-colors hover:text-white"
                  >
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Visit & Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D3B77E]">
              Malad West Showroom
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-[#E8DED5]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B9975B]" />
                <span>{BRAND_INFO.addressFull}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#B9975B]" />
                <a
                  href={BRAND_INFO.phoneHref}
                  className="tabular-nums font-medium text-white transition-colors hover:text-[#D3B77E]"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B9975B]" />
                <div>
                  <span className="tabular-nums block text-white">
                    {storeConfig.businessHours}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#E8DED5]/75">
                    {storeConfig.hoursVerified
                      ? 'Verified store hours'
                      : 'Subject to owner confirmation'}
                  </span>
                </div>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-4 text-xs font-medium">
              <a
                href={BRAND_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#D3B77E] underline-offset-4 hover:text-white hover:underline"
              >
                <span>Get Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              {storeConfig.instagramUrl && (
                <a
                  href={storeConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#D3B77E] underline-offset-4 hover:text-white hover:underline"
                >
                  <span>Instagram</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
              {storeConfig.googleReviewsUrl && (
                <a
                  href={storeConfig.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#D3B77E] underline-offset-4 hover:text-white hover:underline"
                >
                  <span>Google Reviews</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Hairline */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-[#E8DED5]/80 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} DC Fashion Jewellery, Mumbai. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition-colors hover:text-white">
              Terms & Conditions
            </Link>
            <button
              type="button"
              onClick={openOwnerPanel}
              className="inline-flex items-center gap-1.5 text-[#D3B77E] transition-colors hover:text-white"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Owner Store Settings</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
