import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useReducedMotionPref } from '../../hooks/useMediaQuery';

export default function RouteProgressBar() {
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotionPref();

  if (prefersReduced) return null;

  return (
    <motion.div
      key={pathname}
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 1 }}
      animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
      transition={{
        duration: 0.48,
        times: [0, 0.72, 1],
        ease: [0.22, 1, 0.36, 1],
      }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-[95] h-[3px] origin-left bg-gradient-to-r from-[#073B78] via-[#005DB5] to-[#48A923] shadow-[0_0_8px_rgba(0,93,181,0.45)]"
    />
  );
}
