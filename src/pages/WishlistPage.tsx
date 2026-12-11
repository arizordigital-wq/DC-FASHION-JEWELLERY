import {useEffect} from 'react';
import {Heart, MessageSquare, Trash2} from 'lucide-react';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {JewelleryImage} from '../components/JewelleryImage';
import {Link, useRouter} from '../context/RouterContext';
import {useStore} from '../context/StoreContext';

export function WishlistPage() {
  const {setPageMeta} = useRouter();
  const {wishlistProducts, removeFromWishlist, openEnquiryModal} = useStore();

  useEffect(() => {
    setPageMeta(
      'Saved Wishlist – DC Fashion Jewellery | Malad West, Mumbai',
      'Review your saved jewellery designs and enquire directly with DC Fashion Jewellery.'
    );
  }, [setPageMeta]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-7 lg:px-12 lg:py-16 xl:px-16">
      <Breadcrumbs items={[{label: 'Wishlist'}]} />

      <div className="flex flex-col justify-between gap-4 border-b border-[#DCD4C9] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8D6C37]">
            Personal Curation
          </p>
          <h1 className="mt-2 font-display text-[clamp(2.25rem,4vw,3.25rem)] leading-tight font-medium text-[#292522]">
            Saved Jewellery Designs
          </h1>
          <p className="tabular-nums mt-2 text-sm text-[#706963]">
            {wishlistProducts.length}{' '}
            {wishlistProducts.length === 1 ? 'design' : 'designs'} saved for your store visit or enquiry
          </p>
        </div>

        {wishlistProducts.length > 0 && (
          <button
            type="button"
            onClick={() => openEnquiryModal(wishlistProducts[0])}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#64243B] px-6 text-xs font-semibold text-white transition-colors hover:bg-[#351421]"
          >
            <MessageSquare className="h-4 w-4" />
            <span>Enquire About Saved Designs</span>
          </button>
        )}
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="mx-auto my-14 max-w-md rounded-[18px] border border-[#DCD4C9] bg-white p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#B9975B]/40 bg-[#FAF6EF] text-[#64243B]">
            <Heart className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <h2 className="mt-4 font-display text-3xl font-medium text-[#292522]">
            No Saved Designs Yet
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#706963]">
            Tap the heart icon on any jewellery piece while browsing to keep track of favourites for your showroom visit.
          </p>
          <Link
            to="/collections"
            className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-[#64243B] px-7 text-xs font-semibold text-white hover:bg-[#351421]"
          >
            Explore Collections
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {wishlistProducts.map((product) => (
            <article
              key={product.slug}
              className="flex flex-col overflow-hidden rounded-[14px] border border-[#292522]/8 bg-white"
            >
              <Link
                to={`/product/${product.slug}`}
                className="aspect-[4/5] w-full overflow-hidden bg-[#F1E9DD]"
              >
                <JewelleryImage src={product.primaryImage} alt={product.name} />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[11px] font-medium tracking-[0.08em] uppercase text-[#8D6C37]">
                    {product.categoryName}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-medium text-[#292522]">
                    <Link
                      to={`/product/${product.slug}`}
                      className="hover:text-[#64243B]"
                    >
                      {product.name}
                    </Link>
                  </h2>
                  <p className="mt-1.5 text-xs text-[#706963]">{product.shortDescription}</p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#DCD4C9]/70 pt-4">
                  <button
                    type="button"
                    onClick={() => openEnquiryModal(product)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#64243B] px-4 text-xs font-semibold text-white hover:bg-[#351421]"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Enquire</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeFromWishlist(product.slug)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#DCD4C9] px-4 text-xs font-medium text-[#706963] hover:border-[#B33A3A] hover:text-[#B33A3A]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
