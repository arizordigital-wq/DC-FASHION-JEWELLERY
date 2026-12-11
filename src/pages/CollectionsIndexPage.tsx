import {useEffect} from 'react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {CollectionCard} from '../components/CollectionCard';
import {Reveal} from '../components/MotionPrimitives';
import {useRouter} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';

export function CollectionsIndexPage() {
  const {activeCategories} = useStore();
  const {setPageMeta} = useRouter();

  useEffect(() => {
    setPageMeta(
      'Collections – DC Fashion Jewellery | Malad West, Mumbai',
      'Explore configurable bridal, American Diamond, earring, necklace set, bangle, ring, party wear, and daily wear jewellery collections.'
    );
  }, [setPageMeta]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-7 lg:px-12 lg:py-16 xl:px-16">
      <Breadcrumbs items={[{label: 'Collections'}]} />

      <Reveal>
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
            Curated Store Catalogue
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.35rem)] leading-[1.12] font-medium text-[#292522]">
            All Jewellery Collections
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#706963]">
            Browse our active store collections spanning bridal ensembles, American Diamond sets, statement earrings, bangles, and everyday accents.
          </p>
        </div>
      </Reveal>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {activeCategories.map((cat, idx) => (
          <Reveal key={cat.slug} delay={idx * 0.04}>
            <CollectionCard category={cat} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
