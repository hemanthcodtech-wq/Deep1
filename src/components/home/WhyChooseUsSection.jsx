import {
  ClipboardCheck,
  Cog,
  Eye,
  HeartHandshake,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import Reveal from '../animations/Reveal';
import { StaggerContainer, StaggerItem } from '../animations/StaggerContainer';

const FEATURES = [
  {
    icon: Users,
    title: BUSINESS_CONFIG.showVerifiedStaffBadge
      ? 'Trained and Verified Team'
      : 'Trained Cleaning Team',
    description:
      'Dedicated staff trained in surface-safe methods, respectful conduct, and area-by-area execution.',
  },
  {
    icon: ShieldCheck,
    title: 'Safe and Effective Cleaning',
    description:
      'Carefully selected cleaning solutions matched to tiles, stone, glass, upholstery, and steel.',
  },
  {
    icon: ClipboardCheck,
    title: 'Systematic Cleaning Process',
    description:
      'Structured top-to-bottom checklists so fans, corners, tracks, and floors receive consistent care.',
  },
  {
    icon: Sparkles,
    title: 'Reliable and Professional Service',
    description:
      'Punctual arrival, neat uniforms, and clear communication from initial enquiry to final handover.',
  },
  {
    icon: Cog,
    title: 'Appropriate Cleaning Equipment',
    description:
      'HEPA vacuum cleaners, walk-behind scrubbers, steam tools, and colour-coded microfiber cloths.',
  },
  {
    icon: Eye,
    title: 'Attention to Detail',
    description:
      'We reach behind appliances, window channels, grout lines, and high-touch fixtures often skipped.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-Focused Approach',
    description:
      'Flexible scheduling around family routines, office hours, or clinic and warehouse operations.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Customised Cleaning Solutions',
    description:
      'Tailored cleaning scopes for 1 BHK homes, multi-floor IT offices, kitchens, or industrial bays.',
  },
];

export default function WhyChooseUsSection({
  title = 'Why Choose DeepCleaningCare?',
  subtitle = 'Practical expertise, reliable scheduling, and clear standards across every space we clean.',
  bgClass = 'bg-white',
}) {
  return (
    <section className={`${bgClass} py-16 sm:py-20 lg:py-24`}>
      <div className="container-custom">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-lg bg-[#EDF6FF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#005DB5]">
            Our Standards
          </span>
          <h2 className="section-heading mt-3 text-[#073B78]">{title}</h2>
          <p className="mt-3 text-base text-[#64748B] sm:text-lg">{subtitle}</p>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <StaggerItem key={feat.title}>
                <div className="premium-card group h-full rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs hover:border-[#48A923]/50">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EDF6FF] text-[#005DB5] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#073B78] group-hover:text-white">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-[#142438]">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                    {feat.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
}
