import { COMPANY } from '@/data/company';

export interface WhatsAppEnquiryParams {
  vehicleName?: string;
  category?: string;
  pickupCity?: string;
  deliveryCity?: string;
  cargoType?: string;
  cargoWeight?: string;
  customerName?: string;
  customerMobile?: string;
  notes?: string;
  sourcePage?: string;
}

export function buildWhatsAppUrl(params: WhatsAppEnquiryParams = {}): string {
  const lines: string[] = [
    `Hello ${COMPANY.shortName} Team,`,
    'I would like to request a transportation quote:',
  ];

  if (params.vehicleName) lines.push(`• Vehicle: ${params.vehicleName}`);
  if (params.category) lines.push(`• Category: ${params.category}`);
  if (params.pickupCity) lines.push(`• Pickup Location: ${params.pickupCity}`);
  if (params.deliveryCity) lines.push(`• Delivery Location: ${params.deliveryCity}`);
  if (params.cargoType) lines.push(`• Cargo Type: ${params.cargoType}`);
  if (params.cargoWeight) lines.push(`• Approx. Cargo Weight: ${params.cargoWeight}`);
  if (params.customerName) lines.push(`• Contact Name: ${params.customerName}`);
  if (params.customerMobile) lines.push(`• Mobile: ${params.customerMobile}`);
  if (params.notes) lines.push(`• Additional Notes: ${params.notes}`);
  if (params.sourcePage) lines.push(`• Reference: ${params.sourcePage}`);

  if (lines.length === 2) {
    lines.push('• Requirement: Commercial truck / tempo booking enquiry');
  }

  const text = encodeURIComponent(lines.join('\n'));
  const phone = COMPANY.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${phone}?text=${text}`;
}
