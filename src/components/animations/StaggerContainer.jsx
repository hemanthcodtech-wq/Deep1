import { motion } from 'framer-motion';
import { useMediaQuery, useReducedMotionPref } from '../../hooks/useMediaQuery';

export function StaggerContainer({
  children,
  className = '',
  staggerDelay = 0.075,
  delayChildren = 0.04,
  once,
  amount,
}) {
  const prefersReduced = useReducedMotionPref();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const effectiveOnce = once !== undefined ? once : !isDesktop;
  const effectiveAmount = amount !== undefined ? amount : isDesktop ? 0.08 : 'some';

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: effectiveOnce, amount: effectiveAmount }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: isDesktop ? staggerDelay : 0.04,
            delayChildren: isDesktop ? delayChildren : 0,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  const prefersReduced = useReducedMotionPref();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: isDesktop ? 22 : 12 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: isDesktop ? 0.46 : 0.26, ease: [0.22, 1, 0.36, 1] },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
