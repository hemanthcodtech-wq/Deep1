import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Target,
} from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import Breadcrumbs from '../components/common/Breadcrumbs';
import Reveal from '../components/animations/Reveal';
import WorkProcessSection from '../components/home/WorkProcessSection';
import WhyChooseUsSection from '../components/home/WhyChooseUsSection';
import { getBreadcrumbJsonLd } from '../utils/seo';

const CORE_VALUES = [
  {
    icon: Award,
    title: 'Quality',
    description: 'Consistent, thorough attention across every surface, corner, and room.',
  },
  {
    icon: CheckCircle2,
    title: 'Reliability',
    description: 'Punctual teams, clear scope planning, and dependable completion timelines.',
  },
  {
    icon: ShieldCheck,
    title: 'Integrity',
    description: 'Honest recommendations and transparent communication with zero exaggerated claims.',
  },
  {
    icon: Compass,
    title: 'Professionalism',
    description: 'Trained, uniformed staff following structured, respectful site conduct.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Satisfaction',
    description: 'Joint final walkthroughs to verify expectations and gather genuine feedback.',
  },
  {
    icon: Leaf,
    title: 'Responsible Cleaning Practices',
    description: 'Surface-appropriate solutions and colour-coded microfiber methods.',
  },
];

export default function About() {
  const breadcrumbs = [{ label: 'About Us', to: '/about-us' }];

  return (
    <>
      <SeoHead
        title="About Us"
        description="Learn about DeepCleaningCare — our story, mission, vision, core values, and systematic deep cleaning approach for homes, businesses, industries, and healthcare spaces."
        path="/about-us"
        image="/images/about-team.webp"
        jsonLd={getBreadcrumbJsonLd([
          { label: 'Home', to: '/' },
          { label: 'About Us', to: '/about-us' },
        ])}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#082544] via-[#073B78] to-[#005DB5] py-14 text-white sm:py-16 lg:py-20">
        <div className="container-custom">
          <Breadcrumbs items={breadcrumbs} light />
          <div className="max-w-3xl">
            <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
              About DeepCleaningCare
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
              A trusted cleaning partner for homes, businesses and critical facilities.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="container-custom">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <Reveal variant="left" className="lg:col-span-6">
              <span className="inline-block rounded-lg bg-[#EAF7E3] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2A6F11]">
                Our Story
              </span>
              <h2 className="section-heading mt-3 text-[#073B78]">
                A Deeper Standard of Everyday Cleanliness
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#64748B] sm:text-lg">
                DeepCleaningCare was founded with a simple vision — to make spaces cleaner,
                healthier and more comfortable for everyone. We combine professional cleaning
                practices, appropriate tools and a systematic approach to deliver cleaning
                solutions across residential, commercial, industrial and healthcare
                environments.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[#64748B]">
                Rather than rushing through surface dusting, our teams follow defined
                room-by-room and zone-by-zone sequences, pairing colour-coded microfiber tools
                with dedicated equipment for tiles, stone, glass, upholstery, and floors.
              </p>
            </Reveal>

            <Reveal variant="clip" className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#E2E8F0] shadow-[0_18px_45px_rgba(7,59,120,0.08)]">
                <img
                  src="/images/about-team.webp"
                  alt="DeepCleaningCare trained cleaning team in uniform"
                  width="1200"
                  height="896"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </Reveal>
          </div>

          {/* Mission & Vision */}
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal variant="up">
              <div className="h-full rounded-2xl border border-[#E2E8F0] bg-[#EDF6FF]/60 p-7 sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#073B78] text-white">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-heading text-2xl font-bold text-[#073B78]">
                  Our Mission
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#142438]">
                  To deliver reliable, professional and effective deep cleaning services that
                  help create cleaner, healthier and more productive spaces.
                </p>
              </div>
            </Reveal>

            <Reveal variant="up" delay={0.1}>
              <div className="h-full rounded-2xl border border-[#48A923]/25 bg-[#EAF7E3]/60 p-7 sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#48A923] text-white">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-heading text-2xl font-bold text-[#073B78]">
                  Our Vision
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#142438]">
                  To become a trusted name in professional cleaning services through quality,
                  consistency, customer satisfaction and continuous improvement.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-[#F7FAFC] py-14 sm:py-16 lg:py-20">
        <div className="container-custom">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-lg bg-[#EDF6FF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#005DB5]">
              What Guides Us
            </span>
            <h2 className="section-heading mt-3 text-[#073B78]">Our Core Values</h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <Reveal key={val.title} delay={idx * 0.05}>
                  <div className="premium-card h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF7E3] text-[#48A923]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#142438]">
                      {val.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {val.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Team Highlight */}
      <section className="bg-white py-14 sm:py-16">
        <div className="container-custom">
          <div className="overflow-hidden rounded-3xl border border-[#E2E8F0] bg-[#F7FAFC] p-6 sm:p-10">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <img
                  src="/images/hero-cleaning.webp"
                  alt="DeepCleaningCare specialist carrying steam cleaner and microfiber cloths"
                  width="1200"
                  height="896"
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover shadow-md"
                />
              </div>
              <div className="lg:col-span-7">
                <span className="inline-block rounded-lg bg-[#EDF6FF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#005DB5]">
                  Our Team
                </span>
                <h2 className="mt-3 font-heading text-2xl font-bold text-[#073B78] sm:text-3xl">
                  Uniformed, Equipment-Ready Cleaning Crew
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#64748B]">
                  Every project is handled by trained technicians who know how to match
                  cleaning pressure, bristles, and solutions to delicate marble, granite,
                  woodwork, glass, and stainless steel—supervised for thoroughness before
                  handover.
                </p>
                <p className="mt-3 text-xs italic text-[#64748B]">
                  Individual leadership and technician profiles can be added here once
                  provided by DeepCleaningCare.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <WorkProcessSection bgClass="bg-[#F7FAFC]" />
      <WhyChooseUsSection bgClass="bg-white" />

      {/* About Page CTA */}
      <section className="bg-white pb-16 pt-4 sm:pb-20">
        <div className="container-custom">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-[#073B78] px-7 py-10 text-white sm:flex-row sm:items-center sm:px-12">
            <div>
              <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">
                Let Us Help You Create a Cleaner Space
              </h2>
              <p className="mt-2 text-sm text-white/80 sm:text-base">
                Speak with our team about residential, commercial, industrial, or healthcare
                cleaning needs.
              </p>
            </div>
            <Link
              to="/contact-us"
              className="group inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-xl bg-[#48A923] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#3d941c]"
            >
              <span>Contact Our Team</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
