import { Link } from 'react-router-dom';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ServiceCard from '../components/services/ServiceCard';
import WorkProcessSection from '../components/home/WorkProcessSection';
import FinalCtaBanner from '../components/home/FinalCtaBanner';
import { getServicesByCategory, SERVICE_CATEGORIES } from '../data/services';
import { getBreadcrumbJsonLd } from '../utils/seo';
import NotFound from './NotFound';

export default function ServiceCategory({ category }) {
  const categoryObj = SERVICE_CATEGORIES.find((c) => c.id === category);
  if (!categoryObj) {
    return <NotFound />;
  }

  const servicesList = getServicesByCategory(categoryObj.id);
  const breadcrumbs = [
    { label: 'Services', to: '/services' },
    { label: categoryObj.label, to: categoryObj.path },
  ];

  return (
    <>
      <SeoHead
        title={categoryObj.label}
        description={categoryObj.description}
        path={categoryObj.path}
        image={categoryObj.image}
        jsonLd={getBreadcrumbJsonLd([
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
          { label: categoryObj.label, to: categoryObj.path },
        ])}
      />

      {/* Category Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#082544] via-[#073B78] to-[#005DB5] py-14 text-white sm:py-16 lg:py-20">
        <div className="container-custom relative z-10">
          <Breadcrumbs items={breadcrumbs} light />
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-block rounded-lg bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#EAF7E3]">
                {categoryObj.shortLabel} Solutions
              </span>
              <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
                {categoryObj.label}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
                {categoryObj.description}
              </p>

              {(categoryObj.id === 'healthcare' || categoryObj.id === 'industrial') && (
                <p className="mt-4 max-w-2xl rounded-xl border border-white/20 bg-white/10 p-3.5 text-xs leading-relaxed text-white/90">
                  Scope Note: DeepCleaningCare provides general surface, floor, fixture,
                  and common-area deep cleaning. Clinical sterilisation, regulatory
                  compliance certification, and hazardous or biomedical waste handling remain
                  outside our scope.
                </p>
              )}
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/20 shadow-xl">
                <img
                  src={categoryObj.image}
                  alt={categoryObj.label}
                  width="1200"
                  height="669"
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Switcher */}
      <section className="border-b border-[#E2E8F0] bg-[#F7FAFC] py-4">
        <div className="container-custom flex flex-wrap items-center gap-2">
          <Link
            to="/services"
            className="min-h-[40px] rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#142438] hover:border-[#005DB5] hover:text-[#005DB5]"
          >
            All Services
          </Link>
          {SERVICE_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={cat.path}
              className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors ${
                cat.id === categoryObj.id
                  ? 'bg-[#073B78] text-white'
                  : 'border border-[#E2E8F0] bg-white text-[#142438] hover:border-[#005DB5] hover:text-[#005DB5]'
              }`}
            >
              {cat.shortLabel}
            </Link>
          ))}
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-custom">
          <div className="mb-8">
            <h2 className="font-heading text-2xl font-bold text-[#073B78] sm:text-3xl">
              Available {categoryObj.shortLabel} Services
            </h2>
            <p className="mt-1.5 text-sm text-[#64748B]">
              Select any service below to explore detailed inclusions, areas covered, and
              equipment used.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesList.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <WorkProcessSection bgClass="bg-[#F7FAFC]" />
      <FinalCtaBanner />
    </>
  );
}
