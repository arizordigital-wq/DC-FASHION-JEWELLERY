import {useEffect, useState} from 'react';
import {Maximize2, X} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {JewelleryImage} from '../components/JewelleryImage';
import {Reveal} from '../components/MotionPrimitives';
import {Link, useRouter} from '../context/RouterContext';
import {CAMPAIGN_IMAGES} from '../data/catalogue';

const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Layered Bridal Pearl & Crystal Edit',
    category: 'Bridal & Necklace Sets',
    src: CAMPAIGN_IMAGES.heroModel,
    link: '/product/layered-bridal-pearl-haar',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g2',
    title: 'Maharani Kundan Bridal Suite',
    category: 'Bridal Jewellery',
    src: CAMPAIGN_IMAGES.bridalBanner,
    link: '/product/kundan-pearl-bridal-suite',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'g3',
    title: 'Noor Floral AD Diamond Collar',
    category: 'AD Diamond Jewellery',
    src: CAMPAIGN_IMAGES.adDiamond,
    link: '/product/floral-ad-diamond-collar-set',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g4',
    title: 'Aanya Heritage Pearl Jhumkas',
    category: 'Earrings',
    src: CAMPAIGN_IMAGES.jhumkaEarrings,
    link: '/product/royal-kundan-pearl-jhumkas',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g5',
    title: 'Ruhani Festive Kundan Bangles',
    category: 'Bangles',
    src: CAMPAIGN_IMAGES.festiveBangles,
    link: '/product/sculpted-kundan-ad-bangles',
    aspect: 'aspect-[3/4]',
  },
  {
    id: 'g6',
    title: 'Tara Solitaire Ring & Pearl Accent',
    category: 'Rings & Contemporary',
    src: CAMPAIGN_IMAGES.cocktailRing,
    link: '/product/solitaire-ad-cocktail-ring-set',
    aspect: 'aspect-[3/4]',
  },
];

export function GalleryPage() {
  const {setPageMeta} = useRouter();
  const [selectedItem, setSelectedItem] = useState<(typeof GALLERY_ITEMS)[number] | null>(
    null
  );

  useEffect(() => {
    setPageMeta(
      'Visual Gallery – DC Fashion Jewellery | Malad West, Mumbai',
      'Explore illustrative editorial and studio campaign visuals inspired by DC Fashion Jewellery.'
    );
  }, [setPageMeta]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-7 lg:px-12 lg:py-16 xl:px-16">
      <Breadcrumbs items={[{label: 'Visual Gallery'}]} />

      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
            Illustrative Campaign Visuals
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.12] font-medium text-[#292522]">
            Editorial Lookbook Gallery
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#706963]">
            These visuals are illustrative campaign studies crafted to reflect our bridal, American Diamond, and heritage styling directions. Visit our Crystal Plaza showroom for actual in-store pieces.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {GALLERY_ITEMS.map((item, idx) => (
          <Reveal key={item.id} delay={idx * 0.05}>
            <div className="group overflow-hidden rounded-[18px] border border-[#292522]/8 bg-white">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1E9DD]">
                <JewelleryImage
                  src={item.src}
                  alt={`${item.title} (Illustrative campaign visual)`}
                  imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  className="glass-floating absolute right-3 bottom-3 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#292522] hover:text-[#64243B]"
                  aria-label={`View ${item.title} full screen`}
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
              <div className="p-5">
                <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8D6C37]">
                  {item.category} · Illustrative
                </p>
                <h2 className="mt-1 font-display text-2xl font-medium text-[#292522]">
                  {item.title}
                </h2>
                <Link
                  to={item.link}
                  className="mt-3 inline-block text-xs font-semibold text-[#64243B] hover:underline"
                >
                  View Design Details
                </Link>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#191214]/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
        >
          <button
            type="button"
            onClick={() => setSelectedItem(null)}
            className="absolute top-5 right-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#292522]"
            aria-label="Close gallery viewer"
          >
            <X className="h-5 w-5" />
          </button>
          <div className="max-h-[88vh] max-w-[820px] overflow-hidden rounded-[16px] bg-[#FAF6EF]">
            <JewelleryImage
              src={selectedItem.src}
              alt={selectedItem.title}
              imgClassName="max-h-[78vh] w-auto object-contain"
            />
            <div className="flex items-center justify-between px-5 py-3 text-xs text-[#706963]">
              <span>
                {selectedItem.title} · Illustrative campaign visual
              </span>
              <Link
                to={selectedItem.link}
                onClick={() => setSelectedItem(null)}
                className="font-semibold text-[#64243B] hover:underline"
              >
                Open Design
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
