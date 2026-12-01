import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useMediaQuery, useReducedMotionPref } from '../../hooks/useMediaQuery';

/**
 * Scroll-linked image reveal & un-reveal container (desktop only for zero mobile scroll overhead).
 */
export default function ScrollScrubImage({ children, className = '' }) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotionPref();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.95', 'end 0.15'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [0.95, 1.0, 1.0, 0.96]);
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.85, 1], [0.65, 1, 1, 0.72]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [16, 0, -12]);

  if (prefersReduced || !isDesktop) {
    return (
      <div ref={containerRef} className={className}>
        {children}
      </div>
    );
  }

  return (
    <div ref={containerRef} className={className}>
      <motion.div style={{ scale, opacity, y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
