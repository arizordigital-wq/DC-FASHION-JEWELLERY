import {useEffect} from 'react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {useRouter} from '../context/RouterContext';
import {BRAND_INFO} from '../data/catalogue';

export function LegalPage({type}: {type: 'privacy' | 'terms'}) {
  const {setPageMeta} = useRouter();
  const isPrivacy = type === 'privacy';

  useEffect(() => {
    setPageMeta(
      isPrivacy
        ? 'Privacy Policy – DC Fashion Jewellery'
        : 'Terms & Conditions – DC Fashion Jewellery',
      isPrivacy
        ? 'Privacy practices for enquiries and wishlist storage at DC Fashion Jewellery, Malad West, Mumbai.'
        : 'Website and store enquiry terms for DC Fashion Jewellery, Malad West, Mumbai.'
    );
  }, [isPrivacy, setPageMeta]);

  return (
    <div className="mx-auto max-w-[900px] px-4 py-12 sm:px-7 lg:py-16">
      <Breadcrumbs
        items={[{label: isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}]}
      />

      <h1 className="font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-tight font-medium text-[#292522]">
        {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
      </h1>
      <p className="mt-2 text-xs font-medium tracking-[0.06em] uppercase text-[#706963]">
        {BRAND_INFO.titleCaseName} · Malad West, Mumbai
      </p>

      {isPrivacy ? (
        <div className="mt-8 space-y-6 text-sm leading-[1.8] text-[#706963]">
          <section>
            <h2 className="font-display text-2xl font-medium text-[#292522]">
              1. Enquiry Information You Share
            </h2>
            <p className="mt-2">
              When you submit a jewellery, bridal, or store visit enquiry through our website, we collect your name, phone number, optional email address, enquiry category, and message solely so our store staff can respond to your request.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-medium text-[#292522]">
              2. Browser Wishlist & Search Preferences
            </h2>
            <p className="mt-2">
              Saved wishlist items and recent catalogue searches are stored locally in your browser so your selections remain available as you navigate across pages.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-medium text-[#292522]">
              3. Contacting Us About Your Data
            </h2>
            <p className="mt-2">
              For questions or removal requests regarding an enquiry, please call {BRAND_INFO.phoneDisplay} or visit {BRAND_INFO.addressFull}.
            </p>
          </section>
        </div>
      ) : (
        <div className="mt-8 space-y-6 text-sm leading-[1.8] text-[#706963]">
          <section>
            <h2 className="font-display text-2xl font-medium text-[#292522]">
              1. Illustrative Catalogue Showcase
            </h2>
            <p className="mt-2">
              Editorial and product visuals displayed on this website are illustrative representations of DC Fashion Jewellery styling directions. Design availability, exact stone finishes, and store pricing are confirmed directly in-store or upon enquiry.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-medium text-[#292522]">
              2. Store Services & Enquiries
            </h2>
            <p className="mt-2">
              We offer in-store shopping, in-store pickup, and delivery arrangements subject to store confirmation. Submitting an online enquiry does not constitute a binding online checkout or reservation until confirmed by our showroom staff.
            </p>
          </section>
          <section>
            <h2 className="font-display text-2xl font-medium text-[#292522]">
              3. Showroom Location & Hours
            </h2>
            <p className="mt-2">
              Our showroom is located at {BRAND_INFO.addressFull}. Displayed store hours are subject to seasonal or festival confirmation by the store owner.
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
