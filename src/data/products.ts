export type ProductUseTag = 'Residential' | 'Commercial' | 'Modern' | 'Traditional';

export type ProfileIllustration =
  | 'box-profile'
  | 'eurotile'
  | 'roman-tile'
  | 'versatile'
  | 'corrugated'
  | 'decra'
  | 'accessories';

export interface ProductCategory {
  slug: string;
  name: string;
  shortName: string;
  accentHex: string;
  accentLabel: string;
  tagline: string;
  description: string;
  bestFor: ProductUseTag[];
  appearance: string;
  typicalUse: string;
  profileShape: string;
  popular?: boolean;
  image?: string;
  imageAlt: string;
  illustration: ProfileIllustration;
}

/**
 * Facts strictly scoped to profile appearance, typical use, and category identity.
 * TODO(owner): add official URSA gauge, width, coating, and warranty data once confirmed.
 */
export const PRODUCTS: ProductCategory[] = [
  {
    slug: 'box-profile',
    name: 'Box Profile',
    shortName: 'Box Profile',
    accentHex: '#1e4a78',
    accentLabel: 'Blue glossy finish reference',
    tagline: 'Clean trapezoidal ribs built for sharp modern rooflines.',
    description:
      'A straight-ribbed sheet favoured across residential homes, schools, warehouses, and commercial canopies where crisp architectural lines matter.',
    bestFor: ['Residential', 'Commercial', 'Modern'],
    appearance: 'Deep flat-topped trapezoidal ribs with wide drainage channels.',
    typicalUse: 'Modern bungalows, flats, offices, go-downs, and perimeter structures.',
    profileShape: 'Trapezoidal straight rib',
    popular: true,
    image: '/assets/images/d07b01bc7b6e61f8244e3c66d258c6b7d5d5ec4a3cc20eccec664eac53691beb_988a8017.webp',
    imageAlt: 'Stack of glossy blue trapezoidal URSA Mabati box-profile steel roofing sheets on a white studio background',
    illustration: 'box-profile',
  },
  {
    slug: 'eurotile',
    name: 'Eurotile',
    shortName: 'Eurotile',
    accentHex: '#8c3d4b',
    accentLabel: 'Maroon matte finish reference',
    tagline: 'Stepped arched profile with the warmth of classic clay tile.',
    description:
      'Moulded to echo traditional Mediterranean and Kenyan residential tile roofs while installing as lightweight interlocking sheets.',
    bestFor: ['Residential', 'Traditional'],
    appearance: 'Bold curved arches with horizontal stepped tile lines.',
    typicalUse: 'Family homes, bungalows, townhouses, and hospitality buildings.',
    profileShape: 'Stepped arched tile',
    popular: true,
    image: '/assets/images/b990c08d8aa8133b944bf4e0ddf99280545258d1a572766fadf50dece44a58dc_79989915.webp',
    imageAlt: 'Maroon matte textured URSA Mabati Eurotile stepped arched roofing sheet on a white studio background',
    illustration: 'eurotile',
  },
  {
    slug: 'roman-tile',
    name: 'Roman Tile',
    shortName: 'Roman Tile',
    accentHex: '#303437',
    accentLabel: 'Matte charcoal finish reference',
    tagline: 'Balanced deep-wave curve for understated contemporary homes.',
    description:
      'Combines smooth rounded waves with clean shadow lines for a refined residential roof finish that pairs well with stone and plaster facades.',
    bestFor: ['Residential', 'Modern', 'Traditional'],
    appearance: 'Uniform deep wave with pronounced horizontal tile steps.',
    typicalUse: 'Suburban villas, pitched family houses, and estate developments.',
    profileShape: 'Deep curved wave',
    popular: true,
    image: '/assets/images/872a0bf9d1a4fac4dfafc6b974cf52a33e671dd9bf1851877c9f97657b98c4ff_261eb96e.webp',
    imageAlt: 'Matte black charcoal URSA Mabati Roman Tile deep-wave curved metal roofing sheet on a white studio background',
    illustration: 'roman-tile',
  },
  {
    slug: 'versatile',
    name: 'Versatile',
    shortName: 'Versatile',
    accentHex: '#2e3135',
    accentLabel: 'Matte black finish reference',
    tagline: 'Crisp tiled silhouette designed to suit varied roof pitches.',
    description:
      'Offers the visual rhythm of individual roof tiles across wide sheets, reducing visual clutter on multi-gable residential roofs.',
    bestFor: ['Residential', 'Modern'],
    appearance: 'Distinctive angular stepped tile flutes across each run.',
    typicalUse: 'Multi-hipped homes, maisonettes, and modern residential blocks.',
    profileShape: 'Stepped angular tile',
    popular: true,
    image: '/assets/images/f568133ca986c9cfd9da70efc9d1f80caa3e5c42db92e0a5cdeafaa2173fd6ee_91cc04f5.webp',
    imageAlt: 'Matte black URSA Mabati Versatile stepped tile-profile steel roofing sheet on a white studio background',
    illustration: 'versatile',
  },
  {
    slug: 'corrugated',
    name: 'Corrugated Sheets',
    shortName: 'Corrugated',
    accentHex: '#4b5054',
    accentLabel: 'Charcoal matte finish reference',
    tagline: 'Classic sinusoidal sheet trusted for practical utility builds.',
    description:
      'The familiar rounded-wave roofing profile suited for straightforward timber framing, extensions, agricultural structures, and budget-conscious builds.',
    bestFor: ['Residential', 'Commercial', 'Traditional'],
    appearance: 'Even, continuous shallow sinusoidal waves edge to edge.',
    typicalUse: 'Rental units, rural homes, farm stores, workshops, and extensions.',
    profileShape: 'Sinusoidal wave',
    image: '/assets/images/cd0db2314fe00334d2a6a97492ca1106510457cb564f3dbc8652089c5b5de738_f36e297c.webp',
    imageAlt: 'Stack of charcoal matte textured URSA Mabati corrugated sinusoidal roofing sheets on a white studio background',
    illustration: 'corrugated',
  },
  {
    slug: 'decra',
    name: 'Decra Stone-Coated',
    shortName: 'Decra',
    accentHex: '#2f3133',
    accentLabel: 'Black stone-coated finish',
    tagline: 'Textured stone-chip panels for quiet, grounded kerb appeal.',
    description:
      'Compact modular panels finished with natural-look stone granules for a matte, non-reflective roof surface on custom homes.',
    bestFor: ['Residential', 'Traditional', 'Modern'],
    appearance: 'Matte granular stone-coated finish in compact tile courses.',
    typicalUse: 'Custom residences, lodges, and architectural refurbishments.',
    profileShape: 'Modular stone-coated panel',
    popular: true,
    image: '/assets/images/9787dcca672c84efccae7054aa43668870f08db286a17ca94910650ff8141ce4_e1d9e029.webp',
    imageAlt: 'Black granular stone-coated modular Decra roofing tile panel on a white studio background',
    illustration: 'decra',
  },
  {
    slug: 'accessories',
    name: 'Ridges & Accessories',
    shortName: 'Accessories',
    accentHex: '#933c32',
    accentLabel: 'Maroon, terracotta & charcoal trims',
    tagline: 'Matching ridges, valleys, and flashings to seal the roof.',
    description:
      'Finishing components ordered alongside your main sheets so hips, ridges, gables, and wall junctions match cleanly in profile and colour.',
    bestFor: ['Residential', 'Commercial'],
    appearance: 'Formed steel trims matched to your selected roofing sheet colour.',
    typicalUse: 'Ridge caps, hip caps, valley gutters, bargeboards, and flashings.',
    profileShape: 'Bent steel trim profiles',
    image: '/assets/images/d2cbefb70fb12a9eca8c1e7ff2aabb3e015b5e67abda5ca7e995bc8132dc0a0a_364f75f8.webp',
    imageAlt: 'Three textured URSA Mabati ridge caps in maroon, terracotta red, and charcoal black on a white studio background',
    illustration: 'accessories',
  },
];

export const POPULAR_PRODUCTS = PRODUCTS.filter((product) => product.popular);

export function getProductBySlug(slug: string | null): ProductCategory | undefined {
  if (!slug) return undefined;
  return PRODUCTS.find((product) => product.slug === slug);
}
