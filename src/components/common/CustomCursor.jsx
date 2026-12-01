import { useEffect, useRef, useState } from 'react';
import { useMediaQuery, useReducedMotionPref } from '../../hooks/useMediaQuery';

export default function CustomCursor() {
  const isFinePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const prefersReduced = useReducedMotionPref();

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const [cursorState, setCursorState] = useState({
    visible: false,
    interactive: false,
    hiddenForInput: false,
    label: '',
  });

  const enabled = isFinePointer && isDesktop && !prefersReduced;

  useEffect(() => {
    if (!enabled) return undefined;

    let rafId;
    const lerp = (start, end, amt) => start + (end - start) * amt;

    const render = () => {
      ringPos.current.x = lerp(ringPos.current.x, pos.current.x, 0.18);
      ringPos.current.y = lerp(ringPos.current.y, pos.current.y, 0.18);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      rafId = requestAnimationFrame(render);
    };

    const onMove = (e) => {
      pos.current.x = e.clientX;
      pos.current.y = e.clientY;

      const target = e.target;
      if (!(target instanceof Element)) return;

      const isInput = Boolean(target.closest('input, textarea, select, [contenteditable="true"]'));
      const labelEl = target.closest('[data-cursor]');
      const label = labelEl ? labelEl.getAttribute('data-cursor') || '' : '';
      const interactive = Boolean(
        label || target.closest('a, button, [role="button"], summary, label')
      );

      setCursorState((prev) => {
        if (
          prev.visible === true &&
          prev.interactive === interactive &&
          prev.hiddenForInput === isInput &&
          prev.label === label
        ) {
          return prev;
        }
        return {
          visible: true,
          interactive,
          hiddenForInput: isInput,
          label,
        };
      });
    };

    const onLeave = () => {
      setCursorState((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled]);

  if (!enabled || !cursorState.visible || cursorState.hiddenForInput) {
    return null;
  }

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] -ml-1 -mt-1 h-2 w-2 rounded-full bg-[#005DB5] transition-opacity duration-150"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center rounded-full border transition-[width,height,margin,background-color,border-color] duration-200 ${
          cursorState.label
            ? '-ml-8 -mt-8 h-16 w-16 border-[#005DB5] bg-[#073B78]/90 text-[11px] font-semibold text-white shadow-md'
            : cursorState.interactive
              ? '-ml-5 -mt-5 h-10 w-10 border-[#005DB5]/60 bg-[#EDF6FF]/40'
              : '-ml-4 -mt-4 h-8 w-8 border-[#073B78]/30 bg-transparent'
        }`}
      >
        {cursorState.label ? <span>{cursorState.label}</span> : null}
      </div>
    </>
  );
}
