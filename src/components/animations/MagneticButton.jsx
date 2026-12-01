import { useRef, useState } from 'react';
import { useMediaQuery, useReducedMotionPref } from '../../hooks/useMediaQuery';

export default function MagneticButton({ children, className = '', strength = 0.25 }) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const isDesktopPointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const prefersReduced = useReducedMotionPref();

  const handleMouseMove = (e) => {
    if (!isDesktopPointer || prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * strength, y: relY * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0 ? 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)' : 'transform 0.1s linear',
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}
