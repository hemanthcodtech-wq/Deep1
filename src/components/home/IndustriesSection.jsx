import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

const INDUSTRIES = [
  {
    name: 'Homes and Apartments',
    subtitle: '1–4 BHK flats, villas & bungalows',
    to: '/services/residential',
    image: '/images/cat-residential.webp',
  },
  {
    name: 'Offices and IT Parks',
    subtitle: 'Corporate floors, cabins & co-working hubs',
    to: '/services/commercial/office-cleaning',
    image: '/images/cat-commercial.webp',
  },
  {
    name: 'Hospitals and Clinics',
    subtitle: 'Receptions, waiting lounges & corridors',
    to: '/services/healthcare',
    image: '/images/cat-healthcare.webp',
  },
  {
    name: 'Factories and Warehouses',
    subtitle: 'Industrial bays, aisles & godowns',
    to: '/services/industrial',
    image: '/images/cat-industrial.webp',
  },
  {
    name: 'Restaurants and Cafes',
    subtitle: 'Dining halls, coffee bars & cloud kitchens',
    to: '/services/commercial/restaurants',
    image: '/images/ind-restaurant.webp',
  },
  {
    name: 'Schools and Colleges',
    subtitle: 'Classrooms, lecture halls & campuses',
    to: '/services/commercial/schools',
    image: '/images/cat-commercial.webp',
  },
  {
    name: 'Hostels and Coaching Centres',
    subtitle: 'Student dorms, study rooms & common halls',
    to: '/services/commercial/hostels',
    image: '/images/about-team.webp',
  },
];

export default function IndustriesSection() {
  return (
    <section className="bg-[#F7FAFC] py-16 sm:py-20 lg:py-24">
      <div className="container-custom">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="inline-block rounded-lg bg-[#EAF7E3] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2A6F11]">
              Sectors Covered
            </span>
            <h2 className="section-heading mt-3 text-[#073B78]">Industries We Serve</h2>
            <p className="mt-2.5 text-base text-[#64748B]">
              Select your property type to view dedicated checklists and request a tailored
              cleaning plan.
            </p>
          </div>
          <Link
            to="/services"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#005DB5] hover:text-[#073B78]"
          >
            <span>Browse all 24 services</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Reveal>

        <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES.map((item, idx) => (
            <StaggerItem
              key={item.name}
              className={idx === 0 ? 'sm:col-span-2 lg:col-span-2' : ''}
            >
              <Link
                to={item.to}
                data-cursor="View"
                className="group relative flex h-56 overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#082544] shadow-xs sm:h-64"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  width="1200"
                  height="669"
                  loading="lazy"
                  className="h-full w-full object-cover opacity-85 transition-transform duration-500 ease-out group-hover:scale-105 group-hover:opacity-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#082544]/90 via-[#082544]/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-white">{item.name}</h3>
                    <p className="mt-0.5 text-xs text-white/80">{item.subtitle}</p>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-xs transition-colors group-hover:bg-[#48A923]">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
