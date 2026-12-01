import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMediaQuery, useReducedMotionPref } from '../../hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll() {
  const prefersReduced = useReducedMotionPref();
  const isDesktopPointer = useMediaQuery('(min-width: 1024px) and (pointer: fine)');

  useEffect(() => {
    // Only run Lenis smooth wheel on desktop fine-pointer devices;
    // mobile/touch uses native OS hardware-accelerated scrolling for maximum responsiveness.
    if (prefersReduced || !isDesktopPointer) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    window.__dccLenis = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };

    lenis.on('scroll', handleScroll);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      if (window.__dccLenis === lenis) {
        delete window.__dccLenis;
      }
    };
  }, [prefersReduced, isDesktopPointer]);

  return null;
}
