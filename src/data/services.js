export const SERVICE_CATEGORIES = [
  {
    id: 'residential',
    label: 'Residential Deep Cleaning',
    shortLabel: 'Residential',
    path: '/services/residential',
    tagline: 'Thorough room-by-room cleaning for apartments, houses, and villas.',
    description:
      'Systematic deep cleaning for lived-in, move-in, and seasonal residential spaces—covering kitchens, bathrooms, bedrooms, living rooms, upholstery, and floors.',
    image: '/images/cat-residential.webp',
    iconName: 'Home',
    accentColor: '#005DB5',
  },
  {
    id: 'commercial',
    label: 'Commercial Deep Cleaning',
    shortLabel: 'Commercial',
    path: '/services/commercial',
    tagline: 'Consistent deep cleaning for workplaces, dining spaces, and campuses.',
    description:
      'Scheduled and one-time deep cleaning tailored for offices, IT parks, restaurants, cafes, schools, colleges, and student residences with minimal workflow disruption.',
    image: '/images/cat-commercial.webp',
    iconName: 'Building2',
    accentColor: '#073B78',
  },
  {
    id: 'industrial',
    label: 'Industrial Deep Cleaning',
    shortLabel: 'Industrial',
    path: '/services/industrial',
    tagline: 'Heavy-duty floor scrubbing, high-bay dusting, and facility upkeep.',
    description:
      'Methodical surface and floor cleaning for warehouses, godowns, factories, and industrial bays using mechanical scrubbers and industrial-grade vacuum systems.',
    image: '/images/cat-industrial.webp',
    iconName: 'Factory',
    accentColor: '#082544',
  },
  {
    id: 'healthcare',
    label: 'Healthcare Deep Cleaning',
    shortLabel: 'Healthcare',
    path: '/services/healthcare',
    tagline: 'Careful, detail-oriented surface and common-area cleaning for care facilities.',
    description:
      'Disciplined general deep cleaning for hospitals, clinics, nursing homes, and diagnostic centres focusing on waiting rooms, corridors, reception desks, and washrooms.',
    image: '/images/cat-healthcare.webp',
    iconName: 'HeartPulse',
    accentColor: '#48A923',
  },
];

const DEFAULT_PROCESS = [
  {
    step: '01',
    title: 'Space Assessment & Checklist',
    description:
      'We inspect surface materials, high-soil zones, and layout access to align on the exact scope before work begins.',
  },
  {
    step: '02',
    title: 'Dry Dusting & High-Reach Detailing',
    description:
      'Ceiling corners, vents, light fixtures, ledges, and vertical surfaces are dry-dusted top-to-bottom so settled dust is captured.',
  },
  {
    step: '03',
    title: 'Targeted Deep Scrubbing & Degreasing',
    description:
      'Kitchens, washrooms, tiles, glass partitions, and floors receive surface-appropriate solutions and mechanical scrubbing.',
  },
  {
    step: '04',
    title: 'Vacuuming, Finishing & Walkthrough',
    description:
      'Corners and floors are vacuumed and mopped dry, followed by a joint final walkthrough to confirm completion.',
  },
];

function createResidentialService({
  slug,
  title,
  shortDescription,
  highlights,
  overview,
  areasCovered,
  included,
  beforeAfter,
  image = '/images/cat-residential.webp',
}) {
  return {
    slug,
    category: 'residential',
    categoryLabel: 'Residential Deep Cleaning',
    title,
    shortDescription,
    image,
    highlights,
    overview,
    included,
    areasCovered,
    process: DEFAULT_PROCESS,
    equipmentApproach: [
      'HEPA-filter dry and wet vacuum cleaners for fine dust extraction',
      'Microfiber colour-coded cloths to keep kitchen, bath, and living surfaces separate',
      'Surface-safe descalers and degreasers selected for stone, tile, wood, and glass',
      'Low-moisture steam and soft-bristle agitation for upholstery and corners',
    ],
    benefits: [
      'Removes built-up grease, soap scum, and hard-water residue that routine mopping misses',
      'Leaves living rooms, kitchens, and bedrooms fresher and easier to maintain daily',
      'Flexible scheduling tailored around move-in, post-renovation, or family availability',
    ],
    beforeAfter: beforeAfter || {
      label: 'Illustrative Residential Deep Cleaning Preview',
      beforeImage: '/images/ba-floor-before.webp',
      afterImage: '/images/ba-floor-after.webp',
    },
    faqs: [
      {
        q: `How long does ${title} deep cleaning typically take?`,
        a: 'Duration depends on property condition, furnishing level, and whether add-ons like sofa or mattress vacuuming are included. We share an estimated timeframe after reviewing your space details.',
      },
      {
        q: 'Do I need to supply cleaning chemicals or machines?',
        a: 'No. Our team arrives with the required vacuum systems, scrubbers, ladders, microfiber cloths, and cleaning solutions. We only require access to water and standard electrical points.',
      },
    ],
  };
}

