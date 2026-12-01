import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X } from 'lucide-react';
import BeforeAfterSlider from './BeforeAfterSlider';
import Reveal from '../animations/Reveal';

const COMPARISONS = [
  {
    id: 'sofa',
    label: 'Sofa Cleaning',
    title: 'Fabric Sofa & Upholstery Refresh',
    description:
      'Targeted dry vacuuming, spot treatment, and low-moisture extraction to lift embedded dust and beverage stains.',
    beforeImage: '/images/ba-sofa-before.webp',
    afterImage: '/images/ba-sofa-after.webp',
    caption: 'Illustrative Before & After Preview',
  },
  {
    id: 'kitchen',
    label: 'Kitchen Cleaning',
    title: 'Stovetop, Range Hood & Backsplash Degreasing',
    description:
      'Breaks down sticky cooking oil film across tiles, chimneys, counters, and stainless steel surfaces.',
    beforeImage: '/images/ba-kitchen-before.webp',
    afterImage: '/images/ba-kitchen-after.webp',
    caption: 'Illustrative Before & After Preview',
  },
  {
    id: 'bathroom',
    label: 'Bathroom Cleaning',
    title: 'Glass Enclosure & Tile Scale Removal',
    description:
      'Clears cloudy hard-water spots, soap scum, and darkened grout across glass partitions and ceramic walls.',
    beforeImage: '/images/ba-bathroom-before.webp',
    afterImage: '/images/ba-bathroom-after.webp',
    caption: 'Illustrative Before & After Preview',
  },
  {
    id: 'floor',
    label: 'Floor Cleaning',
    title: 'Marble, Tile & Hardwood Floor Restoration',
    description:
      'Deep scrubbing lifts stubborn scuff marks and dull haze, restoring natural floor brightness.',
    beforeImage: '/images/ba-floor-before.webp',
    afterImage: '/images/ba-floor-after.webp',
    caption: 'Illustrative Before & After Preview',
  },
  {
    id: 'office',
    label: 'Office Cleaning',
    title: 'Workstations, Glass Partitions & Carpets',
    description:
      'Transforms dusty workstations and smudged glass cabins into crisp, welcoming workplaces.',
    beforeImage: '/images/ba-office-before.webp',
    afterImage: '/images/ba-office-after.webp',
    caption: 'Illustrative Before & After Preview',
  },
];

export default function BeforeAfterSection() {
  const [activeId, setActiveId] = useState('sofa');
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const closeBtnRef = useRef(null);

  const activeItem = COMPARISONS.find((c) => c.id === activeId) || COMPARISONS[0];

  useEffect(() => {
    if (!videoModalOpen) return undefined;
    closeBtnRef.current?.focus();

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setVideoModalOpen(false);
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [videoModalOpen]);

  return (
    <section className="bg-[#F7FAFC] py-16 sm:py-20 lg:py-24" id="see-the-difference">
      <div className="container-custom">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-lg bg-[#EAF7E3] px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2A6F11]">
            Visual Comparison
          </span>
          <h2 className="section-heading mt-3 text-[#073B78]">See the Difference</h2>
          <p className="mt-3 text-base text-[#64748B] sm:text-lg">
            Compare spaces before and after systematic deep cleaning across sofas, kitchens,
            bathrooms, floors, and offices.
          </p>
        </Reveal>

        {/* Category Selector Tabs */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Cleaning comparison categories"
        >
          {COMPARISONS.map((item) => {
            const selected = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(item.id)}
                className={`min-h-[44px] rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  selected
                    ? 'bg-[#073B78] text-white shadow-sm'
                    : 'border border-[#E2E8F0] bg-white text-[#142438] hover:border-[#005DB5] hover:text-[#005DB5]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Slider Card */}
        <div className="mx-auto mt-8 max-w-4xl rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_16px_44px_rgba(7,59,120,0.06)] sm:p-6">
          <div className="mb-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-heading text-lg font-bold text-[#142438] sm:text-xl">
                {activeItem.title}
              </h3>
              <p className="mt-1 text-sm text-[#64748B]">{activeItem.description}</p>
            </div>
            <button
              type="button"
              onClick={() => setVideoModalOpen(true)}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-xl border border-[#005DB5]/25 bg-[#EDF6FF] px-4 py-2 text-xs font-semibold text-[#073B78] transition-colors hover:bg-[#073B78] hover:text-white"
            >
              <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              <span>Process Preview</span>
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.id}
              initial={{ opacity: 0.4 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0.4 }}
              transition={{ duration: 0.2 }}
            >
              <BeforeAfterSlider
                beforeImage={activeItem.beforeImage}
                afterImage={activeItem.afterImage}
                beforeAlt={`${activeItem.title} before cleaning`}
                afterAlt={`${activeItem.title} after cleaning`}
                caption={activeItem.caption}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Accessible Cleaning Preview Modal */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#082544]/75 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="process-preview-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setVideoModalOpen(false);
            }}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
                <h3
                  id="process-preview-title"
                  className="font-heading text-lg font-bold text-[#073B78]"
                >
                  {activeItem.label} — Step-by-Step Walkthrough
                </h3>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  aria-label="Close process preview modal"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#142438] hover:bg-[#F7FAFC]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="p-5 sm:p-6">
                <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#EDF6FF]">
                  <img
                    src={activeItem.afterImage}
                    alt={`${activeItem.title} overview`}
                    className="aspect-video w-full object-cover"
                  />
                </div>
                <div className="mt-4 space-y-2 text-sm text-[#64748B]">
                  <p className="font-semibold text-[#142438]">How we handle {activeItem.label}:</p>
                  <p>
                    1. Surface inspection and dry HEPA dust extraction. 2. Application of
                    material-safe cleaning solutions with dwell time. 3. Mechanical or
                    microfiber agitation and clean rinse. 4. Final inspection and dry polish.
                  </p>
                  <p className="text-xs italic text-[#64748B]">
                    Verified project video footage will appear here once uploaded by DeepCleaningCare.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
