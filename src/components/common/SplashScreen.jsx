import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import logoImg from '../../assets/logo.png';
import { BUSINESS_CONFIG } from '../../config/business';
import { useReducedMotionPref } from '../../hooks/useMediaQuery';

const SESSION_KEY = 'dcc_splash_seen';

export default function SplashScreen() {
  const prefersReduced = useReducedMotionPref();
  const [show, setShow] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });

  useEffect(() => {
    if (!show) return undefined;

    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage failure
    }

    const duration = prefersReduced ? 150 : 1450;
    const timer = setTimeout(() => {
      setShow(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [show, prefersReduced]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0, transition: { duration: 0.15 } }
              : {
                  opacity: 0,
                  y: -24,
                  scale: 1.02,
                  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                }
          }
          className="fixed inset-0 z-[9998] flex flex-col items-center justify-center overflow-hidden bg-white px-6"
          aria-label="Loading DeepCleaningCare"
          role="status"
        >
          {/* Ambient soft radial glow */}
          {!prefersReduced && (
            <>
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: [0.35, 0.65, 0.4], scale: [0.9, 1.15, 1.05] }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
                className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#EDF6FF] blur-3xl"
              />
              <motion.div
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: [0.2, 0.45, 0.25], scale: [0.85, 1.1, 1] }}
                transition={{ duration: 1.4, delay: 0.1, ease: 'easeInOut' }}
                className="pointer-events-none absolute translate-x-12 translate-y-6 h-56 w-56 rounded-full bg-[#EAF7E3] blur-3xl"
              />
            </>
          )}

          <div className="relative z-10 flex flex-col items-center text-center">
            {/* Emblem stage: droplet + leaf + sparkle + water ripple */}
            <div className="relative mb-5 flex h-16 w-24 items-center justify-center">
              {!prefersReduced && (
                <motion.span
                  aria-hidden="true"
                  initial={{ scale: 0.5, opacity: 0.65 }}
                  animate={{ scale: 1.7, opacity: 0 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  className="absolute h-12 w-12 rounded-full border-2 border-[#005DB5]/35"
                />
              )}

              <div className="flex items-center justify-center gap-3">
                {/* Blue Water Droplet */}
                <motion.svg
                  width="34"
                  height="34"
                  viewBox="0 0 32 32"
                  fill="none"
                  initial={prefersReduced ? false : { y: -24, opacity: 0, scale: 0.6 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 280,
                    damping: 18,
                    delay: 0.05,
                  }}
                  aria-hidden="true"
                >
                  <path
                    d="M16 3C16 3 7 13.5 7 20a9 9 0 0 0 18 0C25 13.5 16 3 16 3Z"
                    fill="#005DB5"
                  />
                  <path
                    d="M12.5 20.5a3.5 3.5 0 0 0 3.5 3.5"
                    stroke="#EDF6FF"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </motion.svg>

                {/* Green Leaf */}
                <motion.svg
                  width="34"
                  height="34"
                  viewBox="0 0 32 32"
                  fill="none"
                  initial={
                    prefersReduced ? false : { scale: 0.4, rotate: -28, opacity: 0 }
                  }
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 18,
                    delay: 0.16,
                  }}
                  aria-hidden="true"
                >
                  <path
                    d="M6 25C6 13.5 14 7 26 7C26 19 18.5 26.5 6 25Z"
                    fill="#48A923"
                  />
                  <path
                    d="M7 24C12 19 17 15 23 11"
                    stroke="#EAF7E3"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </motion.svg>
              </div>

              {/* Twinkle Sparkle */}
              {!prefersReduced && (
                <motion.svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="absolute -right-1 -top-1"
                  initial={{ scale: 0, rotate: -45, opacity: 0 }}
                  animate={{ scale: [0, 1.25, 1], rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.45, delay: 0.35 }}
                  aria-hidden="true"
                >
                  <path
                    d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z"
                    fill="#48A923"
                  />
                </motion.svg>
              )}
            </div>

            {/* Logo wipe reveal */}
            <motion.div
              initial={
                prefersReduced
                  ? false
                  : { clipPath: 'inset(0 100% 0 0)', opacity: 0.4, scale: 0.96 }
              }
              animate={{ clipPath: 'inset(0 0% 0 0)', opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={logoImg}
                alt={BUSINESS_CONFIG.brandName}
                className="h-16 w-auto object-contain sm:h-20"
              />
            </motion.div>

            {/* Tagline glide up */}
            <motion.p
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="mt-3.5 text-sm font-semibold tracking-wide text-[#073B78] sm:text-base"
            >
              {BUSINESS_CONFIG.tagline}
            </motion.p>

            {/* Sleek gradient progress bar */}
            <div className="mt-6 h-1.5 w-48 overflow-hidden rounded-full bg-[#EDF6FF] p-0.5 shadow-inner">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#073B78] via-[#005DB5] to-[#48A923]"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{
                  duration: prefersReduced ? 0.1 : 1.15,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
