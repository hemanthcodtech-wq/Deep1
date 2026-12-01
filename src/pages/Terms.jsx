import { FileText } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';
import LegalDocumentLayout from '../components/common/LegalDocumentLayout';
import { BUSINESS_CONFIG } from '../config/business';
import { getBreadcrumbJsonLd } from '../utils/seo';

const TERMS_SECTIONS = [
  {
    id: 'cleaning-service-terms',
    shortTitle: 'Service Scope & Terms',
    title: 'Cleaning Service Terms & Scope',
    content: (
      <p>
        {BUSINESS_CONFIG.brandName} delivers residential, commercial, industrial, and
        healthcare general deep cleaning services strictly according to the scope agreed upon
        during booking confirmation.
      </p>
    ),
    bullets: [
      'Covers general surface, floor, kitchen, washroom, glass, and fixture deep cleaning',
      'Excludes clinical sterilisation, hazardous/biomedical waste handling, and structural repairs',
      'Additional tasks requested on-site are subject to crew availability and revised scope',
    ],
  },
  {
    id: 'booking-cancellation',
    shortTitle: 'Booking & Cancellation',
    title: 'Booking and Cancellation Conditions',
    content: (
      <p>
        Service slots are confirmed subject to crew availability and site access approvals.
        Customers wishing to reschedule or cancel a confirmed appointment should notify our
        team within the advance notice window specified at the time of booking confirmation
        (exact notice window and cancellation terms pending client confirmation).
      </p>
    ),
  },
  {
    id: 'customer-responsibilities',
    shortTitle: 'Customer Responsibilities',
    title: 'Customer Responsibilities',
    content: (
      <p>
        To help our team work safely and efficiently, customers are requested to ensure the
        following prerequisites prior to arrival:
      </p>
    ),
    bullets: [
      'Uninterrupted water supply and standard electrical outlets during service hours',
      'Necessary building, society, or facility gate entry permissions arranged in advance',
      'Safe storage of cash, jewellery, confidential documents, and fragile valuables',
    ],
  },
  {
    id: 'inspection-feedback',
    shortTitle: 'Inspection & Feedback',
    title: 'Inspection & Feedback',
    content: (
      <p>
        Upon completion, customers are encouraged to walk through the serviced areas with
        the team lead so any immediate touch-up requests within the agreed scope can be
        addressed promptly before sign-off.
      </p>
    ),
  },
  {
    id: 'contact-terms',
    shortTitle: 'Contact Information',
    title: 'Contact Information',
    content: (
      <p>
        Questions about these terms may be directed to{' '}
        <a
          href={`mailto:${BUSINESS_CONFIG.contact.email}`}
          className="font-semibold text-[#005DB5] underline"
        >
          {BUSINESS_CONFIG.contact.email}
        </a>{' '}
        or {BUSINESS_CONFIG.contact.phoneDisplay}.
      </p>
    ),
  },
];

export default function Terms() {
  return (
    <>
      <SeoHead
        title="Terms and Conditions"
        description="Terms and Conditions for DeepCleaningCare covering cleaning service scope, booking and cancellation conditions, and customer responsibilities."
        path="/terms-and-conditions"
        jsonLd={getBreadcrumbJsonLd([
          { label: 'Home', to: '/' },
          { label: 'Terms and Conditions', to: '/terms-and-conditions' },
        ])}
      />

      <LegalDocumentLayout
        title="Terms and Conditions"
        subtitle="Service scope guidelines, booking prerequisites, customer responsibilities, and handover standards."
        badgeText="Service Terms"
        breadcrumbLabel="Terms and Conditions"
        breadcrumbPath="/terms-and-conditions"
        icon={FileText}
        noticeTitle="Client Review Notice"
        noticeBody="Booking, cancellation, and liability terms below are preliminary placeholders and must be verified and approved by DeepCleaningCare before publishing commercially."
        highlights={[
          'Clear scope boundaries across all four service sectors',
          'Transparent customer site-access prerequisites',
          'Joint walkthrough before final sign-off',
        ]}
        sections={TERMS_SECTIONS}
      />
    </>
  );
}
