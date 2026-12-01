export const BLOG_CATEGORIES = [
  'All',
  'Cleaning Tips',
  'Before and After',
  'Commercial Cleaning',
  'Healthcare',
  'Videos',
];

export const BLOGS = [
  {
    slug: 'top-10-deep-cleaning-tips-for-a-healthier-home',
    title: 'Top 10 Deep Cleaning Tips for a Healthier Home',
    category: 'Cleaning Tips',
    date: 'November 18, 2026',
    isoDate: '2026-11-18',
    readTime: '6 min read',
    featured: true,
    image: '/images/cat-residential.webp',
    excerpt:
      'Practical room-by-room habits and deep cleaning checklists that keep hidden dust, kitchen grease, and bathroom scale under control.',
    sections: [
      {
        id: 'work-top-to-bottom',
        heading: '1. Always Clean from Ceiling to Floor',
        level: 2,
        paragraphs: [
          'One of the simplest rules used by professional crews is working top-to-bottom. When you dust ceiling fans, AC vents, curtain rods, and upper shelves first, dislodged dust settles onto the floor rather than onto freshly wiped tables.',
          'Follow up with furniture surfaces, window tracks, and finally vacuuming and damp mopping so you never clean the same spot twice.',
        ],
      },
      {
        id: 'separate-microfiber-cloths',
        heading: '2. Colour-Code Your Microfiber Cloths',
        level: 2,
        paragraphs: [
          'Using one cloth across the kitchen and bathroom spreads residue quickly. Assign dedicated colours—for example, blue for glass and living spaces, green for kitchen counters, and yellow for bathrooms.',
        ],
        bullets: [
          'Wash microfiber cloths separately without fabric softeners so fibres stay absorbent.',
          'Fold cloths into quarters to expose a fresh surface for each room section.',
        ],
      },
      {
        id: 'tackle-kitchen-grease-and-baths',
        heading: '3. Give Degreasers & Descalers Dwell Time',
        level: 2,
        paragraphs: [
          'Scrubbing immediately after spraying forces you to work harder and can scratch delicate finishes. Allowing surface-safe cleaners 3–5 minutes of dwell time softens baked-on stovetop grease and bathroom hard-water spots before gentle agitation.',
        ],
        subsections: [
          {
            id: 'focus-hidden-zones',
            heading: 'Don’t Forget Window Tracks and Door Frames',
            paragraphs: [
              'Window channels, switchboard edges, and wardrobe tops collect fine outdoor particulate. A narrow vacuum crevice attachment clears loose grit in seconds before a damp wipe finishes the job.',
            ],
          },
        ],
      },
      {
        id: 'schedule-periodic-deep-cleans',
        heading: '4. Pair Daily Tidying with Quarterly Deep Cleaning',
        level: 2,
        paragraphs: [
          'Daily sweeping keeps homes comfortable, while a periodic deep clean every 3–6 months reaches behind appliances, inside tile grout, and deep into sofa upholstery.',
        ],
      },
    ],
  },
  {
    slug: 'sofa-deep-cleaning-before-and-after-results',
    title: 'Sofa Deep Cleaning: Before and After Results',
    category: 'Before and After',
    date: 'November 10, 2026',
    isoDate: '2026-11-10',
    readTime: '5 min read',
    featured: false,
    image: '/images/ba-sofa-before.webp',
    excerpt:
      'How systematic dry vacuuming, targeted spot treatment, and low-moisture extraction revive fabric upholstery without soaking cushions.',
    sections: [
      {
        id: 'why-sofas-trap-soil',
        heading: 'Why Fabric Sofas Lose Their Brightness Over Time',
        level: 2,
        paragraphs: [
          'Living room sofas absorb daily skin oils, airborne dust, snack crumbs, and occasional beverage rings. Regular surface brushing only pushes fine grit deeper into the weave, making fabric look patchy and dull.',
        ],
      },
      {
        id: 'three-step-sofa-method',
        heading: 'Our Three-Step Upholstery Refresh Method',
        level: 2,
        paragraphs: [
          'Before applying any moisture, we inspect the upholstery care label and test fabric colourfastness on an inconspicuous seam.',
        ],
        bullets: [
          'Step 1: High-suction HEPA dry vacuuming across seams, piping, and beneath removable cushions.',
          'Step 2: Targeted enzyme or mild upholstery treatment on coffee rings and high-contact armrests.',
          'Step 3: Controlled extraction and microfiber towel blotting to minimise drying time.',
        ],
      },
      {
        id: 'maintaining-results',
        heading: 'Keeping Upholstery Fresh Between Deep Cleans',
        level: 2,
        paragraphs: [
          'Vacuuming cushions weekly with a soft brush nozzle and blotting fresh spills immediately—rather than rubbing them—helps prevent rings from setting into the fabric.',
        ],
      },
    ],
  },
  {
    slug: 'how-we-deep-clean-a-home-complete-process',
    title: 'How We Deep Clean a Home – Complete Process',
    category: 'Cleaning Tips',
    date: 'November 02, 2026',
    isoDate: '2026-11-02',
    readTime: '7 min read',
    featured: false,
    image: '/images/hero-cleaning.webp',
    excerpt:
      'A transparent look inside our 4-step residential workflow—from initial walkthrough and equipment prep to final quality checks.',
    sections: [
      {
        id: 'step-one-assessment',
        heading: 'Phase 1: Walkthrough & Surface Inspection',
        level: 2,
        paragraphs: [
          'Every home has unique surfaces—matte tiles, polished marble, wooden wardrobes, or delicate glass partitions. Before unpacking tools, our team lead walks each room to note stain areas and confirm fragile items.',
        ],
      },
      {
        id: 'step-two-zone-execution',
        heading: 'Phase 2: Parallel Zone Execution',
        level: 2,
        paragraphs: [
          'Instead of crowding one room, specialists split across wet zones (kitchen and bathrooms) and dry zones (bedrooms and living areas) using clearly separated equipment.',
        ],
        subsections: [
          {
            id: 'kitchen-and-bath-sequence',
            heading: 'Wet Zone Sequence: Kitchen & Bathrooms',
            paragraphs: [
              'Kitchen hoods, backsplash tiles, cabinets, and appliances are degreased while bathroom tiles, glass enclosures, and taps undergo targeted descaling and scrubbing.',
            ],
          },
        ],
      },
      {
        id: 'step-three-final-walkthrough',
        heading: 'Phase 3: Final Walkthrough & Customer Feedback',
        level: 2,
        paragraphs: [
          'Once floors are dry-mopped and tools are packed, we invite you to inspect every room with our checklist so any remaining touch-ups are addressed right on the spot.',
        ],
      },
    ],
  },
  {
    slug: 'office-deep-cleaning-checklist-for-productive-teams',
    title: 'Office Deep Cleaning Checklist for Productive Workplaces',
    category: 'Commercial Cleaning',
    date: 'October 24, 2026',
    isoDate: '2026-10-24',
    readTime: '5 min read',
    featured: false,
    image: '/images/cat-commercial.webp',
    excerpt:
      'Beyond nightly bin emptying: the monthly deep cleaning checkpoints every modern office, co-working hub, and IT floor needs.',
    sections: [
      {
        id: 'beyond-daily-housekeeping',
        heading: 'Why Daily Sweeping Isn’t Enough for Busy Offices',
        level: 2,
        paragraphs: [
          'Routine daily housekeeping handles bins and main aisles, yet dust silently builds up on monitor arms, chair bases, AC return grilles, conference glass tracks, and office pantry corners.',
        ],
      },
      {
        id: 'quarterly-office-checklist',
        heading: 'Key Areas Covered in Commercial Deep Cleaning',
        level: 2,
        paragraphs: [
          'Scheduling a weekend or after-hours deep clean once a quarter keeps shared workplaces crisp without interrupting meetings.',
        ],
        bullets: [
          'Full partition glass polishing from floor track to top frame.',
          'Deep carpet vacuuming and chair fabric extraction.',
          'Pantry appliance exteriors, sink drains, and cabinet fronts.',
          'Executive and staff restroom tile grout and fixture descaling.',
        ],
      },
    ],
  },
  {
    slug: 'maintaining-clean-waiting-areas-in-clinics-and-hospitals',
    title: 'Maintaining Clean Waiting Areas in Clinics & Diagnostic Centres',
    category: 'Healthcare',
    date: 'October 14, 2026',
    isoDate: '2026-10-14',
    readTime: '4 min read',
    featured: false,
    image: '/images/cat-healthcare.webp',
    excerpt:
      'Practical non-clinical housekeeping habits—colour coding, quiet HEPA vacuuming, and slip-safe floor care—for care facilities.',
    sections: [
      {
        id: 'first-impressions-matter',
        heading: 'Clean Reception Spaces Build Immediate Comfort',
        level: 2,
        paragraphs: [
          'Patients and families notice reception counters, seating, glass doors, and visitor restrooms the moment they arrive. Keeping general areas tidy and odour-free reinforces trust across the facility.',
        ],
      },
      {
        id: 'colour-coding-and-timing',
        heading: 'Best Practices for General Facility Deep Cleaning',
        level: 2,
        paragraphs: [
          'Our general healthcare cleaning teams coordinate strictly with clinic administrators, using low-noise vacuum equipment, clear wet-floor signage, and separate colour-coded cloths for washrooms versus reception areas.',
        ],
      },
    ],
  },
  {
    slug: 'watch-kitchen-and-bathroom-deep-cleaning-walkthrough',
    title: 'Inside a Complete Kitchen & Bathroom Deep Clean (Video Guide)',
    category: 'Videos',
    date: 'October 05, 2026',
    isoDate: '2026-10-05',
    readTime: '3 min watch',
    featured: false,
    hasVideo: true,
    image: '/images/ba-kitchen-before.webp',
    excerpt:
      'See how systematic degreasing, hard-water scale removal, and microfiber finishing transform high-use kitchens and showers.',
    sections: [
      {
        id: 'video-overview',
        heading: 'What This Walkthrough Covers',
        level: 2,
        paragraphs: [
          'Kitchens and bathrooms require different chemistry and tools—alkaline degreasers for cooking oil film on range hoods and backsplashes, and gentle descalers for mineral deposits on shower glass and chrome taps.',
          'Note: Embedded project walkthrough video will be linked here once the client uploads verified footage.',
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug) {
  return BLOGS.find((b) => b.slug === slug) || null;
}

export function getRelatedBlogs(currentSlug, limit = 3) {
  return BLOGS.filter((b) => b.slug !== currentSlug).slice(0, limit);
}
