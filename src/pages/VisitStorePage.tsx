import {useEffect} from 'react';
import {ShoppingBag, Store, Truck} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {Reveal} from '../components/MotionPrimitives';
import {StoreLocationCard} from '../components/StoreLocationCard';
import {Link, useRouter} from '../context/RouterContext';

export function VisitStorePage() {
  const {setPageMeta} = useRouter();

  useEffect(() => {
    setPageMeta(
      'Visit Our Store – DC Fashion Jewellery | Crystal Plaza, Malad West',
      'Visit DC Fashion Jewellery at Shop No. 11, 2nd Floor, Crystal Plaza, Anand Road, Malad West, Mumbai for in-store shopping, pickup, and delivery.'
    );
  }, [setPageMeta]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-7 lg:px-12 lg:py-16 xl:px-16">
      <Breadcrumbs items={[{label: 'Visit Store'}]} />

      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
            Malad West Showroom
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.12] font-medium text-[#292522]">
            Discover Your Favourite Designs in Person
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#706963]">
            Step into our showroom on the Second Floor of Crystal Plaza, Anand Road, Malad West. Our helpful staff are glad to guide you through bridal sets, AD diamond designs, and daily wear pieces.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {[
          {
            icon: Store,
            title: 'In-Store Shopping',
            body: 'Try on necklaces, jhumkas, and bangles in person with patient guidance from our showroom specialists.',
          },
          {
            icon: ShoppingBag,
            title: 'In-Store Pickup',
            body: 'Coordinate your selection with our team in advance and collect comfortably from Crystal Plaza.',
          },
          {
            icon: Truck,
            title: 'Delivery Available',
            body: 'Ask our staff about convenient delivery options when placing your jewellery enquiry.',
          },
        ].map((service, idx) => {
          const Icon = service.icon;
          return (
            <Reveal key={service.title} delay={idx * 0.05}>
              <div className="h-full rounded-[16px] border border-[#292522]/8 bg-white p-6">
                <Icon className="h-5 w-5 text-[#64243B]" strokeWidth={1.75} />
                <h2 className="mt-4 font-display text-2xl font-medium text-[#292522]">
                  {service.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#706963]">{service.body}</p>
              </div>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-10">
        <StoreLocationCard />
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-[18px] bg-[#F5F0E8] p-6 sm:p-8">
        <div>
          <h2 className="font-display text-2xl font-medium text-[#292522]">
            Planning a Bridal or Occasion Visit?
          </h2>
          <p className="mt-1 text-sm text-[#706963]">
            Share your preferred date or jewellery requirements ahead of time.
          </p>
        </div>
        <Link
          to="/contact"
          className="inline-flex min-h-[44px] items-center rounded-full bg-[#64243B] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#351421]"
        >
          Send Store Visit Enquiry
        </Link>
      </div>
    </div>
  );
}
