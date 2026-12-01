export const BUSINESS_CONFIG = {
  brandName: 'DeepCleaningCare',
  tagline: 'A deeper clean. A healthier space.',
  siteUrl: import.meta.env.VITE_SITE_URL || 'https://deepcleaningcare.example',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  googleMapsEmbedUrl: import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL || '',
  contact: {
    phoneDisplay: import.meta.env.VITE_PHONE_NUMBER || '+91 00000 00000 (Placeholder)',
    phoneHref: import.meta.env.VITE_PHONE_NUMBER
      ? `tel:${import.meta.env.VITE_PHONE_NUMBER.replace(/[^+\d]/g, '')}`
      : 'tel:+910000000000',
    isPhoneConfirmed: Boolean(import.meta.env.VITE_PHONE_NUMBER),
    whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '',
    whatsappHref: import.meta.env.VITE_WHATSAPP_NUMBER
      ? `https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER.replace(/[^\d]/g, '')}?text=${encodeURIComponent(
          'Hello DeepCleaningCare, I would like to enquire about your deep cleaning services.'
        )}`
      : '/enquiry',
    isWhatsappConfirmed: Boolean(import.meta.env.VITE_WHATSAPP_NUMBER),
    email: import.meta.env.VITE_CONTACT_EMAIL || 'contact@deepcleaningcare.example',
    isEmailConfirmed: Boolean(import.meta.env.VITE_CONTACT_EMAIL),
    address:
      import.meta.env.VITE_BUSINESS_ADDRESS ||
      'Business address pending client confirmation',
    isAddressConfirmed: Boolean(import.meta.env.VITE_BUSINESS_ADDRESS),
    serviceLocation:
      import.meta.env.VITE_SERVICE_LOCATION || 'Service coverage area pending confirmation',
    businessHours:
      import.meta.env.VITE_BUSINESS_HOURS || 'Mon – Sun: Timings pending confirmation',
  },
  coverageAreas: [
    'Residential Apartments & Villas',
    'Corporate Offices & IT Parks',
    'Industrial Warehouses & Factories',
    'Hospitals, Clinics & Diagnostic Centres',
    'Restaurants, Cafes & Educational Campuses',
  ],
  socialLinks: [
    { name: 'Facebook', url: '', placeholder: true },
    { name: 'Instagram', url: '', placeholder: true },
    { name: 'LinkedIn', url: '', placeholder: true },
    { name: 'YouTube', url: '', placeholder: true },
  ],
  offersFreeQuote: false,
  showVerifiedStaffBadge: false,
};
