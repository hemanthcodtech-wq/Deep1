import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Phone, Sparkles } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import MagneticButton from '../animations/MagneticButton';
import { useMediaQuery, useReducedMotionPref } from '../../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const imageWrapRef = useRef(null);
  const prefersReduced = useReducedMotionPref();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useEffect(() => {
    if (prefersReduced || !isDesktop || !sectionRef.current || !imageWrapRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.to(imageWrapRef.current, {
        y: -28,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReduced, isDesktop]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-[#EDF6FF]/75 via-white to-white pt-6 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Subtle decorative orbs */}
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { y: [0, 14, 0], scale: [1, 1.04, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#48A923]/8 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={prefersReduced ? undefined : { y: [0, -14, 0], scale: [1, 1.05, 1] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-0 top-1/3 h-72 w-72 rounded-full bg-[#005DB5]/7 blur-3xl"
      />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-12">
          {/* Content Column (Bottom on mobile, Left on desktop) */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-4 inline-flex items-center gap-2 rounded-xl border border-[#48A923]/25 bg-[#EAF7E3] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#2A6F11] sm:mb-5 sm:text-sm"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#48A923] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#48A923]" />
              </span>
              <span>Professional Deep Cleaning Services</span>
            </motion.div>

            <motion.h1
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="hero-heading text-[#073B78]"
            >
              A deeper clean.
              <span className="mt-1 block text-[#142438]">
                A <span className="text-[#48A923]">healthier</span> space.
              </span>
            </motion.h1>

            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[#64748B] sm:text-lg"
            >
              Professional deep cleaning solutions for homes, businesses, industries and
              healthcare facilities. Experience a cleaner, fresher and more comfortable
              environment with our systematic cleaning approach.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
            >
              <MagneticButton>
                <Link
                  to="/enquiry"
                  className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-[#073B78] px-7 py-3.5 text-base font-semibold text-white shadow-[0_10px_24px_rgba(7,59,120,0.22)] transition-all duration-200 hover:bg-[#005DB5] sm:w-auto"
                >
                  <span>Enquire Now</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </MagneticButton>

              <a
                href={BUSINESS_CONFIG.contact.phoneHref}
                className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl border border-[#073B78]/20 bg-white px-7 py-3.5 text-base font-semibold text-[#073B78] shadow-xs transition-colors duration-200 hover:border-[#005DB5] hover:bg-[#EDF6FF] sm:w-auto"
              >
                <Phone className="h-4 w-4 text-[#48A923]" aria-hidden="true" />
                <span>Call Us</span>
              </a>
            </motion.div>

            {/* Quick Sector Highlights */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.38 }}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#E2E8F0] pt-6 text-xs font-medium text-[#64748B] sm:text-sm"
            >
              {['Residential Homes', 'Commercial Spaces', 'Industrial Units', 'Healthcare Facilities'].map(
                (label) => (
                  <span key={label} className="inline-flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-[#48A923]" aria-hidden="true" />
                    <span>{label}</span>
                  </span>
                )
              )}
            </motion.div>
          </div>

          {/* Visual Column (Top on mobile, Right on desktop) */}
          <div className="relative order-1 lg:order-2 lg:col-span-6">
            <motion.div
              ref={imageWrapRef}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, clipPath: 'inset(0 0 14% 0 round 20px)', scale: 0.98 }
              }
              animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0 round 20px)', scale: 1 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#EDF6FF] shadow-[0_24px_60px_rgba(7,59,120,0.12)]"
            >
              <img
                src="/images/hero-cleaning.webp"
                alt="DeepCleaningCare specialist in navy-blue uniform with green accents holding steam cleaner and microfiber cloths in a bright clean living room"
                width="1200"
                height="896"
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover object-center"
              />

              {/* Subtle floating highlight card */}
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 14 }}
                animate={
                  prefersReduced
                    ? { opacity: 1, y: 0 }
                    : { opacity: 1, y: [0, -5, 0] }
                }
                transition={
                  prefersReduced
                    ? { duration: 0.2 }
                    : {
                        opacity: { duration: 0.5, delay: 0.45 },
                        y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.9 },
                      }
                }
                className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/80 bg-white/95 p-2.5 shadow-lg backdrop-blur-sm sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-xs sm:p-3.5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#EAF7E3] text-[#48A923]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#073B78]">
                      Systematic 4-Step Cleaning
                    </p>
                    <p className="text-[11px] text-[#64748B]">
                      Tailored tools &amp; area-wise checklists for every surface
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Organic curved green & white bottom separator */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 72"
          fill="none"
          preserveAspectRatio="none"
          className="h-8 w-full sm:h-12 lg:h-14"
        >
          <path
            d="M0 32C320 76 720 -4 1440 44V72H0V32Z"
            fill="#EAF7E3"
            opacity="0.85"
          />
          <path
            d="M0 48C380 80 860 12 1440 52V72H0V48Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
