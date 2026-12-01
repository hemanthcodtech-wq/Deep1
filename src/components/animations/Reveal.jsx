import { motion } from 'framer-motion';
import { useMediaQuery, useReducedMotionPref } from '../../hooks/useMediaQuery';

const DESKTOP_VARIANTS = {
  up: {
    hidden: { opacity: 0, y: 24, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  down: {
    hidden: { opacity: 0, y: -20, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  left: {
    hidden: { opacity: 0, x: -28 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 28 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1 },
  },
  clip: {
    hidden: { opacity: 0, clipPath: 'inset(0 0 16% 0 round 16px)', scale: 0.98 },
    visible: { opacity: 1, clipPath: 'inset(0 0 0% 0 round 16px)', scale: 1 },
  },
  mask: {
    hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
    visible: { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
  },
};

const MOBILE_LIGHT_VARIANT = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0 },
};

export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 0.5,
  once,
  amount,
  className = '',
  as = 'div',
}) {
  const prefersReduced = useReducedMotionPref();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const MotionTag = motion[as] || motion.div;

  if (prefersReduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  // On mobile: fast once-only lightweight transform so touch scrolling stays instant & lag-free.
  // On desktop: richer directional / clip / scale reveals with optional bi-directional un-reveal.
  const chosen = isDesktop
    ? DESKTOP_VARIANTS[variant] || DESKTOP_VARIANTS.up
    : MOBILE_LIGHT_VARIANT;
  const effectiveOnce = once !== undefined ? once : !isDesktop;
  const effectiveAmount = amount !== undefined ? amount : isDesktop ? 0.1 : 'some';
  const effectiveDuration = isDesktop ? duration : Math.min(duration, 0.3);
  const effectiveDelay = isDesktop ? delay : Math.min(delay, 0.08);

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once: effectiveOnce, amount: effectiveAmount }}
      variants={chosen}
      transition={{
        duration: effectiveDuration,
        delay: effectiveDelay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

export default Reveal;