function createCommercialService({
  slug,
  title,
  shortDescription,
  highlights,
  overview,
  included,
  areasCovered,
  equipmentApproach,
  benefits,
  image = '/images/cat-commercial.webp',
  beforeAfter,
}) {
  return {
    slug,
    category: 'commercial',
    categoryLabel: 'Commercial Deep Cleaning',
    title,
    shortDescription,
    image,
    highlights,
    overview,
    included,
    areasCovered,
    process: DEFAULT_PROCESS,
    equipmentApproach: equipmentApproach || [
      'Commercial-grade vacuum cleaners and single-disc floor scrubbers',
      'Non-streak glass and partition cleaning tools for conference rooms and storefronts',
      'Dedicated food-safe degreasers where dining or pantry areas are present',
      'Off-hours or weekend scheduling to keep daily business operations uninterrupted',
    ],
    benefits: benefits || [
      'Creates a clean, welcoming environment for employees, students, and visiting guests',
      'Reduces dust accumulation on desks, vents, chairs, and shared high-touch fixtures',
      'Structured area-wise execution tailored to building security and access rules',
    ],
    beforeAfter: beforeAfter || {
      label: 'Illustrative Commercial Deep Cleaning Preview',
      beforeImage: '/images/ba-office-before.webp',
      afterImage: '/images/ba-office-after.webp',
    },
    faqs: [
      {
        q: `Can ${title.toLowerCase()} cleaning be scheduled outside working hours?`,
        a: 'Yes. We coordinate evening, overnight, or weekend slots depending on building management permissions and your operational calendar.',
      },
      {
        q: 'Do you offer both one-time deep cleans and periodic schedules?',
        a: 'Yes, we handle one-time deep cleans as well as recurring monthly or quarterly deep cleaning scopes based on facility size.',
      },
    ],
  };
}

function createIndustrialService({
  slug,
  title,
  shortDescription,
  highlights,
  overview,
  included,
  areasCovered,
  image = '/images/cat-industrial.webp',
}) {
  return {
    slug,
    category: 'industrial',
    categoryLabel: 'Industrial Deep Cleaning',
    title,
    shortDescription,
    image,
    highlights,
    overview,
    included,
    areasCovered,
    process: [
      {
        step: '01',
        title: 'Site Walkthrough & Zone Planning',
        description:
          'We review active aisles, storage racks, floor finishes, and client safety rules to sequence cleaning safely.',
      },
      {
        step: '02',
        title: 'High-Bay & Structural Dusting',
        description:
          'Overhead beams, exterior duct surfaces, shelving frames, and wall ledges are dusted using telescopic reach tools.',
      },
      {
        step: '03',
        title: 'Mechanical Floor Scrubbing & Degreasing',
        description:
          'Walk-behind scrubbers and surface-appropriate degreasers lift tyre marks, settled dust, and non-hazardous surface grime.',
      },
      {
        step: '04',
        title: 'Facility Washrooms & Walkthrough',
        description:
          'Loading bays, administrative offices, and staff washrooms are finished and inspected with your site supervisor.',
      },
    ],
    equipmentApproach: [
      'Walk-behind and rotary floor scrubbing machines for large concrete and epoxy floors',
      'High-suction dry/wet industrial vacuums for dust and debris removal',
      'Telescopic poles and microfiber dusters for rack tops, ledges, and partitions',
      'Coordination with client safety teams for clear zone marking during cleaning',
    ],
    benefits: [
      'Keeps aisles, loading docks, and storage surfaces cleaner and free of accumulated dust',
      'Improves visibility and day-to-day working comfort across shop floors and offices',
      'Focuses strictly on general non-hazardous facility cleaning under client-approved procedures',
    ],
    beforeAfter: {
      label: 'Illustrative Industrial Floor Care Preview',
      beforeImage: '/images/ba-floor-before.webp',
      afterImage: '/images/ba-floor-after.webp',
    },
    faqs: [
      {
        q: 'Do you handle hazardous chemical spills or regulated industrial waste?',
        a: 'No. DeepCleaningCare provides general structural, floor, rack, office, and washroom deep cleaning. Regulated or hazardous waste handling must be managed by licensed specialist contractors.',
      },
      {
        q: 'Can cleaning be carried out bay-by-bay without halting all operations?',
        a: 'Yes. We can plan phased bay-by-bay or weekend execution aligned with your site supervisor.',
      },
    ],
  };
}

