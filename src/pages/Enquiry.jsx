import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Phone, Sparkles } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import EnquiryForm from '../components/forms/EnquiryForm';
import { getServiceBySlug, SERVICE_CATEGORIES } from '../data/services';
import { BUSINESS_CONFIG } from '../config/business';
import { getBreadcrumbJsonLd } from '../utils/seo';

export default function Enquiry() {
  const [searchParams] = useSearchParams();
  const serviceSlug = searchParams.get('service') || '';
  const categoryParam = searchParams.get('category') || '';

  const selectedService = serviceSlug ? getServiceBySlug(serviceSlug) : null;
  const selectedCategory =
    selectedService?.category ||
    SERVICE_CATEGORIES.find((c) => c.id === categoryParam)?.id ||
    '';

  return (
    <>
      <SeoHead
        title="Service Enquiry"
        description="Request a tailored deep cleaning service plan for your home, office, industrial unit, or healthcare facility."
        path="/enquiry"
        jsonLd={getBreadcrumbJsonLd([
          { label: 'Home', to: '/' },
          { label: 'Service Enquiry', to: '/enquiry' },
        ])}
      />

      <section className="bg-gradient-to-br from-[#082544] via-[#073B78] to-[#005DB5] py-12 text-white sm:py-16">
        <div className="container-custom">
          <Breadcrumbs items={[{ label: 'Service Enquiry', to: '/enquiry' }]} light />
          <div className="max-w-2xl">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Book or Enquire for Deep Cleaning
            </h1>
            <p className="mt-3 text-base leading-relaxed text-white/85 sm:text-lg">
              Tell us about your property, location, and preferred schedule so our team can
              prepare the right cleaning plan.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7FAFC] py-12 sm:py-16 lg:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Form Column */}
            <div className="lg:col-span-7">
              <EnquiryForm
                defaultCategory={selectedCategory}
                defaultServiceSlug={selectedService?.slug || ''}
                title="Service Enquiry Form"
                subtitle="Fields marked with * are required. Prefer speaking directly? Call us anytime."
              />
            </div>

            {/* Service Summary Column */}
            <div className="space-y-6 lg:col-span-5">
              {selectedService ? (
                <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs">
                  <img
                    src={selectedService.image}
                    alt={selectedService.title}
                    width="1200"
                    height="669"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="p-6">
                    <span className="inline-block rounded-lg bg-[#EAF7E3] px-2.5 py-1 text-xs font-semibold text-[#2A6F11]">
                      Selected Service • {selectedService.categoryLabel}
                    </span>
                    <h2 className="mt-3 font-heading text-xl font-bold text-[#073B78]">
                      {selectedService.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {selectedService.shortDescription}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-4">
                      {selectedService.included.slice(0, 4).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs font-medium text-[#142438]"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#48A923]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={`/services/${selectedService.category}/${selectedService.slug}`}
                      className="mt-5 inline-block text-xs font-semibold text-[#005DB5] hover:underline"
                    >
                      View full service checklist →
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF6FF] text-[#005DB5]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 font-heading text-xl font-bold text-[#073B78]">
                    What Happens After You Enquire?
                  </h2>
                  <ul className="mt-4 space-y-3 text-sm text-[#64748B]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#48A923]" />
                      <span>Our coordinator reviews your property type and cleaning scope.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#48A923]" />
                      <span>We confirm team size, equipment plan, and available time slots.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#48A923]" />
                      <span>You receive transparent next steps with no obligation.</span>
                    </li>
                  </ul>
                </div>
              )}

              <div className="rounded-2xl border border-[#E2E8F0] bg-[#082544] p-6 text-white">
                <h3 className="font-heading text-lg font-bold text-white">
                  Need Immediate Assistance?
                </h3>
                <p className="mt-1.5 text-sm text-white/80">
                  Speak directly with our booking desk for urgent move-in or commercial
                  scheduling.
                </p>
                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#48A923] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3d941c]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{BUSINESS_CONFIG.contact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
