import { motion, useScroll, useSpring } from 'framer-motion';
import { useMediaQuery, useReducedMotionPref } from '../../hooks/useMediaQuery';

export default function ScrollProgressBar() {
  const prefersReduced = useReducedMotionPref();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  if (prefersReduced || !isDesktop) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#073B78] via-[#005DB5] to-[#48A923]"
    />
  );
}
