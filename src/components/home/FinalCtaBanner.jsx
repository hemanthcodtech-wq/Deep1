import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import Reveal from '../animations/Reveal';
import ScrollScrubImage from '../animations/ScrollScrubImage';

export default function FinalCtaBanner({
  heading = 'Ready for a Cleaner, Healthier Space?',
  description = 'Tell us your cleaning requirements and let our team help you find a suitable cleaning solution.',
}) {
  const { phoneHref, whatsappHref, isWhatsappConfirmed } = BUSINESS_CONFIG.contact;
  const primaryLabel = BUSINESS_CONFIG.offersFreeQuote ? 'Get a Free Quote' : 'Request an Estimate';

  return (
    <section className="bg-white pb-16 pt-4 sm:pb-20 lg:pb-24">
      <div className="container-custom">
        <ScrollScrubImage>
          <Reveal variant="scale">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#073B78] via-[#005DB5] to-[#2B8A29] px-6 py-12 text-white shadow-[0_24px_56px_rgba(7,59,120,0.22)] sm:px-10 sm:py-14 lg:px-14 lg:py-16">
            {/* Subtle pattern accents */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 left-10 h-60 w-60 rounded-full bg-[#48A923]/25 blur-2xl"
            />

            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <h2 className="font-heading text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl">
                  {heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-white/90 sm:text-lg">
                  {description}
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
                <Link
                  to="/enquiry"
                  className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#073B78] shadow-md transition-all duration-200 hover:bg-[#EAF7E3]"
                >
                  <span>{primaryLabel}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>

                <a
                  href={phoneHref}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Us</span>
                </a>

                {isWhatsappConfirmed ? (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#48A923] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3d941c]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Us</span>
                  </a>
                ) : (
                  <Link
                    to="/contact-us"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#48A923] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#3d941c]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Contact Us</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        </Reveal>
        </ScrollScrubImage>
      </div>
    </section>
  );
}
