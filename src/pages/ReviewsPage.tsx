import {useEffect} from 'react';
import {ExternalLink, MapPin, Star} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {Reveal} from '../components/MotionPrimitives';
import {Link, useRouter} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';
import {BRAND_INFO, VERIFIED_FEEDBACK_THEMES} from '../data/catalogue';

export function ReviewsPage() {
  const {setPageMeta} = useRouter();
  const {storeConfig} = useStore();

  useEffect(() => {
    setPageMeta(
      'Customer Reviews – DC Fashion Jewellery | 4.9/5 Google Rating',
      'Rated 4.9 out of 5 across 271 Google Reviews for wide selection, bridal & AD diamond pieces, fair prices, and helpful staff in Malad West, Mumbai.'
    );
  }, [setPageMeta]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-7 lg:px-12 lg:py-16 xl:px-16">
      <Breadcrumbs items={[{label: 'Customer Reviews'}]} />

      <Reveal>
        <div className="rounded-[24px] bg-[#351421] p-8 text-white sm:p-12">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#D3B77E]">
            Verified Google Rating Summary
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-5">
            <span className="tabular-nums font-display text-6xl font-medium">
              {BRAND_INFO.googleRating} / 5
            </span>
            <div>
              <div className="flex items-center gap-1 text-[#D3B77E]">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-5 w-5 fill-current" />
                ))}
              </div>
              <p className="tabular-nums mt-1.5 text-sm text-[#E8DED5]">
                Based on {BRAND_INFO.googleReviewCount} verified Google Reviews
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#E8DED5]">
            Below are the verified themes consistently highlighted by shoppers visiting DC Fashion Jewellery at Crystal Plaza, Malad West. Individual review quotes are omitted unless published directly from the verified store profile.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {storeConfig.googleReviewsUrl ? (
              <a
                href={storeConfig.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#64243B] px-6 text-xs font-semibold text-white hover:bg-[#8A5265]"
              >
                <span>View Google Reviews</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            ) : (
              <Link
                to="/visit-store"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#64243B] px-6 text-xs font-semibold text-white hover:bg-[#8A5265]"
              >
                <MapPin className="h-4 w-4" />
                <span>Visit Our Malad West Store</span>
              </Link>
            )}
          </div>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {VERIFIED_FEEDBACK_THEMES.map((theme, idx) => (
          <Reveal key={theme.id} delay={idx * 0.06}>
            <article className="h-full rounded-[18px] border border-[#292522]/8 bg-white p-7">
              <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#8D6C37]">
                {theme.aspect}
              </p>
              <h2 className="mt-2 font-display text-3xl font-medium text-[#292522]">
                {theme.title}
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-[#706963]">
                {theme.summary}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