function createHealthcareService({
  slug,
  title,
  shortDescription,
  highlights,
  overview,
  included,
  areasCovered,
  image = '/images/cat-healthcare.webp',
}) {
  return {
    slug,
    category: 'healthcare',
    categoryLabel: 'Healthcare Deep Cleaning',
    title,
    shortDescription,
    image,
    highlights,
    overview,
    included,
    areasCovered,
    process: [
      {
        step: '01',
        title: 'Facility Coordination & Zoning',
        description:
          'We align with facility administrators on non-clinical and general access zones, timings, and staff dress/entry rules.',
      },
      {
        step: '02',
        title: 'Colour-Coded Surface Dusting',
        description:
          'Reception counters, seating, glass partitions, railings, and ledges are wiped using dedicated colour-coded microfiber cloths.',
      },
      {
        step: '03',
        title: 'Washroom & Floor Deep Cleaning',
        description:
          'Patient and visitor restrooms, corridors, and waiting lounges undergo thorough descaling, scrubbing, and damp mopping.',
      },
      {
        step: '04',
        title: 'Supervisor Check & Handover',
        description:
          'All serviced general areas are inspected for visual cleanliness, dry floors, and spotless glass before reopening.',
      },
    ],
    equipmentApproach: [
      'Low-noise HEPA vacuum systems suited for quiet healthcare environments',
      'Strict colour-coded microfiber separation between washrooms, corridors, and reception areas',
      'Mild, low-odour surface cleaners compatible with vinyl, terrazzo, stainless steel, and glass',
      'Clear wet-floor signage and phased area scheduling for visitor safety',
    ],
    benefits: [
      'Maintains neat, fresh waiting areas, reception desks, corridors, and visitor restrooms',
      'Supports your in-house housekeeping team with periodic deep-cleaning attention to corners and fixtures',
      'Respects patient quiet hours and facility-specific entry guidelines',
    ],
    beforeAfter: {
      label: 'Illustrative Facility Surface & Glass Cleaning Preview',
      beforeImage: '/images/ba-bathroom-before.webp',
      afterImage: '/images/ba-bathroom-after.webp',
    },
    faqs: [
      {
        q: 'Does this service cover medical sterilisation or biohazard waste disposal?',
        a: 'No. DeepCleaningCare performs thorough general deep cleaning of receptions, waiting rooms, corridors, cabins, and washrooms. Clinical sterilisation, infection-control protocols, and biomedical waste must be handled by the facility’s authorised clinical teams.',
      },
      {
        q: 'Can your crew work during low-footfall or evening hours?',
        a: 'Yes. We schedule deep cleaning during off-peak hours or scheduled maintenance windows as directed by your facility coordinator.',
      },
    ],
  };
}

