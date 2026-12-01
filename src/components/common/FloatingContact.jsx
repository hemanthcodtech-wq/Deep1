import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import { useReducedMotionPref } from '../../hooks/useMediaQuery';

export default function FloatingContact() {
  const prefersReduced = useReducedMotionPref();
  const { phoneHref, whatsappHref, isWhatsappConfirmed } = BUSINESS_CONFIG.contact;

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.5 }}
      className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 md:flex"
      aria-label="Quick contact actions"
    >
      {/* WhatsApp Button */}
      {isWhatsappConfirmed ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#48A923] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#3e941d]"
        >
          <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-[#082544] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
            WhatsApp Us
          </span>
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </a>
      ) : (
        <Link
          to="/enquiry"
          aria-label="Send a service enquiry"
          className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#48A923] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#3e941d]"
        >
          <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-[#082544] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
            Enquire / WhatsApp
          </span>
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
        </Link>
      )}

      {/* Phone Call Button */}
      <a
        href={phoneHref}
        aria-label="Call DeepCleaningCare"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#073B78] text-white shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#005DB5]"
      >
        <span className="pointer-events-none absolute right-14 whitespace-nowrap rounded-lg bg-[#082544] px-3 py-1.5 text-xs font-medium text-white opacity-0 shadow-md transition-opacity duration-200 group-hover:opacity-100">
          Call Us
        </span>
        <Phone className="h-5 w-5" aria-hidden="true" />
      </a>
    </motion.div>
  );
}
