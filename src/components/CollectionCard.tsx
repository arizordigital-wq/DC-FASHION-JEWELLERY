import {ArrowRight} from 'lucide-react';
import {Link} from '../context/RouterContext';
import type {CategoryItem} from '../types/store';
import {CategoryMotifArtwork, JewelleryImage} from './JewelleryImage';

export function CollectionCard({category}: {category: CategoryItem}) {
  return (
    <Link
      to={`/collections/${category.slug}`}
      className="group flex flex-col overflow-hidden rounded-[18px] border border-[#292522]/8 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(41,37,34,0.1)]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1E9DD]">
        {category.heroImage ? (
          <JewelleryImage
            src={category.heroImage}
            alt={`${category.title} illustrative collection showcase`}
            fallbackTitle={category.title}
            imgClassName="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />
        ) : (
          <CategoryMotifArtwork category={category} />
        )}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="text-[11px] font-medium tracking-[0.1em] uppercase text-[#8D6C37]">
            {category.occasionFocus}
          </p>
          <h3 className="mt-1.5 font-display text-2xl font-medium text-[#292522] transition-colors group-hover:text-[#64243B]">
            {category.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#706963]">
            {category.description}
          </p>
        </div>

        <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.06em] uppercase text-[#64243B]">
          <span>Explore Collection</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
        </div>
      </div>
    </Link>
  );
}
