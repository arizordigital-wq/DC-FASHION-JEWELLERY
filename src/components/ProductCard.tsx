import React from 'react';
import {Eye, Heart, MessageSquare} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';
import type {ProductItem} from '../types/store';
import {JewelleryImage} from './JewelleryImage';

interface ProductCardProps {
  product: ProductItem;
  showQuickView?: boolean;
}

export function ProductCard({product, showQuickView = true}: ProductCardProps) {
  const {isWishlisted, toggleWishlist, openQuickView, openEnquiryModal} = useStore();
  const saved = isWishlisted(product.slug);

  return (
    <article className="group flex flex-col overflow-hidden rounded-[12px] border border-[#292522]/8 bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(41,37,34,0.1)]">
      {/* 4:5 Sharp Image Container */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F1E9DD]">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <JewelleryImage
            src={product.primaryImage}
            alt={product.name}
            fallbackTitle={product.name}
            imgClassName="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
        </Link>

        {/* Floating Top-Right Controls */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            className={`glass-floating flex h-10 w-10 items-center justify-center rounded-full transition-colors ${
              saved
                ? 'bg-[#64243B] text-white'
                : 'text-[#292522] hover:text-[#64243B]'
            }`}
            aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            aria-pressed={saved}
          >
            <Heart
              className="h-4 w-4"
              fill={saved ? 'currentColor' : 'none'}
              strokeWidth={1.75}
            />
          </button>

          {showQuickView && (
            <button
              type="button"
              onClick={() => openQuickView(product)}
              className="glass-floating flex h-10 w-10 items-center justify-center rounded-full text-[#292522] opacity-100 transition-all hover:text-[#64243B] lg:opacity-0 lg:group-hover:opacity-100 lg:focus-visible:opacity-100"
              aria-label={`Quick view ${product.name}`}
            >
              <Eye className="h-4 w-4" strokeWidth={1.75} />
            </button>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-medium tracking-[0.08em] uppercase text-[#706963]">
            <span className="truncate">{product.categoryName}</span>
            {product.isNewArrival && (
              <>
                <span aria-hidden="true" className="text-[#B9975B]">
                  ·
                </span>
                <span className="text-[#64243B]">New</span>
              </>
            )}
          </div>

          <h3 className="mt-1.5 font-display text-xl leading-snug font-semibold text-[#292522]">
            <Link
              to={`/product/${product.slug}`}
              className="transition-colors hover:text-[#64243B]"
            >
              {product.name}
            </Link>
          </h3>

          <p className="mt-1.5 text-xs leading-relaxed text-[#706963]">
            {product.price !== null
              ? `₹${product.price.toLocaleString('en-IN')}`
              : 'Illustrative design · Store enquiry'}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#DCD4C9]/70 pt-3.5">
          <Link
            to={`/product/${product.slug}`}
            className="inline-flex min-h-[38px] items-center text-xs font-semibold tracking-[0.04em] text-[#64243B] transition-colors hover:text-[#351421]"
          >
            View Details
          </Link>

          <button
            type="button"
            onClick={() => openEnquiryModal(product)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#64243B] px-3.5 py-1.5 text-xs font-semibold text-white transition-all duration-200 hover:bg-[#351421] active:scale-[0.97]"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>Enquire</span>
          </button>
        </div>
      </div>
    </article>
  );
}
