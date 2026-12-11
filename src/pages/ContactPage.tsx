import {useEffect} from 'react';
import {Clock, MapPin, Phone} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {ContactForm} from '../components/ContactForm';
import {Reveal} from '../components/MotionPrimitives';
import {StoreLocationCard} from '../components/StoreLocationCard';
import {useRouter} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';
import {BRAND_INFO} from '../data/catalogue';

export function ContactPage() {
  const {setPageMeta} = useRouter();
  const {storeConfig} = useStore();

  useEffect(() => {
    setPageMeta(
      'Contact & Enquiry – DC Fashion Jewellery | Malad West, Mumbai',
      'Reach DC Fashion Jewellery at Crystal Plaza, Anand Road, Malad West, Mumbai. Call +91 95185 67930 or send a jewellery enquiry.'
    );
  }, [setPageMeta]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-7 lg:px-12 lg:py-16 xl:px-16">
      <Breadcrumbs items={[{label: 'Contact'}]} />

      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
            Connect With Our Showroom
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.12] font-medium text-[#292522]">
            Contact & Jewellery Enquiry
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#706963]">
            Whether you are planning bridal shopping, looking for American Diamond pieces, or confirming store pickup and delivery options, send us an enquiry or call our showroom directly.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Form Card */}
        <div className="rounded-[20px] border border-[#292522]/8 bg-white p-6 sm:p-8 lg:col-span-7 lg:p-10">
          <h2 className="font-display text-3xl font-medium text-[#292522]">
            Send an Enquiry
          </h2>
          <p className="mt-1.5 text-sm text-[#706963]">
            Fields marked with * are required. Your message is logged directly with our store team.
          </p>
          <div className="mt-6">
            <ContactForm />
          </div>
        </div>

        {/* Direct Store Contact */}
        <div className="space-y-6 lg:col-span-5">
          <div className="rounded-[20px] bg-[#351421] p-7 text-white sm:p-8">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D3B77E]">
              Direct Assistance
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium">
              {BRAND_INFO.titleCaseName}
            </h2>
            <p className="mt-1 text-sm text-[#E8DED5]">{BRAND_INFO.hindiName}</p>

            <div className="mt-6 space-y-5 text-sm text-[#E8DED5]">
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D3B77E]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.06em] text-[#D3B77E]">
                    Phone
                  </p>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="tabular-nums mt-0.5 inline-block text-base font-semibold text-white hover:underline"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D3B77E]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.06em] text-[#D3B77E]">
                    Address
                  </p>
                  <p className="mt-0.5 leading-relaxed">{BRAND_INFO.addressFull}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D3B77E]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.06em] text-[#D3B77E]">
                    Business Hours
                  </p>
                  <p className="tabular-nums mt-0.5 font-medium text-white">
                    {storeConfig.businessHours}
                  </p>
                  <p className="mt-0.5 text-xs text-[#E8DED5]/75">
                    {storeConfig.hoursVerified
                      ? 'Verified by store owner'
                      : 'Subject to store confirmation'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <StoreLocationCard />
      </div>
    </div>
  );
}
