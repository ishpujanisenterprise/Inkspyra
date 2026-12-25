export interface CeremonialTrayDetail {
  label: string;
  value: string;
}

export interface CeremonialTrayProduct {
  slug: string;
  name: string;
  shortLine: string;
  description: string;
  image: string;
  alt: string;
  details: CeremonialTrayDetail[];
}

export const CEREMONIAL_TRAYS_BASE_PATH =
  '/catalog/luxury-wedding/ceremonial-trays-platters';

export const CEREMONIAL_TRAYS: CeremonialTrayProduct[] = [
  {
    slug: 'royal-heritage-trousseau-tray',
    name: 'Royal Heritage Trousseau Tray',
    shortLine: 'Large burgundy velvet trousseau tray with antique-gold beaded trim and brass side handles.',
    description:
      'A stately rectangular trousseau presentation tray crafted to display bridal sarees, lehengas, heirloom fabrics, jewellery boxes, and family gifts. Finished in deep burgundy silk velvet with raised tailored walls, antique-gold beaded rim detailing, and sturdy brushed antique-brass loop carry handles, it brings timeless Indian wedding grandeur to trousseau and shagun presentations.',
    image: '/images/ceremonial-trays-platters/royal-heritage-trousseau-tray.webp',
    alt: 'Large deep burgundy silk-velvet rectangular bridal trousseau tray with antique-gold beaded rim trim and brushed antique-brass side carry handles, presenting a folded ivory-and-gold Banarasi silk saree, matching burgundy velvet jewellery box with gold trim, cream-gold raw silk potli, and single ivory rose on pale travertine',
    details: [
      { label: 'Shape & Scale', value: 'Large rectangular deep-walled presentation tray (customizable dimensions)' },
      { label: 'Material & Finish', value: 'Rigid MDF / wood base wrapped and lined in deep burgundy silk velvet' },
      { label: 'Rim & Handles', value: 'Raised velvet-lined walls with antique-gold beaded trim & brushed-brass loop handles' },
      { label: 'Ceremonial Use', value: 'Bridal saree, lehenga, jewellery box, potli & family trousseau presentation' },
      { label: 'Customization', value: 'Available in different sizes, velvet shades, border trims, and optional clear acrylic cover' },
    ],
  },
  {
    slug: 'ivory-pearl-engagement-platter',
    name: 'Ivory Pearl Engagement Platter',
    shortLine: 'Round pearl-bordered acrylic engagement platter with dual velvet ring cushions and floral crescent.',
    description:
      'An elegant circular engagement and Roka ring platter pairing a pearl-sheen warm ivory cast-acrylic base with a brushed champagne-gold raised rim and a continuous hand-set inner pearl border. Two fluted ivory-velvet ring cushions with champagne-gold collars anchor the center for ring exchange ceremonies, softened by a delicate crescent of ivory spray roses, baby’s breath, and eucalyptus.',
    image: '/images/ceremonial-trays-platters/ivory-pearl-engagement-platter.webp',
    alt: 'Medium round ivory pearl-sheen acrylic engagement ring platter with brushed champagne-gold raised rim and continuous inner row of ivory pearls, featuring two fluted ivory-velvet ring cushions holding a gold solitaire ring and brushed-gold band, accented by three ivory spray roses, baby’s breath, and eucalyptus along the lower-left rim on travertine',
    details: [
      { label: 'Shape & Scale', value: 'Medium circular platter (available in different diameters on enquiry)' },
      { label: 'Material & Finish', value: 'Pearl-sheen warm ivory acrylic / resin-inspired base with brushed champagne-gold rim' },
      { label: 'Ring Presentation', value: 'Dual fluted ivory-velvet ring cushions with brushed-gold collars' },
      { label: 'Decorative Detail', value: 'Continuous inner pearl border with understated ivory floral & foliage accent' },
      { label: 'Customization', value: 'Optional personalised couple initials, custom floral palettes, and ring holder styles' },
    ],
  },
  {
    slug: 'emerald-royale-acrylic-ceremony-tray',
    name: 'Emerald Royale Acrylic Ceremony Tray',
    shortLine: 'Hexagonal layered emerald and clear cast-acrylic tray with champagne-gold inner border.',
    description:
      'A bold, architectural hexagonal ceremony tray highlighting precision layered cast-acrylic fabrication. A glossy deep emerald-green acrylic floor sits beneath thick, crystal-clear flame-polished raised walls with integrated oval cut-out carry grips and a slim brushed champagne-gold inner border inlay — ideal for modern shagun envelopes, velvet ring boxes, and curated wedding gifting.',
    image: '/images/ceremonial-trays-platters/emerald-royale-acrylic-ceremony-tray.webp',
    alt: 'Medium hexagonal layered deep emerald-green and crystal-clear cast-acrylic ceremony tray with flame-polished raised walls, oval cut-out side grips, and brushed champagne-gold inner hexagonal inlay, holding blank ivory-cream and gold silk shagun envelopes, a matte emerald velvet ring box, and a white orchid beside a brass accent bar on travertine',
    details: [
      { label: 'Shape & Scale', value: 'Medium hexagonal 6-sided geometric tray (customizable dimensions)' },
      { label: 'Material & Finish', value: 'Solid emerald-green cast acrylic base with thick clear flame-polished acrylic walls' },
      { label: 'Border & Grips', value: 'Brushed champagne-gold inner geometric inlay & integrated oval cut-out side grips' },
      { label: 'Ceremonial Use', value: 'Shagun envelopes, ring boxes, jewellery & contemporary wedding gifting' },
      { label: 'Customization', value: 'Custom acrylic shades, engraved initials or names, mirror inlays, and sizing' },
    ],
  },
  {
    slug: 'marigold-celebration-ritual-thali',
    name: 'Marigold Celebration Ritual Thali',
    shortLine: 'Compact scalloped saffron ritual thali with hammered brass katoris, diya, and marigold crescent.',
    description:
      'A vibrant, compact scalloped-edge round ritual thali thoughtfully composed for Haldi, Mehendi, tilak, and traditional wedding ceremonies. Its warm matte saffron-marigold painted wood/MDF base is framed by a subtle brushed-gold scalloped rim, paired with three hammered antique-brass katoris for haldi, roli kumkum, and akshat rice, a matching brass oil diya, and a restrained fresh marigold crescent.',
    image: '/images/ceremonial-trays-platters/marigold-celebration-ritual-thali.webp',
    alt: 'Compact scalloped-edge round matte saffron-marigold wooden ritual thali with brushed-gold rim trim, three hammered antique-brass katoris filled with turmeric powder, red roli kumkum, and raw akshat rice, a lit hammered-brass oil diya, and a crescent of fresh yellow and orange marigold blossoms along the left inner rim on travertine',
    details: [
      { label: 'Shape & Scale', value: 'Compact lotus-scalloped round ritual thali (customizable diameters)' },
      { label: 'Material & Finish', value: 'Painted matte saffron-marigold MDF / wood base with brushed-gold scalloped rim' },
      { label: 'Ritual Accessories', value: 'Three hammered antique-brass katoris & matching traditional brass oil diya' },
      { label: 'Ceremonial Use', value: 'Haldi, Mehendi, tilak, pooja & auspicious Indian wedding gifting rituals' },
      { label: 'Customization', value: 'Available in custom colourways, painted finishes, bowl counts, and rim detailing' },
    ],
  },
];

export function getCeremonialTrayUrl(slug: string): string {
  return `${CEREMONIAL_TRAYS_BASE_PATH}?design=${encodeURIComponent(slug)}`;
}

export function getCeremonialTrayBySlug(
  slug: string | null | undefined
): CeremonialTrayProduct | null {
  if (!slug) return null;
  return CEREMONIAL_TRAYS.find((item) => item.slug === slug) || null;
}
