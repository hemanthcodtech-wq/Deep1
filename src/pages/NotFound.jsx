import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Compass, Sparkles } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import { useReducedMotionPref } from '../hooks/useMediaQuery';

export default function NotFound() {
  const prefersReduced = useReducedMotionPref();

  return (
    <>
      <SeoHead
        title="Page Not Found"
        description="Looks like this page has been cleaned away! Return to DeepCleaningCare home or explore our deep cleaning services."
        path="/404"
      />

      <section className="flex min-h-[72vh] items-center bg-gradient-to-b from-[#EDF6FF]/60 to-white py-16">
        <div className="container-custom">
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-2xl text-center"
          >
            {/* Cleaning-themed SVG Illustration */}
            <div className="mx-auto mb-6 flex h-40 w-40 items-center justify-center rounded-3xl bg-white shadow-[0_18px_40px_rgba(7,59,120,0.08)] ring-1 ring-[#E2E8F0]">
              <svg
                viewBox="0 0 120 120"
                className="h-28 w-28"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="60" cy="60" r="46" fill="#EDF6FF" />
                {/* Broom handle */}
                <path
                  d="M78 24L52 68"
                  stroke="#073B78"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Broom head */}
                <path
                  d="M42 63L60 73L52 92C44 90 35 84 30 78L42 63Z"
                  fill="#005DB5"
                />
                <path
                  d="M34 81L40 72M42 86L47 76M49 89L54 78"
                  stroke="#EDF6FF"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                {/* Green leaf & sparkle */}
                <path
                  d="M72 88C72 78 80 71 91 71C91 82 83 89 72 88Z"
                  fill="#48A923"
                />
                <path
                  d="M34 32L36.5 38.5L43 41L36.5 43.5L34 50L31.5 43.5L25 41L31.5 38.5L34 32Z"
                  fill="#48A923"
                />
                <path
                  d="M86 38L87.8 42.2L92 44L87.8 45.8L86 50L84.2 45.8L80 44L84.2 42.2L86 38Z"
                  fill="#005DB5"
                />
              </svg>
            </div>

            <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#EAF7E3] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#2A6F11]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              404 Error
            </span>

            <h1 className="mt-4 font-heading text-3xl font-extrabold text-[#073B78] sm:text-4xl">
              Looks Like This Page Has Been Cleaned Away!
            </h1>
            <p className="mt-3 text-base text-[#64748B] sm:text-lg">
              The page you are looking for could not be found.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                to="/"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#073B78] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#005DB5] sm:w-auto"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Link>

              <Link
                to="/services"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-6 py-3 text-sm font-semibold text-[#073B78] transition-colors hover:border-[#005DB5] hover:bg-[#EDF6FF] sm:w-auto"
              >
                <Compass className="h-4 w-4 text-[#48A923]" aria-hidden="true" />
                <span>Explore Services</span>
              </Link>
            </div>

            <div className="mt-5">
              <Link
                to="/contact-us"
                className="text-sm font-semibold text-[#005DB5] hover:underline"
              >
                Need help? Contact Us →
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
