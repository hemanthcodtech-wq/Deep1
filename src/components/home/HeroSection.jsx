import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, Phone } from 'lucide-react';
import { BUSINESS_CONFIG } from '../../config/business';
import MagneticButton from '../animations/MagneticButton';
import { useMediaQuery, useReducedMotionPref } from '../../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const bgImgRef = useRef(null);
  const prefersReduced = useReducedMotionPref();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  useEffect(() => {
    if (prefersReduced || !isDesktop || !sectionRef.current || !bgImgRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.to(bgImgRef.current, {
        y: 18,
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
      className="relative flex min-h-[470px] items-center overflow-hidden bg-[#F3F6F9] pt-14 pb-20 sm:min-h-[560px] sm:pt-20 sm:pb-24 lg:min-h-[calc(100vh-121px)] lg:pt-20 lg:pb-28"
    >
      {/* Full-bleed seamless studio hero visual (mobile + desktop variants) */}
      <div
        ref={bgImgRef}
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <picture>
          <source media="(min-width: 768px)" srcSet="/images/hero-banner.webp" />
          <img
            src="/images/hero-banner-mobile.webp"
            alt="DeepCleaningCare specialist wearing navy-blue uniform with green accents holding steam cleaner and microfiber cloths"
            width="1440"
            height="820"
            fetchPriority="high"
            className="h-full w-full translate-x-4 object-cover object-right-top sm:translate-x-3 lg:translate-x-4 lg:object-right"
          />
        </picture>

        {/* Protective soft light veil on left so text always maintains crisp contrast */}
        <div className="absolute inset-y-0 left-0 w-[64%] bg-gradient-to-r from-[#F3F6F9] via-[#F3F6F9]/90 to-transparent sm:w-[56%] lg:w-[52%]" />
      </div>

      {/* Foreground Content (positioned slightly lower for balanced framing) */}
      <div className="container-custom relative z-10 mt-6 sm:mt-8 lg:mt-10">
        <div className="max-w-[60%] sm:max-w-[55%] lg:max-w-2xl">
          <motion.span
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-2.5 inline-flex items-center gap-1.5 rounded-lg bg-white/90 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#005DB5] shadow-2xs ring-1 ring-[#073B78]/10 sm:mb-4 sm:px-3 sm:py-1.5 sm:text-xs"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#48A923]" aria-hidden="true" />
            <span>DeepCleaningCare</span>
          </motion.span>

          <motion.h1
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-[1.7rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#073B78] sm:text-5xl lg:text-[4.35rem] lg:leading-[1.03]"
          >
            <span className="block">A deeper clean.</span>
            <span className="block text-[#082544]">
              A <span className="text-[#48A923]">healthier</span>
            </span>
            <span className="block">space.</span>
          </motion.h1>

          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-3 max-w-lg text-[12.5px] font-semibold leading-relaxed text-[#334155] sm:mt-5 sm:text-base lg:text-[1.125rem]"
          >
            Systematic deep cleaning solutions for{' '}
            <strong className="font-extrabold text-[#073B78]">
              homes, businesses, industries and healthcare spaces
            </strong>
            .
          </motion.p>

          {/* CTA Buttons matching reference banner style */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:items-center sm:gap-3.5"
          >
            <MagneticButton className="w-full max-w-[185px] sm:w-auto sm:max-w-none">
              <Link
                to="/enquiry"
                className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#073B78] to-[#005DB5] px-5 py-2.5 text-xs font-bold text-white shadow-[0_8px_20px_rgba(7,59,120,0.22)] transition-all duration-200 hover:brightness-110 sm:min-h-[52px] sm:px-7 sm:py-3.5 sm:text-base"
              >
                <span>Enquire Now</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1 sm:h-4 sm:w-4"
                  aria-hidden="true"
                />
              </Link>
            </MagneticButton>

            <a
              href={BUSINESS_CONFIG.contact.phoneHref}
              className="inline-flex min-h-[44px] w-full max-w-[185px] items-center justify-center gap-2 rounded-2xl border-2 border-[#48A923] bg-white px-5 py-2.5 text-xs font-bold text-[#073B78] shadow-xs transition-colors duration-200 hover:bg-[#EAF7E3] sm:min-h-[52px] sm:w-auto sm:max-w-none sm:px-7 sm:py-3.5 sm:text-base"
            >
              <Phone className="h-3.5 w-3.5 text-[#48A923] sm:h-4 sm:w-4" aria-hidden="true" />
              <span>Call Us</span>
            </a>
          </motion.div>

          {/* Subtle sector trust strip (visible on tablet/desktop) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="mt-8 hidden flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E2E8F0]/90 pt-5 text-xs font-semibold text-[#475569] sm:flex lg:text-sm"
          >
            {['Residential', 'Commercial', 'Industrial', 'Healthcare'].map((label) => (
              <span key={label} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#48A923]" aria-hidden="true" />
                <span>{label}</span>
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Signature curved green wave transitioning cleanly into white */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 overflow-hidden leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 90"
          fill="none"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-14 lg:h-16"
        >
          <path
            d="M0 18C260 68 620 82 1040 52C1230 38 1360 32 1440 36V90H0V18Z"
            fill="#8ED06B"
            opacity="0.7"
          />
          <path
            d="M0 32C300 76 700 84 1140 52C1290 41 1380 40 1440 46V90H0V32Z"
            fill="#48A923"
            opacity="0.22"
          />
          <path
            d="M0 54C340 84 820 82 1440 56V90H0V54Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  );
}
