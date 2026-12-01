import { motion } from 'framer-motion';
import { useReducedMotionPref } from '../../hooks/useMediaQuery';

const VARIANTS = {
  up: {
    hidden: { opacity: 0, y: 28, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  down: {
    hidden: { opacity: 0, y: -22, scale: 0.98 },
    visible: { opacity: 1, y: 0, scale: 1 },
  },
  left: {
    hidden: { opacity: 0, x: -32 },
    visible: { opacity: 1, x: 0 },
  },
  right: {
    hidden: { opacity: 0, x: 32 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 },
  },
  clip: {
    hidden: { opacity: 0, clipPath: 'inset(0 0 18% 0 round 16px)', scale: 0.97 },
    visible: { opacity: 1, clipPath: 'inset(0 0 0% 0 round 16px)', scale: 1 },
  },
  mask: {
    hidden: { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
    visible: { opacity: 1, clipPath: 'inset(0 0% 0 0)' },
  },
};

export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 0.52,
  once = false,
  amount = 0.12,
  className = '',
  as = 'div',
}) {
  const prefersReduced = useReducedMotionPref();
  const MotionTag = motion[as] || motion.div;
  const chosen = VARIANTS[variant] || VARIANTS.up;

  if (prefersReduced) {
    const Tag = as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <MotionTag
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={chosen}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

export default Reveal;
