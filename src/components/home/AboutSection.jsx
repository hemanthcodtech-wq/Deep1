import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Reveal from '../animations/Reveal';
import ScrollScrubImage from '../animations/ScrollScrubImage';

const HIGHLIGHTS = [
  'Professional cleaning approach',
  'Attention to detail across corners and fixtures',
  'Customer-focused service and flexible timing',
  'Systematic cleaning procedures tailored by surface',
];

const QUICK_STATS = [
  { value: '4', label: 'Core Sectors' },
  { value: '24', label: 'Service Scopes' },
  { value: '4-Step', label: 'Workflow' },
];

export default function AboutSection() {
  return (
    <section className="bg-[#F7FAFC] py-16 sm:py-20 lg:py-24">
      <div className="container-custom">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Image Column with scroll-linked scrub */}
          <ScrollScrubImage className="lg:col-span-6">
            <Reveal variant="clip">
              <div className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_18px_45px_rgba(7,59,120,0.08)]">
                <img
                  src="/images/about-team.webp"
                  alt="DeepCleaningCare uniformed cleaning team with eco-friendly supplies and vacuum equipment"
                  width="1200"
                  height="896"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-[#E2E8F0] bg-white px-5 py-3.5 text-xs font-medium text-[#64748B]">
                  Trained crew equipped with colour-coded microfiber tools &amp; HEPA vacuum
                  systems
                </div>
              </div>
            </Reveal>
          </ScrollScrubImage>

          {/* Content Column */}
          <Reveal variant="right" className="lg:col-span-6">
            <span className="inline-block rounded-lg bg-[#EAF7E3] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2A6F11]">
              About DeepCleaningCare
            </span>
            <h2 className="section-heading mt-3 text-[#073B78]">
              Creating Cleaner Spaces for Better Living
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
              At DeepCleaningCare, we believe that clean spaces contribute to healthier and
              more comfortable environments. Our approach combines trained cleaning
              professionals, appropriate equipment and systematic cleaning procedures to meet
              the requirements of residential, commercial, industrial and healthcare spaces.
            </p>

            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-white p-3.5 text-sm font-medium text-[#142438] transition-colors hover:border-[#48A923]/50"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#48A923]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Stat Strip */}
            <div className="mt-6 grid grid-cols-3 gap-3">
              {QUICK_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-3 text-center shadow-2xs"
                >
                  <div className="font-heading text-lg font-extrabold text-[#073B78] sm:text-xl">
                    {stat.value}
                  </div>
                  <div className="text-[11px] font-medium text-[#64748B] sm:text-xs">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-7">
              <Link
                to="/about-us"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-[#073B78] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#005DB5] hover:shadow-md"
              >
                <span>Discover Our Story</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
