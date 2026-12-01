import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';

export default function ServiceCard({ service }) {
  const detailsUrl = `/services/${service.category}/${service.slug}`;
  const enquiryUrl = `/enquiry?service=${encodeURIComponent(service.slug)}`;

  return (
    <article className="premium-card group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs hover:border-[#005DB5]/40">
      <Link
        to={detailsUrl}
        data-cursor="View"
        className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7FAFC]"
      >
        <img
          src={service.image}
          alt={service.title}
          width="1200"
          height="669"
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="absolute left-3.5 top-3.5 rounded-lg bg-white/95 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-[#073B78] shadow-xs">
          {service.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-heading text-lg font-bold text-[#142438] transition-colors group-hover:text-[#073B78]">
          <Link to={detailsUrl}>{service.title}</Link>
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
          {service.shortDescription}
        </p>

        {service.highlights?.length > 0 && (
          <ul className="mt-4 space-y-1.5 border-t border-[#E2E8F0]/80 pt-3.5">
            {service.highlights.slice(0, 3).map((hl) => (
              <li key={hl} className="flex items-center gap-2 text-xs font-medium text-[#142438]">
                <Check className="h-3.5 w-3.5 shrink-0 text-[#48A923]" aria-hidden="true" />
                <span>{hl}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 grid grid-cols-2 gap-2.5 pt-2">
          <Link
            to={detailsUrl}
            className="inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl border border-[#E2E8F0] bg-[#F7FAFC] px-3 py-2 text-xs font-semibold text-[#073B78] transition-colors hover:border-[#005DB5] hover:bg-[#EDF6FF] sm:text-sm"
          >
            <span>View Details</span>
          </Link>
          <Link
            to={enquiryUrl}
            className="group/btn inline-flex min-h-[44px] items-center justify-center gap-1 rounded-xl bg-[#073B78] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#005DB5] sm:text-sm"
          >
            <span>Enquire Now</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