export const SERVICES = [
  // RESIDENTIAL (5)
  createResidentialService({
    slug: '1-bhk-apartment',
    title: '1 BHK Apartment Deep Cleaning',
    shortDescription:
      'Complete room-by-room deep cleaning for compact 1 BHK homes, studios, and starter apartments.',
    image: '/images/srv-1-bhk.webp',
    highlights: ['Kitchen & Chimneys', 'Bathroom Descaling', 'Floor & Balcony Scrub'],
    overview:
      'Ideal for working professionals, couples, and move-in/move-out tenants, our 1 BHK Apartment Deep Cleaning covers every corner of your living room, bedroom, kitchen, bathroom, and balcony with systematic attention.',
    included: [
      'Dry dusting of ceilings, fans, light fixtures, and curtain rods',
      'Deep kitchen degreasing of countertops, backsplash tiles, sink, and exterior cabinets',
      'Bathroom tile scrubbing, tap descaling, mirror polishing, and glass partition cleaning',
      'Wardrobe exterior wiping, window track vacuuming, and door/frame detailing',
      'Living room and bedroom floor scrubbing, vacuuming, and dry mopping',
      'Balcony floor washing and railing wipe-down',
    ],
    areasCovered: ['Living Room', '1 Bedroom', '1 Kitchen', '1–2 Bathrooms', 'Balcony & Entryway'],
    beforeAfter: {
      label: 'Illustrative Kitchen & Living Space Preview',
      beforeImage: '/images/ba-kitchen-before.webp',
      afterImage: '/images/ba-kitchen-after.webp',
    },
  }),
  createResidentialService({
    slug: '2-bhk-apartment',
    title: '2 BHK Apartment Deep Cleaning',
    shortDescription:
      'Thorough multi-room deep cleaning tailored for busy 2 BHK family apartments and flats.',
    image: '/images/srv-2-bhk.webp',
    highlights: ['2 Bedrooms & Baths', 'Grease Removal', 'Window & Grill Detailing'],
    overview:
      'Designed for family apartments, our 2 BHK Deep Cleaning service refreshes high-traffic living areas, both bedrooms, kitchen cooking zones, and bathrooms using surface-safe tools and structured checklists.',
    included: [
      'Complete ceiling, fan, AC vent exterior, and switchboard wiping',
      'Kitchen stovetop, hood exterior, exhaust fan, tiles, and cabinet fronts degreasing',
      'Hard-water stain removal across bathroom tiles, glass doors, faucets, and sanitaryware',
      'Sliding window channel vacuuming, mesh dusting, and glass cleaning',
      'Dry vacuuming of curtains, mattresses, and sofa exteriors (optional deep shampoo add-on)',
      'Machine or manual floor scrubbing suited to vitrified tiles, marble, or wood',
    ],
    areasCovered: ['Living & Dining', '2 Bedrooms', 'Kitchen & Utility', '2 Bathrooms', 'Balconies'],
    beforeAfter: {
      label: 'Illustrative Sofa & Upholstery Cleaning Preview',
      beforeImage: '/images/ba-sofa-before.webp',
      afterImage: '/images/ba-sofa-after.webp',
    },
  }),
  createResidentialService({
    slug: '3-bhk-house',
    title: 'Independent 3 BHK House Deep Cleaning',
    shortDescription:
      'Detailed full-home deep cleaning for spacious 3 BHK flats and independent residences.',
    image: '/images/srv-3-bhk.webp',
    highlights: ['Full Home Checklist', 'Kitchen & Utility', 'Floor Polishing Care'],
    overview:
      'Larger 3 BHK homes collect dust in high shelves, utility balconies, and guest bathrooms. Our dedicated crew divides the property into zones so every room receives unhurried, consistent deep cleaning.',
    included: [
      'Multi-member team execution across 3 bedrooms, living, dining, and pooja/study areas',
      'Deep kitchen degreasing including countertop, sink, chimney exterior, and loft doors',
      'Three-bathroom descaling, grout scrubbing, and exhaust fan cleaning',
      'Staircase railings, main doors, window grills, and sliding tracks detailing',
      'Under-bed and behind-furniture accessible floor vacuuming and mopping',
      'Utility area and balcony pressure/brush washing',
    ],
    areasCovered: ['Living & Dining', '3 Bedrooms', 'Kitchen & Utility', '3 Bathrooms', 'Corridors & Balconies'],
    beforeAfter: {
      label: 'Illustrative Bathroom Glass & Tile Preview',
      beforeImage: '/images/ba-bathroom-before.webp',
      afterImage: '/images/ba-bathroom-after.webp',
    },
  }),
  createResidentialService({
    slug: '4-bhk-house',
    title: 'Independent 4 BHK House Deep Cleaning',
    shortDescription:
      'Comprehensive deep cleaning for large 4 BHK homes, duplexes, and multi-bath residences.',
    image: '/images/srv-4-bhk.webp',
    highlights: ['Multi-Zone Crew', 'Duplex Staircases', 'Deep Surface Care'],
    overview:
      'Our 4 BHK Deep Cleaning service brings a supervised multi-person team to tackle expansive floor areas, multiple washrooms, formal and family lounges, and service quarters in a well-coordinated single-day plan.',
    included: [
      'Supervisor-led zoning across all 4 bedrooms, lounges, dining, and foyer areas',
      'Detailed cleaning of modular kitchen cabinetry exteriors, backsplash, and utility sinks',
      'Complete descaling and tile scrubbing across 4+ bathrooms and powder rooms',
      'Chandelier/fixture exterior dusting, glass railings, and tall window track vacuuming',
      'Floor scrubbing tailored for Italian marble, granite, hardwood, or vitrified surfaces',
      'Terrace sit-out, portico, and outdoor patio sweeping and washing',
    ],
    areasCovered: ['4 Bedrooms', 'Formal & Family Lounges', 'Kitchen & Pantry', '4+ Bathrooms', 'Staircases & Terraces'],
  }),
  createResidentialService({
    slug: 'villa-cleaning',
    title: 'Villas & Independent Houses Cleaning',
    shortDescription:
      'End-to-end indoor and exterior sit-out deep cleaning for luxury villas and bungalows.',
    image: '/images/srv-villa.webp',
    highlights: ['Multi-Level Coverage', 'Patio & Sit-Outs', 'Custom Scope'],
    overview:
      'Villas and independent bungalows feature expansive glass facades, multiple levels, staircases, servant quarters, and outdoor patios. We customise crew size and equipment to deliver thorough care from top floor to portico.',
    included: [
      'Multi-floor interior deep cleaning across bedrooms, living halls, and study rooms',
      'Large kitchen, wet utility, and pantry deep degreasing and shelf wiping',
      'Full glass window, French door, and balcony railing detailing',
      'Stone, wood, and tile floor scrubbing with low-moisture finishing',
      'Parking bay, porch, and garden sit-out sweeping and washdown',
      'Optional add-ons for sofa shampooing, carpet extraction, and mattress vacuuming',
    ],
    areasCovered: ['All Villa Floors', 'Living & Entertainment', 'Multiple Kitchens/Pantries', 'Bathrooms', 'Porch & Patios'],
  }),

  // COMMERCIAL (11)
  createCommercialService({
    slug: 'office-cleaning',
    title: 'Office Deep Cleaning',
    shortDescription:
      'Systematic deep cleaning for corporate offices, workstations, conference rooms, and pantries.',
    image: '/images/srv-office.webp',
    highlights: ['Workstations & Glass', 'Carpet & Floor Care', 'Off-Hours Slots'],
    overview:
      'Clean workplaces support sharper focus and leave a lasting impression on visitors. Our Office Deep Cleaning service refreshes workstations, meeting rooms, glass partitions, chairs, carpets, pantries, and executive washrooms.',
    included: [
      'Desk surfaces, monitor stands, phone handsets, and filing cabinet exterior wiping',
      'Conference room tables, glass partitions, and door handles polishing',
      'Carpet dry vacuuming and spot extraction, plus hard floor machine scrubbing',
      'Office pantry counter, microwave/coffee station exterior, and sink cleaning',
      'Restroom deep descaling, mirror polishing, and odour-control cleaning',
      'AC grille exterior dusting and reception lounge detailing',
    ],
    areasCovered: ['Workstations', 'Conference & Meeting Rooms', 'Reception', 'Pantry', 'Restrooms'],
  }),
  createCommercialService({
    slug: 'it-parks',
    title: 'IT Parks Deep Cleaning',
    shortDescription:
      'Large-scale multi-floor deep cleaning for technology campuses, lobbies, and shared corridors.',
    image: '/images/srv-it-parks.webp',
    highlights: ['Multi-Floor Teams', 'Lobby & Atrium Care', 'Weekend Execution'],
    overview:
      'IT campuses experience constant footfall across lobbies, elevator bays, cafeterias, and multi-wing office floors. We deploy structured floor teams equipped for large-area scrubbing and high-glass detailing.',
    included: [
      'Grand lobby, atrium glass, and elevator cabin interior/track cleaning',
      'Large-floor workstation bays, server room exteriors, and break-out zones',
      'Cafeteria seating, food counters, and shared washroom blocks',
      'Stairwell, fire-exit corridor, and basement lobby sweeping and scrubbing',
    ],
    areasCovered: ['Atriums & Lobbies', 'Office Wings', 'Cafeterias', 'Elevators & Corridors', 'Restroom Blocks'],
  }),
  createCommercialService({
    slug: 'coworking-spaces',
    title: 'Co-working Spaces Deep Cleaning',
    shortDescription:
      'Detailed cleaning for shared desks, phone booths, lounges, and collaborative studios.',
    image: '/images/srv-coworking.webp',
    highlights: ['Hot Desks & Booths', 'Lounge Upholstery', 'Flexible Timings'],
    overview:
      'Co-working hubs blend hot-desking zones, private cabins, acoustic phone booths, and community pantries. Our teams clean thoroughly between member shifts or over weekends so shared spaces always feel fresh.',
    included: [
      'Hot desks, shared tables, ergonomic chair bases, and acoustic booth interiors',
      'Glass meeting cabins, whiteboards, and community lounge upholstery vacuuming',
      'Shared coffee bar, kitchenette, and refrigerator exterior cleaning',
      'High-traffic floor scrubbing and common restroom refreshing',
    ],
    areasCovered: ['Shared Desks', 'Private Cabins', 'Phone Booths', 'Community Pantry', 'Lounges'],
  }),
  createCommercialService({
    slug: 'restaurants',
    title: 'Restaurants Deep Cleaning',
    shortDescription:
      'Deep kitchen degreasing and dining-room detailing for full-service restaurants.',
    highlights: ['Kitchen Degreasing', 'Dining & Seating', 'Overnight Scheduling'],
    overview:
      'Restaurants demand clean guest dining spaces alongside grease-free back-of-house kitchens. We schedule overnight or closed-hour deep cleans covering dining floors, booths, kitchen tiles, hoods, and washrooms.',
    image: '/images/srv-restaurants.webp',
    included: [
      'Dining tables, chairs, upholstered banquettes, and decorative lighting dusting',
      'Commercial kitchen wall tiles, stainless-steel prep tables, and hood exterior degreasing',
      'Kitchen floor scrubbing with grease-cutting food-zone solutions and drain grate cleaning',
      'Guest washrooms, bar counters, and glass entrance doors polishing',
    ],
    areasCovered: ['Dining Hall', 'Commercial Kitchen', 'Bar / Pass-Through', 'Storage Racks', 'Guest Restrooms'],
  }),
  createCommercialService({
    slug: 'cafes',
    title: 'Cafes & Bakeries Deep Cleaning',
    shortDescription:
      'Fresh, detail-oriented deep cleaning for espresso bars, seating lounges, and display areas.',
    highlights: ['Display Glass', 'Seating & Floors', 'Barista Counter'],
    overview:
      'From espresso counters and pastry displays to cosy indoor-outdoor seating, cafes thrive on spotless presentation. Our crew refreshes floors, glass facades, washrooms, and prep corners without interrupting service hours.',
    image: '/images/srv-cafes.webp',
    included: [
      'Display glass, menu boards, and front-of-house counter exteriors',
      'Sofa seating, wooden chairs, and cafe tables deep wipe-down',
      'Prep sink backsplash, under-counter floors, and waste bin area washing',
      'Storefront glass, outdoor patio furniture, and customer washroom detailing',
    ],
    areasCovered: ['Seating Lounge', 'Barista Counter', 'Prep Area', 'Storefront Glass', 'Washrooms'],
  }),
  createCommercialService({
    slug: 'cloud-kitchens',
    title: 'Cloud Kitchens Deep Cleaning',
    shortDescription:
      'Intensive degreasing and floor-to-ceiling cleaning for high-volume delivery kitchens.',
    highlights: ['Heavy Degreasing', 'Exhaust & Walls', 'Drain & Floor Scrub'],
    overview:
      'Continuous cooking builds stubborn oil film on walls, shelves, and floors in cloud kitchens. Our overnight degreasing service restores stainless surfaces, exhaust hoods, storage racks, and anti-skid floors.',
    image: '/images/srv-cloud-kitchens.webp',
    included: [
      'Oil and soot removal from wall tiles, stainless prep counters, and exhaust canopy exteriors',
      'Deep scrubbing of anti-skid kitchen floors and floor drain covers',
      'Dry storage racks, dispatch counters, and cold-room door exteriors wiping',
      'Wash-up sinks, dishwashing zones, and staff washrooms cleaning',
    ],
    areasCovered: ['Cooking Line', 'Prep Stations', 'Dispatch Bay', 'Dry Store', 'Wash-Up Area'],
  }),
  createCommercialService({
    slug: 'food-courts',
    title: 'Food Courts Deep Cleaning',
    shortDescription:
      'High-capacity overnight cleaning for mall food courts, seating bays, and service corridors.',
    highlights: ['Seating Clusters', 'High-Traffic Floors', 'Tray & Bin Zones'],
    overview:
      'Food courts handle thousands of diners daily. We provide deep scrubbing for large tiled seating zones, communal tables, glass balustrades, waste stations, and shared service corridors.',
    image: '/images/srv-food-courts.webp',
    included: [
      'Machine scrubbing of expansive dining floor tiles and spill-prone corridors',
      'Communal tables, chairs, tray return stations, and glass dividers wiping',
      'Overhead duct exteriors, pillar cladding, and wash-basin zones',
      'Back service passages and common washroom deep descaling',
    ],
    areasCovered: ['Dining Courts', 'Tray Return Bays', 'Kiosk Fronts', 'Service Corridors', 'Restrooms'],
  }),
  createCommercialService({
    slug: 'schools',
    title: 'Schools Deep Cleaning',
    shortDescription:
      'Careful classroom, desk, corridor, and washroom deep cleaning for K-12 schools.',
    image: '/images/srv-schools.webp',
    highlights: ['Classrooms & Desks', 'Safe Low-Odour Care', 'Holiday & Weekend'],
    overview:
      'Schools need clean, dust-free classrooms and well-maintained washrooms for students and teachers. We schedule deep cleans during weekends or school breaks using gentle, low-odour cleaning solutions.',
    included: [
      'Classroom desks, benches, teacher tables, boards, and window sills wiping',
      'Corridors, staircases, library shelves, and computer lab exterior dusting',
      'Student washroom blocks, drinking water stations, and handwash sinks descaling',
      'Assembly hall and indoor play area floor scrubbing',
    ],
    areasCovered: ['Classrooms', 'Libraries & Labs', 'Corridors & Stairs', 'Washroom Blocks', 'Staff Rooms'],
  }),
  createCommercialService({
    slug: 'colleges',
    title: 'Colleges & Universities Deep Cleaning',
    shortDescription:
      'Campus-wide deep cleaning for lecture theatres, auditoriums, labs, and administrative blocks.',
    image: '/images/srv-colleges.webp',
    highlights: ['Lecture Halls', 'Auditoriums', 'Campus Washrooms'],
    overview:
      'Higher-education campuses encompass tiered lecture halls, seminar rooms, cafeterias, and admin offices. Our trained crews handle multi-building schedules ahead of semesters, events, and inspections.',
    included: [
      'Tiered lecture hall seating, podiums, and auditorium floors vacuuming & wiping',
      'Administrative offices, faculty cabins, and glass entrance lobbies',
      'Campus washroom blocks, staircases, and atrium corridors',
      'Canteen seating and common student lounge deep cleaning',
    ],
    areasCovered: ['Lecture Theatres', 'Admin Blocks', 'Auditoriums', 'Cafeterias', 'Common Areas'],
  }),
  createCommercialService({
    slug: 'hostels',
    title: 'Hostels & PG Residences Deep Cleaning',
    shortDescription:
      'Room turnover and common-area deep cleaning for student hostels and PG accommodations.',
    image: '/images/srv-hostels.webp',
    highlights: ['Room Turnover', 'Shared Bathrooms', 'Dining & Common Halls'],
    overview:
      'Hostels see heavy daily use across dorm rooms, shared washrooms, corridors, and mess halls. We provide seasonal and semester-break deep cleaning to restore freshness across every floor.',
    included: [
      'Bunk beds/bed frames, study tables, wardrobes, and ceiling fans dusting',
      'Shared bathroom cubicles, shower tiles, and basin areas descaling',
      'Mess dining hall, kitchen pass-through, and TV/recreation lounge cleaning',
      'Corridor, staircase, and laundry room floor scrubbing',
    ],
    areasCovered: ['Dorm & Study Rooms', 'Shared Washrooms', 'Mess Hall', 'Corridors', 'Common Lounges'],
  }),
  createCommercialService({
    slug: 'coaching-centres',
    title: 'Coaching Centres Deep Cleaning',
    shortDescription:
      'Fast-turnaround deep cleaning for study classrooms, reception desks, and student restrooms.',
    image: '/images/srv-coaching.webp',
    highlights: ['Study Desks', 'Air-Con Vents', 'Sunday Scheduling'],
    overview:
      'Busy coaching institutes host back-to-back student batches all week. We offer Sunday or off-hour deep cleaning for tightly packed lecture rooms, reception lobbies, counselling cabins, and restrooms.',
    included: [
      'Student chair-desks, whiteboards, projectors/ledges, and door handles wiping',
      'Reception area, counselling rooms, and glass partitions polishing',
      'AC louvers, wall fans, and window blinds dusting',
      'Floor scrubbing and restroom descaling for high daily footfall',
    ],
    areasCovered: ['Lecture Rooms', 'Reception & Lobby', 'Counselling Cabins', 'Washrooms', 'Corridors'],
  }),

  // INDUSTRIAL (4)
  createIndustrialService({
    slug: 'industries',
    title: 'Industrial Facility Deep Cleaning',
    shortDescription:
      'Structured floor, structural, and administrative block deep cleaning for industrial plants.',
    image: '/images/srv-industries.webp',
    highlights: ['Machine Floor Scrub', 'High-Reach Dusting', 'Admin & Staff Blocks'],
    overview:
      'Industrial facilities accumulate fine dust, tyre tracks, and grime across work bays, mezzanines, and adjacent offices. Our team performs methodical general facility cleaning coordinated closely with your plant supervisors.',
    included: [
      'Walk-behind mechanical scrubbing of concrete, epoxy, and tiled shop floors',
      'High-bay structural beam, wall ledge, and external conduit dry dusting',
      'Plant office cabins, control room exteriors, and viewing glass cleaning',
      'Worker locker rooms, dining canteens, and washroom block deep cleaning',
    ],
    areasCovered: ['Production Bays (Non-Hazardous)', 'Corridors & Walkways', 'Admin Offices', 'Canteen & Lockers', 'Washrooms'],
  }),
  createIndustrialService({
    slug: 'factories',
    title: 'Factory Deep Cleaning',
    shortDescription:
      'Scheduled floor degreasing, bay sweeping, and facility upkeep for manufacturing units.',
    image: '/images/srv-factories.webp',
    highlights: ['Bay Floor Degreasing', 'Mezzanine Dusting', 'Shift-Friendly Plans'],
    overview:
      'Factories benefit from periodic deep cleaning that clears settled dust and floor marks beyond daily sweeping. We work around planned maintenance shut-downs or weekends to clean bays, packaging zones, and staff areas.',
    included: [
      'Floor degreasing and mechanical scrubbing across assembly and packaging aisles',
      'Dry vacuuming of corners, perimeter trenches, and shelving exteriors',
      'High-level window glass, louvers, and exhaust grille exterior cleaning',
      'Supervisor cabins, QA office exteriors, and washroom blocks',
    ],
    areasCovered: ['Assembly & Packaging Aisles', 'Loading Bays', 'Plant Cabins', 'Restrooms', 'Break Areas'],
  }),
  createIndustrialService({
    slug: 'warehouse-cleaning',
    title: 'Warehouse Deep Cleaning',
    shortDescription:
      'Dust-controlled aisle scrubbing, rack exterior dusting, and loading dock cleaning.',
    image: '/images/srv-warehouse.webp',
    highlights: ['Aisle Floor Scrubbing', 'Rack & High Dusting', 'Dock & Dispatch Bays'],
    overview:
      'Clean warehouses help protect stored inventory from airborne dust and keep forklift aisles clear. Our Warehouse Deep Cleaning covers tall racking exteriors, wide concrete aisles, dock levellers, and dispatch offices.',
    included: [
      'Wide-aisle floor sweeping and walk-behind scrubber-dryer cleaning',
      'High-reach dusting of accessible pallet rack beams, ledges, and signage',
      'Loading dock aprons, shutter tracks, and staging floor washing',
      'Warehouse dispatch office, reception, and driver/staff washrooms',
    ],
    areasCovered: ['Storage Aisles', 'Racking Exteriors', 'Loading Docks', 'Dispatch Office', 'Staff Washrooms'],
  }),
  createIndustrialService({
    slug: 'godowns',
    title: 'Godown Deep Cleaning',
    shortDescription:
      'Pre-storage and periodic deep cleaning for commercial godowns and distribution depots.',
    image: '/images/srv-godowns.webp',
    highlights: ['Pre-Stocking Clean', 'Cobweb & Dust Removal', 'Floor Washdown'],
    overview:
      'Whether preparing an empty godown for new inventory or maintaining an active storage depot, we clear cobwebs, settled dust, wall smudges, and floor grime quickly and systematically.',
    included: [
      'Full wall, ceiling truss, and shutter cobweb and dry dust removal',
      'Concrete floor sweeping, spot degreasing, and wet scrubber washdown',
      'Platform ledges, entry ramps, and ventilation mesh cleaning',
      'Caretaker cabin and restroom deep cleaning',
    ],
    areasCovered: ['Main Storage Hall', 'Trusses & Walls', 'Entry Ramps', 'Caretaker Room', 'Washroom'],
  }),

  // HEALTHCARE (4)
  createHealthcareService({
    slug: 'hospital-cleaning',
    title: 'Hospital General Areas Deep Cleaning',
    shortDescription:
      'Detail-oriented general deep cleaning for hospital lobbies, corridors, waiting areas, and washrooms.',
    image: '/images/hc-hospital.webp',
    highlights: ['Colour-Coded Microfiber', 'Quiet HEPA Vacuum', 'Waiting & Washrooms'],
    overview:
      'Hospitals require calm, spotless public and administrative spaces. DeepCleaningCare supports facility teams with periodic deep cleaning of general receptions, OPD waiting lounges, corridors, admin wings, and visitor washrooms.',
    included: [
      'Reception counters, visitor chairs, glass doors, and corridor handrails wiping',
      'OPD waiting hall floor scrubbing and low-noise HEPA vacuuming',
      'Visitor and staff washroom descaling, mirror cleaning, and tile grout care',
      'Administrative offices, cafeteria seating, and staircase cleaning',
    ],
    areasCovered: ['Main Lobby & Reception', 'OPD Waiting Areas', 'General Corridors', 'Admin Wings', 'Visitor Washrooms'],
  }),
  createHealthcareService({
    slug: 'clinics',
    title: 'Clinic Deep Cleaning',
    shortDescription:
      'Thorough surface, glass, waiting room, and washroom cleaning for medical & dental clinics.',
    image: '/images/hc-clinic.webp',
    highlights: ['Waiting Lounge Care', 'Glass & Counters', 'Off-Peak Timings'],
    overview:
      'Independent clinics and polyclinics rely on clean, welcoming interiors to reassure every patient walking in. We provide careful off-hour deep cleaning of waiting lounges, reception desks, floors, and restrooms.',
    included: [
      'Reception desk, patient seating, magazine racks, and glass partitions wiping',
      'Consultation room floors, skirting boards, and window blinds dusting',
      'Clinic washrooms deep descaling and fixture polishing',
      'Entrance glass doors and exterior vestibule sweeping',
    ],
    areasCovered: ['Reception & Waiting', 'Consultation Room Floors', 'Glass Partitions', 'Washrooms', 'Entryway'],
  }),
  createHealthcareService({
    slug: 'nursing-homes',
    title: 'Nursing Homes Deep Cleaning',
    shortDescription:
      'Gentle, low-odour deep cleaning for resident lounges, dining halls, corridors, and visitor areas.',
    image: '/images/hc-nursing-home.webp',
    highlights: ['Low-Odour Solutions', 'Slip-Safe Floor Care', 'Quiet Execution'],
    overview:
      'Nursing homes and assisted-care centres require quiet, courteous teams who work smoothly around residents. We focus on deep cleaning dining halls, lounges, corridors, handrails, and common washrooms.',
    included: [
      'Common lounge seating, dining tables, and corridor wall handrails wiping',
      'Non-slip floor scrubbing with prompt dry mopping and clear safety signage',
      'Common washrooms and utility rooms deep descaling',
      'Window sills, curtain tracks, and fan/vent exterior dusting',
    ],
    areasCovered: ['Resident Lounges', 'Dining Areas', 'Corridors & Railings', 'Common Washrooms', 'Reception'],
  }),
  createHealthcareService({
    slug: 'diagnostic-centres',
    title: 'Diagnostic Centres Deep Cleaning',
    shortDescription:
      'Spotless waiting halls, sample-drop reception counters, corridors, and restroom deep cleaning.',
    image: '/images/hc-diagnostic.webp',
    highlights: ['Sample Reception Desks', 'Floor & Glass Polish', 'Early-Morning Slots'],
    overview:
      'Diagnostic centres experience high morning footfall from early-hour visitors. We schedule deep cleans after closing hours to leave reception counters, waiting bays, glass doors, and restrooms crisp and fresh for morning openings.',
    included: [
      'Waiting area seating, token kiosks, and glass partition polishing',
      'Reception desks, corridor flooring, and lift lobby deep cleaning',
      'Patient washrooms thorough scrubbing, mirror polishing, and descaling',
      'Report-collection lounge and administrative office detailing',
    ],
    areasCovered: ['Registration & Waiting', 'Collection Hallway', 'Report Lounge', 'Restrooms', 'Admin Rooms'],
  }),
];

export function getServicesByCategory(categoryId) {
  if (!categoryId || categoryId === 'all') return SERVICES;
  return SERVICES.filter((s) => s.category === categoryId);
}

export function getServiceByCategoryAndSlug(category, slug) {
  return SERVICES.find((s) => s.category === category && s.slug === slug) || null;
}

export function getServiceBySlug(slug) {
  return SERVICES.find((s) => s.slug === slug) || null;
}

export function getRelatedServices(category, currentSlug, limit = 3) {
  return SERVICES.filter((s) => s.category === category && s.slug !== currentSlug).slice(0, limit);
}
