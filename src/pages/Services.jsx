import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import ServiceCard from '../components/services/ServiceCard';
import FinalCtaBanner from '../components/home/FinalCtaBanner';
import { getServicesByCategory, SERVICE_CATEGORIES } from '../data/services';
import { getBreadcrumbJsonLd } from '../utils/seo';

const FILTER_TABS = [
  { id: 'all', label: 'All Services' },
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'industrial', label: 'Industrial' },
  { id: 'healthcare', label: 'Healthcare' },
];

export default function Services() {
  const [activeCategory, setActiveCategory] = useState('all');

  const breadcrumbs = [{ label: 'Services', to: '/services' }];
  const visibleCategories =
    activeCategory === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.id === activeCategory);

  return (
    <>
      <SeoHead
        title="Our Deep Cleaning Services"
        description="Comprehensive residential, commercial, industrial, and healthcare deep cleaning services by DeepCleaningCare."
        path="/services"
        jsonLd={getBreadcrumbJsonLd([
          { label: 'Home', to: '/' },
          { label: 'Services', to: '/services' },
        ])}
      />

      {/* Full-width inner hero */}
      <section className="bg-gradient-to-br from-[#082544] via-[#073B78] to-[#005DB5] py-14 text-white sm:py-16 lg:py-20">
        <div className="container-custom">
          <Breadcrumbs items={breadcrumbs} light />
          <div className="max-w-3xl">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Our Deep Cleaning Services
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
              Comprehensive deep cleaning solutions for homes, businesses, industries and
              healthcare facilities.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="border-b border-[#E2E8F0] bg-[#F7FAFC] py-5">
        <div className="container-custom">
          <div
            className="flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label="Filter cleaning services by category"
          >
            {FILTER_TABS.map((tab) => {
              const selected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                    selected
                      ? 'bg-[#073B78] text-white shadow-sm'
                      : 'border border-[#E2E8F0] bg-white text-[#142438] hover:border-[#005DB5] hover:text-[#005DB5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Listing */}
      <section className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container-custom">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="space-y-16"
            >
              {visibleCategories.map((cat) => {
                const list = getServicesByCategory(cat.id);
                return (
                  <div key={cat.id} id={cat.id}>
                    <div className="mb-7 flex flex-col justify-between gap-2 border-b border-[#E2E8F0] pb-4 sm:flex-row sm:items-end">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#48A923]">
                          {cat.shortLabel} Sector
                        </span>
                        <h2 className="mt-1 font-heading text-2xl font-bold text-[#073B78] sm:text-3xl">
                          {cat.label}
                        </h2>
                        <p className="mt-1.5 max-w-2xl text-sm text-[#64748B]">
                          {cat.description}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#64748B]">
                        {list.length} {list.length === 1 ? 'Service' : 'Services'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {list.map((service) => (
                        <ServiceCard key={service.slug} service={service} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
