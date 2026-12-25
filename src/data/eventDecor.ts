export interface EventDecorDetail {
  label: string;
  value: string;
}

export interface EventDecorProduct {
  slug: string;
  name: string;
  shortLine: string;
  description: string;
  image: string;
  alt: string;
  details: EventDecorDetail[];
}

export const EVENT_DECOR_BASE_PATH =
  '/catalog/luxury-wedding/event-decor-table-elements';

export const EVENT_DECOR_ITEMS: EventDecorProduct[] = [
  {
    slug: 'mirror-royale-centrepiece',
    name: 'The Mirror Royale Centrepiece',
    shortLine:
      'Reflective mirror acrylic centrepieces crafted to elevate floral arrangements and luxury tablescapes.',
    description:
      'A stepped two-tier octagonal centrepiece platform combining champagne-gold mirror acrylic plates with a visible flame-polished clear acrylic riser spacer for architectural depth. Its clean reflective surface amplifies soft candlelight and floral arrangements while showcasing crisp laser-cut geometric edges across luxury wedding reception and banquet tables.',
    image: '/images/event-decor-table-elements/mirror-royale-centrepiece.webp',
    alt: 'Stepped two-tier octagonal champagne-gold mirror acrylic centrepiece platform with a visible flame-polished clear acrylic riser spacer on an ivory linen reception table, styled with a compact white rose, orchid, champagne lisianthus, and eucalyptus arrangement alongside three glowing clear-glass votive candles',
    details: [
      { label: 'Finish', value: 'Warm champagne-gold mirror acrylic with flame-polished laser-cut edges' },
      { label: 'Construction', value: 'Stepped two-tier octagonal plates separated by a clear cast-acrylic riser spacer' },
      { label: 'Applications', value: 'Floral centrepiece bases, votive candle styling, wedding receptions & gala tablescapes' },
      { label: 'Customization', value: 'Custom shapes (circular, octagonal, geometric), mirror colours & indicative sizing on enquiry' },
    ],
  },
  {
    slug: 'luminous-edge-led-centrepiece',
    name: 'The Luminous Edge LED Centrepiece',
    shortLine:
      'Custom illuminated acrylic centrepieces that bring elegant lighting and personalised detail to event tables.',
    description:
      'A vertical soft-arched panel of optically clear cast acrylic laser-engraved with intricate botanical floral linework, mounted securely in a milled dark walnut hardwood base housing recessed warm-white LED edge-lighting. Soft illumination travels upward through the acrylic edges and catches cleanly along the engraved grooves, bringing quiet warmth and personalised detail to reception and evening event tables.',
    image: '/images/event-decor-table-elements/luminous-edge-led-centrepiece.webp',
    alt: 'Soft-arched optically clear cast-acrylic vertical centrepiece panel with intricate laser-engraved lotus, peony, and olive-branch linework seated in a dark walnut hardwood base with warm-white edge-lit LED illumination glowing along the engraved lines and polished arch rim on travertine beside a white rose bud vase',
    details: [
      { label: 'Construction', value: 'Edge-lit optically clear cast-acrylic arched panel with smooth flame-polished rim' },
      { label: 'Engraving & Motif', value: 'Precision fine-line laser-engraved botanical floral artwork (custom motifs available)' },
      { label: 'Lighting & Base', value: 'Warm-white recessed LED edge-lighting seated in a milled dark walnut hardwood base' },
      { label: 'Applications', value: 'Evening wedding tables, sweetheart tables, cocktail counters & corporate dinner displays' },
      { label: 'Customization', value: 'Custom engraving artwork, lighting tones, panel silhouettes & base finish options' },
    ],
  },
  {
    slug: 'signature-mirror-table-markers',
    name: 'The Signature Mirror Table Markers',
    shortLine:
      'Custom mirror acrylic table markers designed to coordinate guest seating with refined event styling.',
    description:
      'A coordinated trio of sculptural freestanding table markers blending brushed champagne-gold, asymmetrical warm gold, and soft rose-gold mirror acrylic arches. Raised ivory-white three-dimensional serif digits provide effortless legibility against reflective mirror panels, each anchored securely in a milled clear cast-acrylic slot-in base crafted for wedding receptions, engagement dinners, and formal galas.',
    image: '/images/event-decor-table-elements/signature-mirror-table-markers.webp',
    alt: 'Coordinated trio of freestanding mirror acrylic table markers featuring champagne-gold arched marker 04, taller asymmetrical warm-gold mirror marker 07, and soft rose-gold arched marker 12 with crisp raised ivory-white 3D serif numbers in solid clear cast-acrylic slot-in bases on ivory linen beside glassware and a white rose',
    details: [
      { label: 'Finishes', value: 'Champagne-gold, warm gold & soft rose-gold mirror acrylic (silver mirror also available)' },
      { label: 'Numbering & Type', value: 'Crisp laser-cut raised 3D ivory-white serif table numbers for clear legibility' },
      { label: 'Support Structure', value: 'Precision-milled solid clear cast-acrylic rectangular slot-in freestanding bases' },
      { label: 'Applications', value: 'Coordinated seating sets for wedding receptions, engagements, corporate dinners & galas' },
      { label: 'Customization', value: 'Custom silhouettes, mirror shades, typography styles, numbering sequences & table labels' },
    ],
  },
  {
    slug: 'atelier-acrylic-display-collection',
    name: 'The Atelier Acrylic Display Collection',
    shortLine:
      'Custom acrylic display elements and sculptural risers designed for distinctive event styling and premium presentations.',
    description:
      'A curated, multi-height architectural ensemble crafted from satin frosted ivory acrylic, warm champagne-tinted translucent acrylic, and diamond-polished crystal-clear cast acrylic. Combining a cylindrical pedestal, flame-bent bridge riser, solid optical block, slotted half-arch backdrop stand, and layered circular disc riser, this versatile collection elevates dessert tables, favour displays, reception styling, and branded showcases.',
    image: '/images/event-decor-table-elements/atelier-acrylic-display-collection.webp',
    alt: 'Five-piece coordinated acrylic event display collection featuring a tall satin frosted ivory cylindrical pedestal with ceramic sphere, a warm champagne-tinted U-shaped bridge riser, a solid crystal-clear optical acrylic block riser, a frosted ivory half-arch panel in a slotted clear base, and a layered clear-and-champagne circular disc riser on travertine',
    details: [
      { label: 'Construction', value: 'Layered, flame-bent & solid precision laser-cut cast-acrylic display forms' },
      { label: 'Heights & Shapes', value: 'Varied heights combining cylindrical pedestal, bridge riser, solid block, arch stand & disc' },
      { label: 'Material Finishes', value: 'Crystal-clear optical, satin frosted ivory & warm champagne-tinted acrylic' },
      { label: 'Applications', value: 'Dessert & cake styling, favour displays, welcome tables, floral vignettes & branded showcases' },
      { label: 'Customization', value: 'Custom piece counts, tints, dimensions, etched motifs & subtle branding options' },
    ],
  },
];

export function getEventDecorUrl(slug: string): string {
  return `${EVENT_DECOR_BASE_PATH}?design=${encodeURIComponent(slug)}`;
}

export function getEventDecorBySlug(
  slug: string | null | undefined
): EventDecorProduct | null {
  if (!slug) return null;
  return EVENT_DECOR_ITEMS.find((item) => item.slug === slug) || null;
}
