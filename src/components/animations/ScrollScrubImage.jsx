import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotionPref } from '../../hooks/useMediaQuery';

/**
 * Scroll-linked image reveal & un-reveal container.
 * Continuously scrubs scale, vertical parallax, and opacity as the user scrolls past.
 */
export default function ScrollScrubImage({
  children,
  className = '',
}) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotionPref();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.95', 'end 0.15'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.35, 0.75, 1], [0.94, 1.0, 1.0, 0.96]);
  const opacity = useTransform(scrollYProgress, [0, 0.18, 0.85, 1], [0.55, 1, 1, 0.68]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [18, 0, -14]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={className}>
      <motion.div style={{ scale, opacity, y }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
