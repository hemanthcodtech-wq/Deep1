import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import EnquiryForm from '../components/forms/EnquiryForm';
import { BUSINESS_CONFIG } from '../config/business';
import { getBreadcrumbJsonLd } from '../utils/seo';

export default function Contact() {
  const {
    phoneDisplay,
    phoneHref,
    email,
    address,
    businessHours,
    whatsappHref,
    isWhatsappConfirmed,
  } = BUSINESS_CONFIG.contact;

  return (
    <>
      <SeoHead
        title="Contact Us"
        description="Have a question or need a deep cleaning service? Contact the DeepCleaningCare team by enquiry form, phone, or email."
        path="/contact-us"
        jsonLd={getBreadcrumbJsonLd([
          { label: 'Home', to: '/' },
          { label: 'Contact Us', to: '/contact-us' },
        ])}
      />

      {/* Hero */}
      <section className="bg-gradient-to-br from-[#082544] via-[#073B78] to-[#005DB5] py-14 text-white sm:py-16">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Contact Us', to: '/contact-us' }]} light />
          <div className="max-w-2xl">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
              Have a question or need a deep cleaning service? Get in touch with our team
              today.
            </p>
          </div>
        </div>
      </section>

      {/* Two-Column Layout */}
      <section className="bg-[#F7FAFC] py-12 sm:py-16 lg:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left: Form */}
            <div className="lg:col-span-7">
              <EnquiryForm
                title="Send Us an Enquiry"
                subtitle="Fill in your property details and our team will respond promptly."
              />
            </div>

            {/* Right: Contact Details & Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-7">
                <h2 className="font-heading text-xl font-bold text-[#073B78]">
                  Contact Information
                </h2>
                <p className="mt-1 text-xs text-[#64748B]">
                  Placeholder values are displayed below until verified client contact details
                  are configured.
                </p>

                <ul className="mt-6 space-y-4 text-sm">
                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF6FF] text-[#005DB5]">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                        Phone
                      </p>
                      <a
                        href={phoneHref}
                        className="font-semibold text-[#142438] hover:text-[#005DB5]"
                      >
                        {phoneDisplay}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF6FF] text-[#005DB5]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                        Email
                      </p>
                      <a
                        href={`mailto:${email}`}
                        className="break-all font-semibold text-[#142438] hover:text-[#005DB5]"
                      >
                        {email}
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF6FF] text-[#005DB5]">
                      <MapPin className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                        Business Address
                      </p>
                      <p className="font-medium text-[#142438]">{address}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EDF6FF] text-[#005DB5]">
                      <Clock className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                        Business Hours
                      </p>
                      <p className="font-medium text-[#142438]">{businessHours}</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF7E3] text-[#48A923]">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-[#64748B]">
                        WhatsApp
                      </p>
                      {isWhatsappConfirmed ? (
                        <a
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#2A6F11] hover:underline"
                        >
                          Chat on WhatsApp →
                        </a>
                      ) : (
                        <p className="text-xs text-[#64748B]">
                          WhatsApp number pending client configuration (<code>VITE_WHATSAPP_NUMBER</code>).
                        </p>
                      )}
                    </div>
                  </li>
                </ul>

                <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#073B78]">
                    Service Coverage Sectors
                  </h3>
                  <ul className="mt-2.5 flex flex-wrap gap-2">
                    {BUSINESS_CONFIG.coverageAreas.map((area) => (
                      <li
                        key={area}
                        className="rounded-lg bg-[#F7FAFC] px-2.5 py-1 text-xs font-medium text-[#142438] ring-1 ring-[#E2E8F0]"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Google Maps Container */}
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
                {BUSINESS_CONFIG.googleMapsEmbedUrl ? (
                  <iframe
                    title="DeepCleaningCare Business Location Map"
                    src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                    className="h-64 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                ) : (
                  <div className="flex h-56 flex-col items-center justify-center bg-[#EDF6FF]/60 p-6 text-center">
                    <MapPin className="h-8 w-8 text-[#005DB5]" aria-hidden="true" />
                    <p className="mt-2 font-heading text-sm font-bold text-[#073B78]">
                      Google Map Location Pending Confirmation
                    </p>
                    <p className="mt-1 max-w-xs text-xs text-[#64748B]">
                      Once the verified office address and embed URL (
                      <code>VITE_GOOGLE_MAPS_EMBED_URL</code>) are confirmed, the interactive
                      map will appear here.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
