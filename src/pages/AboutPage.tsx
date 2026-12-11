import {useEffect} from 'react';
import {ArrowRight, Gem, HeartHandshake, MapPin, Sparkles} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {JewelleryImage} from '../components/JewelleryImage';
import {EditorialImageReveal, Reveal} from '../components/MotionPrimitives';
import {Link, useRouter} from '../context/RouterContext';
import {BRAND_INFO, CAMPAIGN_IMAGES} from '../data/catalogue';

export function AboutPage() {
  const {setPageMeta} = useRouter();

  useEffect(() => {
    setPageMeta(
      'About Us – DC Fashion Jewellery | Malad West, Mumbai',
      'Learn about DC Fashion Jewellery (डीसी फैशन ज्वेलरी) at Crystal Plaza, Malad West—combining royal Indian heritage with contemporary fashion.'
    );
  }, [setPageMeta]);

  return (
    <div>
      <section className="bg-[#F5F0E8]">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-12 sm:px-7 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-20 xl:px-16">
          <div className="lg:col-span-6">
            <Breadcrumbs items={[{label: 'About Us'}]} />
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#8D6C37]">
                {BRAND_INFO.hindiName} · Malad West, Mumbai
              </p>
              <h1 className="mt-2 font-display text-[clamp(2.35rem,4vw,3.5rem)] leading-[1.1] font-medium text-[#292522]">
                Royal Indian Heritage,{' '}
                <span className="font-script text-[1.22em] text-[#64243B]">
                  Contemporary
                </span>{' '}
                Luxury.
              </h1>
              <p className="mt-5 text-base leading-[1.75] text-[#706963]">
                DC Fashion Jewellery is an imitation jewellery destination in Crystal Plaza, Malad West, Mumbai—created for women who appreciate thoughtful artistry, bridal richness, and graceful everyday accessories without compromise.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/collections"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#64243B] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#351421]"
                >
                  <span>Explore Collections</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/visit-store"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#64243B] px-7 text-sm font-semibold text-[#64243B] transition-colors hover:bg-[#FAF6EF]"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Visit Our Store</span>
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <EditorialImageReveal className="overflow-hidden rounded-[24px] bg-[#E9DCC5]">
              <div className="aspect-[4/3]">
                <JewelleryImage
                  src={CAMPAIGN_IMAGES.bridalBanner}
                  alt="Illustrative bridal jewellery showcase representing DC Fashion Jewellery aesthetic"
                  priority
                />
              </div>
            </EditorialImageReveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-7 lg:px-12 lg:py-24 xl:px-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {[
            {
              icon: Gem,
              title: 'Curated Variety',
              body: 'From grand bridal kundan sets and shimmering American Diamond pieces to lightweight daily wear, our showroom brings wide variety together under one roof.',
            },
            {
              icon: Sparkles,
              title: 'Fresh Seasonal Designs',
              body: 'Regularly refreshed collections ensure shoppers discover contemporary finishes alongside timeless traditional silhouettes for weddings and festivals.',
            },
            {
              icon: HeartHandshake,
              title: 'Patient, Personal Guidance',
              body: 'Rated 4.9/5 across 271 Google Reviews, our Malad West team is known for friendly, unhurried assistance while matching jewellery to your outfit.',
            },
          ].map((item, idx) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="h-full rounded-[18px] border border-[#292522]/8 bg-white p-8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B9975B]/45 bg-[#FAF6EF] text-[#64243B]">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </div>
                  <h2 className="mt-5 font-display text-3xl font-medium text-[#292522]">
                    {item.title}
                  </h2>
                  <p className="mt-3 text-sm leading-[1.7] text-[#706963]">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
    </div>
  );
}
