import { motion } from 'framer-motion';
import { useReducedMotionPref } from '../../hooks/useMediaQuery';

export default function PageTransition({ children }) {
  const prefersReduced = useReducedMotionPref();

  if (prefersReduced) {
    return <div>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.992 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -12, scale: 0.996 }}
      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
      className="will-change-transform"
    >
      {children}
    </motion.div>
  );
}
