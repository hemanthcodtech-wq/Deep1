import { BUSINESS_CONFIG } from '../config/business';
import { SERVICE_CATEGORIES } from '../data/services';
import { sanitizeText } from '../utils/validators';

export function formatWhatsAppEnquiryMessage(rawPayload) {
  const categoryObj = SERVICE_CATEGORIES.find(
    (c) => c.id === rawPayload.serviceCategory
  );
  const categoryLabel =
    categoryObj?.label || sanitizeText(rawPayload.serviceCategory);

  const lines = [
    `Hello ${BUSINESS_CONFIG.brandName}, I would like to enquire about a deep cleaning service:`,
    '',
    `• Name: ${sanitizeText(rawPayload.fullName)}`,
    `• Phone: ${sanitizeText(rawPayload.phoneNumber)}`,
  ];

  if (rawPayload.email) {
    lines.push(`• Email: ${sanitizeText(rawPayload.email)}`);
  }

  lines.push(`• Service Category: ${categoryLabel}`);

  if (rawPayload.specificService) {
    lines.push(`• Specific Service: ${sanitizeText(rawPayload.specificService)}`);
  }
  if (rawPayload.propertyType) {
    lines.push(`• Property Type: ${sanitizeText(rawPayload.propertyType)}`);
  }

  lines.push(`• Location: ${sanitizeText(rawPayload.location)}`);

  if (rawPayload.preferredDate) {
    lines.push(`• Preferred Date: ${sanitizeText(rawPayload.preferredDate)}`);
  }

  lines.push(`• Requirements: ${sanitizeText(rawPayload.message)}`);

  return lines.join('\n');
}

export function buildWhatsAppEnquiryUrl(rawPayload) {
  const text = formatWhatsAppEnquiryMessage(rawPayload);
  const encoded = encodeURIComponent(text);
  const digits = (BUSINESS_CONFIG.contact.whatsappNumber || '').replace(/[^\d]/g, '');

  return digits
    ? `https://wa.me/${digits}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

/**
 * Validates anti-spam honeypot and builds the WhatsApp redirect URL
 * containing the formatted enquiry details.
 */
export async function submitEnquiry(rawPayload) {
  if (rawPayload.website && rawPayload.website.length > 0) {
    throw new Error('Spam verification triggered. Submission blocked.');
  }

  const whatsappUrl = buildWhatsAppEnquiryUrl(rawPayload);

  return {
    ok: true,
    whatsappUrl,
    message: 'Redirecting to WhatsApp with your enquiry details...',
  };
}
