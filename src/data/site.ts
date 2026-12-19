export const SITE = {
  name: 'Brian Agencies',
  legalNote: 'Independent URSA Mabati Sales Representative',
  leadRep: 'Brian',
  leadRepRole: 'Lead Sales Representative',
  city: 'Kisumu',
  county: 'Kisumu County',
  country: 'Kenya',
  phoneDisplay: '+254 741 776 468',
  phoneHref: 'tel:+254741776468',
  whatsappNumber: '254741776468',
  whatsappBase: 'https://wa.me/254741776468',
  heroImageLight: '/images/kenya-roofing-hero.jpg',
  heroImageDark: '/images/kenya-roofing-hero.jpg',
  logo: '/logo.png',
  // Kisumu CBD general coordinates — TODO(owner): replace with exact yard or office pin
  mapCoords: {
    lat: -0.0917,
    lng: 34.768,
  },
} as const;

export const NAV_LINKS = [
  { label: 'Products', to: '/products' },
  { label: 'Company', to: '/about' },
  { label: 'Gallery', to: '/projects' },
  { label: 'Contact', to: '/contact' },
] as const;

export const FACT_STRIP = [
  {
    value: '7+',
    numericTarget: 7,
    suffix: '+',
    label: 'Years in roofing sales',
    detail: 'Supporting homeowners, fundis, and contractors',
  },
  {
    value: '7',
    numericTarget: 7,
    suffix: '',
    label: 'Roofing categories',
    detail: 'Sheets, tiles, and colour-matched ridges',
  },
  {
    value: 'Kisumu',
    label: 'Regional base',
    detail: 'Handling enquiries across Kenya',
  },
  {
    value: 'Free',
    label: 'Local delivery',
    detail: 'Kisumu and surrounding areas',
  },
] as const;

export const ENQUIRY_STEPS = [
  {
    number: '01',
    title: 'Share project details',
    body: 'Send your building type, town or estate, and roof dimensions or drawings if you have them ready.',
  },
  {
    number: '02',
    title: 'Match the right profile',
    body: 'Our sales desk helps compare sheet profiles, finishes, and matching ridges for your structure.',
  },
  {
    number: '03',
    title: 'Receive a quotation',
    body: 'We send current pricing directly on WhatsApp and confirm delivery options before you order.',
  },
] as const;

export const COMPANY_OPERATIONS = [
  {
    index: '01',
    title: 'Specification support',
    body: 'Clear explanations of URSA Mabati sheet profiles, architectural finishes, and matching ridge systems before timber framing starts.',
  },
  {
    index: '02',
    title: 'Quotation desk',
    body: 'Structured, readable quotations prepared from your roof plan, sheet count, preferred colour, and delivery county.',
  },
  {
    index: '03',
    title: 'Dispatch coordination',
    body: 'Free delivery across Kisumu and surrounding areas, with transport arrangements confirmed for projects in other counties.',
  },
  {
    index: '04',
    title: 'After-enquiry follow-through',
    body: 'Consistent accountability from first WhatsApp message through order confirmation and delivery arrival on site.',
  },
] as const;

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', to: '/privacy' },
  { label: 'Terms of Service', to: '/terms' },
] as const;

export const FAQ_ITEMS = [
  {
    id: 'pricing',
    question: 'Why are sheet prices not listed on the website?',
    answer:
      'Roofing steel prices shift with material costs, profile selection, and order quantities. Send your project details to our sales desk on WhatsApp and we will share current pricing based on what your build requires.',
  },
  {
    id: 'delivery',
    question: 'How does delivery work inside and outside Kisumu?',
    answer:
      'Orders delivered within Kisumu and surrounding areas qualify for free delivery. For projects in other counties across Kenya, we confirm dispatch options and transport arrangements as part of your quotation.',
  },
  {
    id: 'quotation',
    question: 'What details should we include for an accurate quotation?',
    answer:
      'Include your preferred profile (or ask our team to recommend one), whether the build is residential or commercial, the delivery town, and your roof measurements or fundi sheet count if ready.',
  },
  {
    id: 'choosing',
    question: 'Can your team help choose between profiles?',
    answer:
      'Yes. Compare up to three profiles side by side on this page, then message our WhatsApp sales desk with photos or plans. We walk you through appearance, common uses, and matching ridges.',
  },
  {
    id: 'relationship',
    question: 'Is Brian Agencies the manufacturer?',
    answer:
      'No. Brian Agencies is an independent URSA Mabati sales representative based in Kisumu. We provide product information, quotation support, ordering assistance, and customer follow-up.',
  },
  {
    id: 'timeline',
    question: 'When can we expect a reply after sending an enquiry?',
    answer:
      'Enquiries open directly in WhatsApp so they reach our sales desk immediately. Send your message there and our team responds during business hours with next steps and current availability.',
  },
] as const;
