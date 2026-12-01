import { Link } from 'react-router-dom';
import { CalendarCheck2, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';

export default function MobileActionBar() {
  const { phoneHref, whatsappHref, isWhatsappConfirmed } = BUSINESS_CONFIG.contact;

  return (
    <div
      className="safe-bottom-padding fixed inset-x-0 bottom-0 z-40 border-t border-[#E2E8F0] bg-white/95 shadow-[0_-6px_20px_rgba(8,37,68,0.08)] backdrop-blur-md md:hidden"
      role="navigation"
      aria-label="Mobile quick actions"
    >
      <div className="grid grid-cols-3 gap-2 px-3 py-2">
        <a
          href={phoneHref}
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#EDF6FF] px-2 text-xs font-semibold text-[#073B78] transition-colors active:bg-[#dcebff]"
        >
          <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Call Now</span>
        </a>

        {isWhatsappConfirmed ? (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#EAF7E3] px-2 text-xs font-semibold text-[#2E7A12] transition-colors active:bg-[#d8f1cb]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <Link
            to="/contact-us"
            className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#EAF7E3] px-2 text-xs font-semibold text-[#2E7A12] transition-colors active:bg-[#d8f1cb]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Contact</span>
          </Link>
        )}

        <Link
          to="/enquiry"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#073B78] px-2 text-xs font-semibold text-white transition-colors active:bg-[#082544]"
        >
          <CalendarCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Enquire</span>
        </Link>
      </div>
    </div>
  );
}
