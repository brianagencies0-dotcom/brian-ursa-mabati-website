import { SITE } from '../data/site';

export interface EnquiryFormData {
  projectType: 'Residential' | 'Commercial' | 'Renovation' | 'Other' | '';
  productName: string;
  productSlug: string;
  quantityNote: string;
  location: string;
  fullName: string;
  phone: string;
  notes: string;
}

export interface ValidationErrors {
  projectType?: string;
  productName?: string;
  location?: string;
  fullName?: string;
  phone?: string;
}

export function buildGeneralWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage?.trim() ||
    'Hello Brian Agencies, I would like to request a quotation for URSA Mabati roofing.';
  return `${SITE.whatsappBase}?text=${encodeURIComponent(message)}`;
}

export function buildEnquiryMessage(data: EnquiryFormData): string {
  const lines = [
    'Hello Brian Agencies, I would like to request a roofing quotation.',
    '',
    `Project type: ${data.projectType || 'Not specified'}`,
    `Roofing profile: ${data.productName || 'Need recommendation'}`,
  ];

  if (data.quantityNote.trim()) {
    lines.push(`Estimated size / sheets: ${data.quantityNote.trim()}`);
  }
  lines.push(`Location: ${data.location.trim()}`);
  lines.push(`Name: ${data.fullName.trim()}`);
  lines.push(`Phone: ${data.phone.trim()}`);

  if (data.notes.trim()) {
    lines.push(`Additional notes: ${data.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildEnquiryWhatsAppUrl(data: EnquiryFormData): string {
  return `${SITE.whatsappBase}?text=${encodeURIComponent(buildEnquiryMessage(data))}`;
}

export function validateStep(step: 1 | 2 | 3, data: EnquiryFormData): ValidationErrors {
  const errors: ValidationErrors = {};

  if (step === 1) {
    if (!data.projectType) {
      errors.projectType = 'Select a project type to continue.';
    }
    if (data.location.trim().length < 2) {
      errors.location = 'Enter the town or estate for delivery.';
    }
  }

  if (step === 2) {
    if (!data.productName.trim()) {
      errors.productName = 'Choose a profile or select "Help me choose".';
    }
  }

  if (step === 3) {
    if (data.fullName.trim().length < 2) {
      errors.fullName = 'Enter your name so we know who to address.';
    }
    const digits = data.phone.replace(/[^\d]/g, '');
    if (digits.length < 9 || digits.length > 15) {
      errors.phone = 'Enter a valid phone number (e.g. 0741 776 468).';
    }
  }

  return errors;
}

export function validateAllEnquiryFields(data: EnquiryFormData): ValidationErrors {
  return {
    ...validateStep(1, data),
    ...validateStep(2, data),
    ...validateStep(3, data),
  };
}
