import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CheckSquare, ClipboardList, MessageSquareText, Sparkles } from 'lucide-react';
import Reveal from '../animations/Reveal';
import { useReducedMotionPref } from '../../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Understand Your Needs',
    description: 'Discuss your space and cleaning requirements.',
    icon: MessageSquareText,
  },
  {
    number: '02',
    title: 'Plan and Prepare',
    description: 'Prepare the appropriate cleaning plan, team and equipment.',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'Deep Cleaning Execution',
    description: 'Perform systematic area-wise cleaning.',
    icon: Sparkles,
  },
  {
    number: '04',
    title: 'Final Check and Feedback',
    description: 'Review the completed work and collect customer feedback.',
    icon: CheckSquare,
  },
];

export default function WorkProcessSection({ bgClass = 'bg-white' }) {
  const sectionRef = useRef(null);
  const desktopLineRef = useRef(null);
  const mobileLineRef = useRef(null);
  const prefersReduced = useReducedMotionPref();

  useEffect(() => {
    if (prefersReduced || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (desktopLineRef.current) {
        gsap.fromTo(
          desktopLineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              end: 'center 55%',
              scrub: 0.6,
            },
          }
        );
      }

      if (mobileLineRef.current) {
        gsap.fromTo(
          mobileLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <section ref={sectionRef} className={`${bgClass} py-16 sm:py-20 lg:py-24`} id="our-process">
      <div className="container-custom">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-lg bg-[#EDF6FF] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#005DB5]">
            How We Work
          </span>
          <h2 className="section-heading mt-3 text-[#073B78]">Our Work Process</h2>
          <p className="mt-3 text-base text-[#64748B] sm:text-lg">
            A clear, four-step workflow designed to keep every project organised and punctual.
          </p>
        </Reveal>

        {/* Desktop Horizontal Timeline */}
        <div className="relative mt-14 hidden lg:block">
          <div
            aria-hidden="true"
            className="absolute left-[12%] right-[12%] top-10 h-1 rounded-full bg-[#E2E8F0]"
          >
            <div
              ref={desktopLineRef}
              className="h-full origin-left rounded-full bg-gradient-to-r from-[#073B78] via-[#005DB5] to-[#48A923]"
            />
          </div>

          <div className="grid grid-cols-4 gap-6">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 0.1}>
                  <div className="relative flex flex-col items-center text-center">
                    <div className="relative z-10 flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white bg-[#EDF6FF] text-[#073B78] shadow-md transition-transform duration-300 hover:scale-105">
                      <Icon className="h-8 w-8" aria-hidden="true" />
                      <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#48A923] text-xs font-bold text-white shadow-xs">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="mt-5 font-heading text-lg font-bold text-[#142438]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#64748B]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Mobile / Tablet Vertical Timeline */}
        <div className="relative mt-10 pl-8 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3.5 top-4 w-0.5 bg-[#E2E8F0]"
          >
            <div
              ref={mobileLineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-[#073B78] via-[#005DB5] to-[#48A923]"
            />
          </div>

          <div className="space-y-6">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Reveal key={step.number} delay={index * 0.08} variant="left">
                  <div className="relative rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-xs">
                    <span className="absolute -left-[34px] top-6 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#073B78] text-[11px] font-bold text-white shadow-sm">
                      {step.number}
                    </span>
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF6FF] text-[#005DB5]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#48A923]">
                          Step {step.number}
                        </span>
                        <h3 className="mt-0.5 font-heading text-base font-bold text-[#142438]">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#64748B]">{step.description}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
