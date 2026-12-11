import {Link} from '../context/RouterContext';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export function Breadcrumbs({items, dark = false}: {items: BreadcrumbItem[]; dark?: boolean}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-2 text-xs font-medium tracking-[0.06em] uppercase ${
          dark ? 'text-[#E8DED5]' : 'text-[#706963]'
        }`}
      >
        <li>
          <Link
            to="/"
            className={`transition-colors ${
              dark ? 'hover:text-white' : 'hover:text-[#64243B]'
            }`}
          >
            Home
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={`${item.label}-${idx}`} className="flex items-center gap-2">
              <span aria-hidden="true" className="text-[#B9975B]">
                /
              </span>
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className={`transition-colors ${
                    dark ? 'hover:text-white' : 'hover:text-[#64243B]'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className={dark ? 'text-white' : 'text-[#292522]'}
                >
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
