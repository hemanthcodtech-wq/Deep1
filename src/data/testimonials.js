/**
 * Customer reviews configuration.
 * Per brand policy: Only publish actual approved customer reviews.
 * Never fabricate customer names, ratings, or testimonials.
 *
 * When approved reviews are provided by DeepCleaningCare, add entries to APPROVED_REVIEWS:
 * {
 *   id: 'rev-1',
 *   name: 'Actual Customer Name',
 *   rating: 5,
 *   category: 'Residential Deep Cleaning',
 *   review: 'Exact approved customer quote...',
 *   avatar: '/images/...', // optional
 * }
 */
export const APPROVED_REVIEWS = [];

/**
 * Honest service-category review placeholders rendered when APPROVED_REVIEWS is empty,
 * ensuring the layout showcases how customer feedback appears without fabricating names or ratings.
 */
export const REVIEW_PLACEHOLDER_SLOTS = [
  {
    id: 'slot-residential',
    category: 'Residential Deep Cleaning',
    title: 'Home & Apartment Feedback',
    message:
      'Verified residential client reviews and ratings will appear here once approved and published by DeepCleaningCare.',
    statusLabel: 'Pending Client Approval',
  },
  {
    id: 'slot-commercial',
    category: 'Commercial Deep Cleaning',
    title: 'Office & Hospitality Feedback',
    message:
      'Verified commercial workspace and restaurant client testimonials will be displayed in this slot upon client confirmation.',
    statusLabel: 'Pending Client Approval',
  },
  {
    id: 'slot-healthcare',
    category: 'Healthcare & Industrial',
    title: 'Facility & Campus Feedback',
    message:
      'Approved feedback from clinics, educational institutions, and warehouse facility managers will be published here.',
    statusLabel: 'Pending Client Approval',
  },
  {
    id: 'slot-villa',
    category: 'Villas & Independent Houses',
    title: 'Full-Home Deep Clean Feedback',
    message:
      'Share your experience after your DeepCleaningCare service—we welcome genuine feedback from every completed visit.',
    statusLabel: 'Share Your Review',
  },
];
