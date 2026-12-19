export type GalleryCategory = 'All' | 'Residential' | 'Commercial';

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Residential' | 'Commercial';
  profileRef: string;
  note: string;
  image?: string;
  alt: string;
  kind: 'photo' | 'material-study';
  accentHex: string;
  illustration?: 'box-profile' | 'eurotile' | 'roman-tile' | 'versatile' | 'corrugated' | 'decra';
}

/**
 * Framed honestly as roofing inspiration & material studies until real
 * Brian Agencies completed project photos are provided by the owner.
 * TODO(owner): replace with verified Kisumu / Kenya installation photos.
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'project-maroon-tile-install',
    title: 'Maroon multi-hip roof installation',
    category: 'Residential',
    profileRef: 'Eurotile finish reference',
    note: 'Real site build showing multi-hipped maroon tile sheets, matched ridge caps, and clean white fascia boards on dressed stone walls.',
    image: '/assets/images/32838acdd18618012907538d2b3eae4b92db05908cbc604cedbd740b98fd609a_2fa11150.webp',
    alt: 'Kenyan stone bungalow fitted with a multi-hipped maroon metal tile roof during construction',
    kind: 'photo',
    accentHex: '#8c3d4b',
  },
  {
    id: 'project-maroon-garden-home',
    title: 'Completed bungalow with landscaped yard',
    category: 'Residential',
    profileRef: 'Eurotile finish reference',
    note: 'Finished residential masonry house featuring a pitched maroon tile roof, white colonnade porch, and matching hip ridges.',
    image: '/assets/images/5a2d26b8859c865a2100ae1a62bc0afb37a30010fda96e977ecdd70284b724b8_13210b3f.webp',
    alt: 'Finished Kenyan stone bungalow with a maroon tile roof and manicured green lawn',
    kind: 'photo',
    accentHex: '#8c3d4b',
  },
  {
    id: 'project-brown-tile-plaster',
    title: 'Modern plastered home in brown tile',
    category: 'Residential',
    profileRef: 'Roman Tile finish reference',
    note: 'Daylight residential build combining muted neutral plaster, black-framed windows, and warm brown stepped tile sheets.',
    image: '/assets/images/18aae3b1dac28ad410fb2785f0798a4f6db122520e0bdfa72d4e57380ec91758_dd78c490.webp',
    alt: 'Modern plastered bungalow with a brown stepped metal tile roof in daylight',
    kind: 'photo',
    accentHex: '#6e5249',
  },
  {
    id: 'project-charcoal-tile-install',
    title: 'Charcoal tile installation on stone build',
    category: 'Residential',
    profileRef: 'Versatile / Roman Tile reference',
    note: 'Active residential roofing build in matte charcoal showing clean multi-hip ridge alignment and fascia finishing.',
    image: '/assets/images/94021773bea374d33058f279ac24f1349273cb1062c672df0e2494533a66d5b6_4bb63c80.webp',
    alt: 'Residential stone bungalow during matte charcoal metal tile roof installation',
    kind: 'photo',
    accentHex: '#2f3235',
  },
  {
    id: 'project-slate-hipped-roof',
    title: 'Dark slate hipped roof installation',
    category: 'Residential',
    profileRef: 'Roman Tile installation reference',
    note: 'On-site installation detailing rounded hip caps and dark slate tile rows over pale dressed masonry walls.',
    image: '/assets/images/226a48424b2ab72482afdcabbb710b1c8c19cf895499626bb85c4e56a161a762_8b3816de.webp',
    alt: 'Installer working along the hip ridge of a dark slate tiled roof on a stone bungalow',
    kind: 'photo',
    accentHex: '#353c45',
  },
  {
    id: 'production-corrugated-line',
    title: 'Corrugated sheet roll-forming line',
    category: 'Commercial',
    profileRef: 'Corrugated Matte production reference',
    note: 'Factory roll-forming process inspecting charcoal matte sinusoidal roofing sheets prior to bundling and dispatch.',
    image: '/assets/images/d34ffb3e6c1a568ab425d1191b1a84ff08238c2f097b394a81ca52f88e0ac2fb_26b767fe.webp',
    alt: 'Two workers in yellow hard hats inspecting charcoal matte corrugated roofing sheets on a roll-forming line',
    kind: 'photo',
    accentHex: '#4b5054',
  },
];
