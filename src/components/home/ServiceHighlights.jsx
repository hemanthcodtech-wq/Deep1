import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Factory, HeartPulse, Home } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../../data/services';
import Reveal from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

const ICON_MAP = {
  Home,
  Building2,
  Factory,
  HeartPulse,
};

export default function ServiceHighlights() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24" id="services-overview">
      <div className="container-custom">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-lg bg-[#EDF6FF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#005DB5]">
            Core Cleaning Sectors
          </span>
          <h2 className="section-heading mt-3 text-[#073B78]">
            Comprehensive Deep Cleaning Solutions
          </h2>
          <p className="mt-3 text-base text-[#64748B] sm:text-lg">
            Dedicated teams and tailored procedures across residential, commercial, industrial,
            and healthcare environments.
          </p>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICE_CATEGORIES.map((category) => {
            const Icon = ICON_MAP[category.iconName] || Home;
            return (
              <StaggerItem key={category.id}>
                <article
                  data-cursor="Explore"
                  className="premium-card group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-xs hover:border-[#005DB5]/40"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#073B78] via-[#005DB5] to-[#48A923] transition-transform duration-300 group-hover:scale-x-100"
                  />
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F7FAFC]">
                    <img
                      src={category.image}
                      alt={category.label}
                      width="1200"
                      height="669"
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute left-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-xl bg-white/95 text-[#073B78] shadow-sm transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#073B78] group-hover:text-white">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <h3 className="font-heading text-lg font-bold text-[#142438] transition-colors group-hover:text-[#073B78]">
                      {category.label}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[#64748B]">
                      {category.tagline}
                    </p>
                    <Link
                      to={category.path}
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#005DB5] transition-colors group-hover:text-[#073B78]"
                    >
                      <span>Explore Service</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
