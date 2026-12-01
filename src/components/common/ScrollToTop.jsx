import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { useReducedMotionPref } from '../../hooks/useMediaQuery';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const prefersReduced = useReducedMotionPref();

  // Scroll to top or hash target on route change
  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '');
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          if (window.__dccLenis && !prefersReduced) {
            window.__dccLenis.scrollTo(el, { offset: -90 });
          } else {
            el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
          }
        }
      }, 120);
      return () => clearTimeout(timer);
    }

    if (window.__dccLenis) {
      window.__dccLenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    return undefined;
  }, [pathname, hash, prefersReduced]);

  // Track scroll progress for Back-to-Top button
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setProgress(pct);
      setVisible(scrollTop > 360);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScrollTop = () => {
    if (window.__dccLenis && !prefersReduced) {
      window.__dccLenis.scrollTo(0, { duration: 1.0 });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  };

  const radius = 19;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - progress);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Scroll back to top"
      title="Back to top"
      className="fixed bottom-20 left-4 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#073B78] shadow-lg ring-1 ring-[#E2E8F0] transition-transform duration-200 hover:-translate-y-1 hover:text-[#005DB5] focus-visible:outline-2 focus-visible:outline-[#005DB5] md:bottom-6 md:left-6 md:h-12 md:w-12"
    >
      <svg
        className="pointer-events-none absolute inset-0 -rotate-90"
        viewBox="0 0 44 44"
        aria-hidden="true"
      >
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="2.5"
        />
        <circle
          cx="22"
          cy="22"
          r={radius}
          fill="none"
          stroke="#48A923"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
        />
      </svg>
      <ArrowUp className="relative h-4 w-4 md:h-5 md:w-5" />
    </button>
  );
}
