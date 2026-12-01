import { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt = 'Before deep cleaning',
  afterAlt = 'After deep cleaning',
  caption = 'Illustrative Before & After Preview',
}) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(2, Math.min(98, Math.round(pct * 10) / 10)));
  }, []);

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(2, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(98, p + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setPosition(5);
    } else if (e.key === 'End') {
      e.preventDefault();
      setPosition(95);
    }
  };

  return (
    <div className="space-y-2.5">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7FAFC] shadow-[0_18px_40px_rgba(7,59,120,0.1)] touch-pan-y cursor-ew-resize"
      >
        {/* After image (base layer) */}
        <img
          src={afterImage}
          alt={afterAlt}
          width="1100"
          height="613"
          loading="lazy"
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Before image (clipped left side) */}
        <div
          className="pointer-events-none absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={beforeImage}
            alt={beforeAlt}
            width="1100"
            height="613"
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute left-3 top-3 z-10 rounded-lg bg-[#082544]/85 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white backdrop-blur-xs">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 z-10 rounded-lg bg-[#48A923]/95 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white shadow-xs">
          After
        </span>

        {/* Divider line & accessible handle */}
        <div
          className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.4)]"
          style={{ left: `${position}%` }}
        >
          <button
            type="button"
            role="slider"
            tabIndex={0}
            aria-label="Compare before and after cleaning result"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            onKeyDown={handleKeyDown}
            className="pointer-events-auto absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#073B78] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#48A923]"
          >
            <MoveHorizontal className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
        <span>Drag slider or use Left/Right arrow keys to compare</span>
        <span className="font-medium text-[#073B78]">{caption}</span>
      </div>
    </div>
  );
}
