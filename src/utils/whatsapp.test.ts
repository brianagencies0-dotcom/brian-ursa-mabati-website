import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEnquiryMessage,
  buildEnquiryWhatsAppUrl,
  buildGeneralWhatsAppUrl,
  validateAllEnquiryFields,
  validateStep,
} from './whatsapp';
import { MAX_COMPARE_ITEMS, toggleCompareSelection } from './compare';

test('buildGeneralWhatsAppUrl targets Brian Agencies number with encoded message', () => {
  const url = buildGeneralWhatsAppUrl('Quote for Box Profile');
  assert.ok(url.startsWith('https://wa.me/254741776468?text='));
  assert.ok(url.includes('Quote%20for%20Box%20Profile'));
});

test('buildEnquiryMessage preserves all required fields in structured WhatsApp text', () => {
  const msg = buildEnquiryMessage({
    projectType: 'Residential',
    productName: 'Eurotile',
    productSlug: 'eurotile',
    quantityNote: '180 square metres',
    location: 'Milimani, Kisumu',
    fullName: 'Grace Otieno',
    phone: '0712345678',
    notes: 'Brick red preferred',
  });
  assert.match(msg, /Project type: Residential/);
  assert.match(msg, /Roofing profile: Eurotile/);
  assert.match(msg, /Location: Milimani, Kisumu/);
  assert.match(msg, /Name: Grace Otieno/);
  assert.match(msg, /Phone: 0712345678/);
  assert.match(msg, /Additional notes: Brick red preferred/);
  assert.ok(buildEnquiryWhatsAppUrl({
    projectType: 'Residential',
    productName: 'Eurotile',
    productSlug: 'eurotile',
    quantityNote: '',
    location: 'Kisumu',
    fullName: 'Grace',
    phone: '0712345678',
    notes: '',
  }).startsWith('https://wa.me/254741776468?text='));
});

test('validateStep rejects missing required inputs per step', () => {
  const empty = {
    projectType: '' as const,
    productName: '',
    productSlug: '',
    quantityNote: '',
    location: '',
    fullName: '',
    phone: '123',
    notes: '',
  };

  assert.ok(validateStep(1, empty).projectType);
  assert.ok(validateStep(1, empty).location);
  assert.ok(validateStep(2, empty).productName);
  assert.ok(validateStep(3, empty).fullName);
  assert.ok(validateStep(3, empty).phone);

  const valid = {
    projectType: 'Commercial' as const,
    productName: 'Box Profile',
    productSlug: 'box-profile',
    quantityNote: '',
    location: 'Kondele, Kisumu',
    fullName: 'Samuel Omondi',
    phone: '+254 741 776 468',
    notes: '',
  };
  assert.deepEqual(validateAllEnquiryFields(valid), {});
});

test('toggleCompareSelection caps comparison list at 3 items and allows deselect', () => {
  let list: string[] = [];
  list = toggleCompareSelection(list, 'box-profile');
  list = toggleCompareSelection(list, 'eurotile');
  list = toggleCompareSelection(list, 'roman-tile');
  assert.equal(list.length, MAX_COMPARE_ITEMS);

  // Adding a 4th replaces the oldest
  list = toggleCompareSelection(list, 'versatile');
  assert.deepEqual(list, ['eurotile', 'roman-tile', 'versatile']);

  // Clicking an active item removes it
  list = toggleCompareSelection(list, 'roman-tile');
  assert.deepEqual(list, ['eurotile', 'versatile']);
});
