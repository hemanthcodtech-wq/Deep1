import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function Breadcrumbs({ items = [], light = false }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-sm ${
          light ? 'text-white/80' : 'text-[#64748B]'
        }`}
      >
        <li className="flex items-center">
          <Link
            to="/"
            className={`inline-flex items-center gap-1.5 rounded px-1 py-0.5 transition-colors ${
              light ? 'hover:text-white' : 'hover:text-[#073B78]'
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.to || item.label} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
              {isLast || !item.to ? (
                <span
                  aria-current="page"
                  className={`font-medium ${light ? 'text-white' : 'text-[#142438]'}`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={`rounded px-1 py-0.5 transition-colors ${
                    light ? 'hover:text-white' : 'hover:text-[#073B78]'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
