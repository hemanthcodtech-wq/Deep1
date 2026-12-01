import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Phone,
  ShieldAlert,
  Sparkles,
  Wrench,
} from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import BeforeAfterSlider from '../components/home/BeforeAfterSlider';
import FaqSection from '../components/home/FaqSection';
import ServiceCard from '../components/services/ServiceCard';
import EnquiryForm from '../components/forms/EnquiryForm';
import FinalCtaBanner from '../components/home/FinalCtaBanner';
import { getRelatedServices, getServiceByCategoryAndSlug } from '../data/services';
import { getBreadcrumbJsonLd, getServiceJsonLd } from '../utils/seo';
import { BUSINESS_CONFIG } from '../config/business';
import NotFound from './NotFound';

export default function ServiceDetails() {
  const { category, slug } = useParams();
  const service = getServiceByCategoryAndSlug(category, slug);

  if (!service) {
    return <NotFound />;
  }

  const related = getRelatedServices(service.category, service.slug, 3);
  const servicePath = `/services/${service.category}/${service.slug}`;
  const breadcrumbs = [
    { label: 'Services', to: '/services' },
    { label: service.categoryLabel, to: `/services/${service.category}` },
    { label: service.title, to: servicePath },
  ];

  const isRestrictedClaimSector =
    service.category === 'healthcare' || service.category === 'industrial';

  return (
    <>
      <SeoHead
        title={service.title}
        description={service.shortDescription}
        path={servicePath}
        image={service.image}
        jsonLd={[
          getServiceJsonLd(service),
          getBreadcrumbJsonLd([{ label: 'Home', to: '/' }, ...breadcrumbs]),
        ]}
      />

      {/* 1. Service-specific hero banner & 2. Breadcrumb navigation */}
      <section className="bg-gradient-to-br from-[#082544] via-[#073B78] to-[#005DB5] py-12 text-white sm:py-16">
        <div className="container-custom">
          <Breadcrumbs items={breadcrumbs} light />

          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-lg bg-[#48A923] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                {service.categoryLabel}
              </span>
              <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {service.shortDescription}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#service-enquiry-form"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#073B78] shadow-sm transition-colors hover:bg-[#EAF7E3]"
                >
                  <span>Enquire for {service.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={BUSINESS_CONFIG.contact.phoneHref}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Us</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/20 shadow-xl">
                <img
                  src={service.image}
                  alt={service.title}
                  width="1200"
                  height="669"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Desktop Sidebar */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-custom">
          {/* Mobile quick jump button (compact, does not cover content) */}
          <div className="mb-8 flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#EDF6FF] p-3.5 lg:hidden">
            <span className="text-xs font-semibold text-[#073B78]">
              Need a custom estimate for {service.title}?
            </span>
            <a
              href="#service-enquiry-form"
              className="shrink-0 rounded-lg bg-[#073B78] px-3.5 py-2 text-xs font-semibold text-white"
            >
              Enquire Now
            </a>
          </div>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Details Column */}
            <div className="space-y-12 lg:col-span-7">
              {/* 3. Service Overview */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#073B78]">
                  Service Overview
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                  {service.overview}
                </p>

                {isRestrictedClaimSector && (
                  <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#005DB5]/25 bg-[#EDF6FF] p-4 text-xs leading-relaxed text-[#142438]">
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#005DB5]"
                      aria-hidden="true"
                    />
                    <div>
                      <strong>Scope Clarification:</strong> DeepCleaningCare performs general
                      surface, floor, washroom, glass, and common-area deep cleaning. We do
                      not perform medical sterilisation, infection-control certification,
                      hazardous/biomedical waste handling, or regulatory compliance audits.
                    </div>
                  </div>
                )}
              </div>

              {/* 4. What is Included */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#073B78]">
                  What Is Included
                </h2>
                <ul className="mt-4 grid grid-cols-1 gap-3">
                  {service.included.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-xl border border-[#E2E8F0] bg-[#F7FAFC] p-4 text-sm text-[#142438]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#48A923]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 5. Areas Covered */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#073B78]">
                  Areas Covered
                </h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {service.areasCovered.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#EDF6FF] px-3.5 py-2 text-xs font-semibold text-[#073B78] sm:text-sm"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#48A923]" aria-hidden="true" />
                      <span>{area}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* 6. Cleaning Process */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#073B78]">
                  Our Cleaning Process
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {service.process.map((proc) => (
                    <div
                      key={proc.step}
                      className="rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs"
                    >
                      <span className="inline-block rounded-lg bg-[#EAF7E3] px-2.5 py-1 text-xs font-bold text-[#2A6F11]">
                        Step {proc.step}
                      </span>
                      <h3 className="mt-3 font-heading text-base font-bold text-[#142438]">
                        {proc.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
                        {proc.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 7. Equipment & Cleaning Approach */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#073B78]">
                  Equipment &amp; Cleaning Approach
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {service.equipmentApproach.map((eq) => (
                    <li
                      key={eq}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#64748B] sm:text-base"
                    >
                      <Wrench
                        className="mt-1 h-4 w-4 shrink-0 text-[#005DB5]"
                        aria-hidden="true"
                      />
                      <span>{eq}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 8. Benefits of the Service */}
              <div className="rounded-2xl border border-[#48A923]/25 bg-[#EAF7E3]/55 p-6">
                <h2 className="font-heading text-xl font-bold text-[#073B78] sm:text-2xl">
                  Benefits of This Service
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {service.benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm font-medium text-[#142438]"
                    >
                      <Sparkles
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#48A923]"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 9. Before-and-after gallery */}
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#073B78]">
                  Before &amp; After Preview
                </h2>
                <p className="mt-2 mb-4 text-sm text-[#64748B]">
                  Drag the handle to compare typical surface transformation results.
                </p>
                <BeforeAfterSlider
                  beforeImage={service.beforeAfter.beforeImage}
                  afterImage={service.beforeAfter.afterImage}
                  caption={service.beforeAfter.label}
                />
              </div>
            </div>

            {/* 12. Sticky Enquiry Sidebar (Desktop) */}
            <div className="lg:col-span-5" id="service-enquiry-form">
              <div className="lg:sticky lg:top-24">
                <EnquiryForm
                  compact
                  defaultCategory={service.category}
                  defaultServiceSlug={service.slug}
                  title={`Enquire for ${service.title}`}
                  subtitle="Get a tailored plan and scheduling options for your premises."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Frequently Asked Questions */}
      <FaqSection
        items={service.faqs.map((f) => ({ question: f.q, answer: f.a }))}
        title={`${service.title} – FAQs`}
        subtitle="Answers to common questions about this cleaning scope."
      />

      {/* 11. Related Services */}
      {related.length > 0 && (
        <section className="bg-white py-14 sm:py-16">
          <div className="container-custom">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <h2 className="font-heading text-2xl font-bold text-[#073B78] sm:text-3xl">
                  Related {service.categoryLabel}
                </h2>
                <p className="mt-1.5 text-sm text-[#64748B]">
                  Explore other spaces we service within this category.
                </p>
              </div>
              <Link
                to={`/services/${service.category}`}
                className="text-sm font-semibold text-[#005DB5] hover:underline"
              >
                View All →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <ServiceCard key={rel.slug} service={rel} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 13. Final CTA */}
      <FinalCtaBanner />
    </>
  );
}
