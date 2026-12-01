import { ShieldCheck } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import LegalDocumentLayout from '../components/common/LegalDocumentLayout';
import { BUSINESS_CONFIG } from '../config/business';
import { getBreadcrumbJsonLd } from '../utils/seo';

const PRIVACY_SECTIONS = [
  {
    id: 'information-collection',
    shortTitle: 'Information Collection',
    title: 'Information Collection',
    content: (
      <p>
        When you submit an enquiry or contact form on {BUSINESS_CONFIG.brandName}, we collect
        only the details you voluntarily provide so our team can respond accurately to your
        cleaning request.
      </p>
    ),
    bullets: [
      'Full name, phone number, and optional email address',
      'Selected service category, specific service, and property type',
      'Service location/locality, preferred cleaning date, and stated requirements',
    ],
  },
  {
    id: 'use-of-information',
    shortTitle: 'Use of Information',
    title: 'Use of Customer Information',
    content: (
      <p>
        Submitted information is used solely to review your cleaning request, communicate
        service availability or estimates, coordinate site visits, and deliver customer
        support. We do not sell, trade, or rent customer contact details to third parties.
      </p>
    ),
  },
  {
    id: 'enquiry-handling',
    shortTitle: 'Enquiry & Data Protection',
    title: 'Enquiry Handling & Data Protection',
    content: (
      <p>
        Enquiry submissions are validated client-side with strict schema rules and formatted
        into a direct WhatsApp message so you can send your booking request straight to our
        team without intermediate storage on third-party web form servers.
      </p>
    ),
  },
  {
    id: 'third-party-services',
    shortTitle: 'Third-Party Services',
    title: 'Third-Party Services',
    content: (
      <p>
        This website may integrate third-party services such as embedded Google Maps or
        messaging links (e.g., WhatsApp) when enabled by the business. Any interaction on
        external platforms is governed by those platforms’ respective privacy policies.
      </p>
    ),
  },
  {
    id: 'contact-privacy',
    shortTitle: 'Contact Information',
    title: 'Contact Information',
    content: (
      <p>
        For questions or requests regarding your personal information, please contact{' '}
        {BUSINESS_CONFIG.brandName} at{' '}
        <a
          href={`mailto:${BUSINESS_CONFIG.contact.email}`}
          className="font-semibold text-[#005DB5] underline"
        >
          {BUSINESS_CONFIG.contact.email}
        </a>{' '}
        or call {BUSINESS_CONFIG.contact.phoneDisplay}.
      </p>
    ),
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <SeoHead
        title="Privacy Policy"
        description="Privacy Policy for DeepCleaningCare covering information collection, enquiry handling, data protection, and contact details."
        path="/privacy-policy"
        jsonLd={getBreadcrumbJsonLd([
          { label: 'Home', to: '/' },
          { label: 'Privacy Policy', to: '/privacy-policy' },
        ])}
      />

      <LegalDocumentLayout
        title="Privacy Policy"
        subtitle="How DeepCleaningCare handles enquiry details, communication preferences, and customer privacy."
        badgeText="Privacy & Data Care"
        breadcrumbLabel="Privacy Policy"
        breadcrumbPath="/privacy-policy"
        icon={ShieldCheck}
        noticeTitle="Client Review Notice"
        noticeBody="The policy clauses below are provided as a structured starting draft and must be reviewed, updated with confirmed legal entity details, and approved by DeepCleaningCare prior to final publication."
        highlights={[
          'Only voluntary enquiry details are collected',
          'Zero resale or rental of customer contacts',
          'Direct WhatsApp enquiry routing without third-party form storage',
        ]}
        sections={PRIVACY_SECTIONS}
      />
    </>
  );
}
