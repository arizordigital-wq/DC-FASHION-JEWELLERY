import {Clock, ExternalLink, MapPin, Navigation, Phone, ShoppingBag} from 'lucide-react';
import {useStore} from '../context/StoreContext';
import {BRAND_INFO} from '../data/catalogue';

export function StoreLocationCard({showHoursAction = true}: {showHoursAction?: boolean}) {
  const {storeConfig, openOwnerPanel} = useStore();

  return (
    <div className="grid grid-cols-1 overflow-hidden rounded-[18px] border border-[#292522]/10 bg-white lg:grid-cols-12">
      {/* Left: Verified Showroom Details */}
      <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 lg:p-10">
        <div>
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
            Showroom Details · Malad West
          </p>
          <h3 className="mt-2 font-display text-3xl font-medium text-[#292522]">
            {BRAND_INFO.titleCaseName}
          </h3>
          <p className="mt-1 text-sm text-[#706963]">{BRAND_INFO.hindiName}</p>

          <dl className="mt-6 space-y-5 text-sm">
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#64243B]" />
              <div>
                <dt className="text-xs font-semibold tracking-[0.06em] uppercase text-[#706963]">
                  Address
                </dt>
                <dd className="mt-1 leading-relaxed text-[#292522]">
                  {BRAND_INFO.addressFull}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#64243B]" />
              <div>
                <dt className="text-xs font-semibold tracking-[0.06em] uppercase text-[#706963]">
                  Store Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="tabular-nums font-semibold text-[#64243B] hover:underline"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#64243B]" />
              <div>
                <dt className="text-xs font-semibold tracking-[0.06em] uppercase text-[#706963]">
                  Store Hours
                </dt>
                <dd className="mt-1">
                  <span className="tabular-nums font-semibold text-[#292522]">
                    {storeConfig.businessHours}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#706963]">
                    {storeConfig.hoursVerified
                      ? 'Verified by store owner'
                      : storeConfig.hoursNote}
                  </span>
                  {showHoursAction && (
                    <button
                      type="button"
                      onClick={openOwnerPanel}
                      className="mt-1.5 text-xs font-semibold text-[#64243B] underline-offset-4 hover:underline"
                    >
                      Store owner? Verify or edit hours
                    </button>
                  )}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3.5">
              <ShoppingBag className="mt-0.5 h-5 w-5 shrink-0 text-[#64243B]" />
              <div>
                <dt className="text-xs font-semibold tracking-[0.06em] uppercase text-[#706963]">
                  Services Available
                </dt>
                <dd className="mt-1 text-[#292522]">
                  In-store Shopping · In-store Pickup · Delivery
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href={BRAND_INFO.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#64243B] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#351421]"
          >
            <Navigation className="h-4 w-4" />
            <span>Get Google Maps Directions</span>
          </a>

          <a
            href={BRAND_INFO.phoneHref}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#64243B] px-6 text-xs font-semibold text-[#64243B] transition-colors hover:bg-[#FAF6EF]"
          >
            <Phone className="h-4 w-4" />
            <span>Call Showroom</span>
          </a>
        </div>
      </div>

      {/* Right: Architectural Locality Visual + Map Link */}
      <div className="relative flex min-h-[320px] flex-col justify-between bg-[#F1E9DD] p-6 sm:p-8 lg:col-span-6 lg:p-10">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold tracking-[0.1em] uppercase text-[#64243B]">
            Crystal Plaza · Malad West
          </span>
          <a
            href={BRAND_INFO.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#64243B] hover:underline"
          >
            <span>Open in Maps</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Clean Architectural Map Diagram of Anand Road / Crystal Plaza */}
        <div className="my-6 overflow-hidden rounded-[14px] border border-[#DCD4C9] bg-[#FAF6EF] p-5">
          <svg
            viewBox="0 0 420 210"
            className="h-auto w-full"
            role="img"
            aria-label="Simplified locality diagram showing Crystal Plaza on Anand Road in Malad West, Mumbai"
          >
            <rect width="420" height="210" fill="#FAF6EF" />
            {/* Arterial Roads */}
            <path d="M 35 168 L 385 168" stroke="#DCD4C9" strokeWidth="14" strokeLinecap="round" />
            <path d="M 105 24 L 105 190" stroke="#E9DCC5" strokeWidth="12" strokeLinecap="round" />
            <path d="M 60 88 L 360 88" stroke="#E9DCC5" strokeWidth="10" strokeLinecap="round" />
            <path d="M 315 24 L 315 190" stroke="#DCD4C9" strokeWidth="8" strokeDasharray="6 6" />

            {/* Labels */}
            <text x="200" y="80" textAnchor="middle" fill="#706963" fontSize="10" fontFamily="Montserrat, sans-serif" letterSpacing="1.2">
              ANAND ROAD · MALAD WEST
            </text>
            <text x="200" y="172" textAnchor="middle" fill="#706963" fontSize="10" fontFamily="Montserrat, sans-serif" letterSpacing="1.2">
              S.V. ROAD CORRIDOR
            </text>
            <text x="328" y="46" fill="#706963" fontSize="9" fontFamily="Montserrat, sans-serif">
              MALAD STN
            </text>

            {/* Crystal Plaza Pin */}
            <g transform="translate(205, 114)">
              <circle cx="0" cy="0" r="24" fill="#64243B" opacity="0.12" />
              <circle cx="0" cy="0" r="11" fill="#64243B" />
              <circle cx="0" cy="0" r="4" fill="#D3B77E" />
            </g>
            <rect x="130" y="128" width="150" height="26" rx="13" fill="#351421" />
            <text x="205" y="145" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="Montserrat, sans-serif">
              Crystal Plaza · 2nd Floor
            </text>
          </svg>
        </div>

        <p className="text-xs leading-relaxed text-[#706963]">
          Located at Shop No. 11 on the Second Floor of Crystal Plaza, Anand Road—easily accessible from S.V. Road and Malad West Railway Station.
        </p>
      </div>
    </div>
  );
}
