export interface DeskAccessoryDetail {
  label: string;
  value: string;
}

export interface DeskAccessoryProduct {
  slug: string;
  name: string;
  shortLine: string;
  description: string;
  image: string;
  alt: string;
  details: DeskAccessoryDetail[];
}

export const DESK_ACCESSORIES_BASE_PATH =
  '/catalog/corporate-gifting/personalised-desk-accessories';

export const DESK_ACCESSORIES_ITEMS: DeskAccessoryProduct[] = [
  {
    slug: 'walnut-charcoal-executive-desk-organiser',
    name: 'Walnut & Charcoal Executive Desk Organiser',
    shortLine:
      'Stepped multi-compartment desk organiser pairing walnut-finish walls, charcoal accents, brass-tone trim, and a pull-out drawer.',
    description:
      'A substantial angled-profile desktop organiser designed to keep daily executive essentials neatly structured within one calm, authoritative footprint. Tall stepped rear bays hold notebooks and envelopes upright, while the mid-tier combines a gold-trimmed twin pen caddy with an angled backrest slot for a smartphone. Up front, a notched note/card pocket, a divided shallow tray for clips, sticky notes, and a compact stapler, and a full-width lower pull-out drawer streamline busy leadership desks.',
    image: '/images/personalised-desk-accessories/walnut-charcoal-executive-desk-organiser.webp',
    alt: 'Stepped angled-side walnut-finish executive desk organiser with matte charcoal interior panels and brushed champagne-gold trim on a stitched brown leather desk pad, featuring tall rear slots holding envelopes and a bound notebook, a twin pen caddy with four pens, an angled smartphone stand rest, a notched front card pocket, a divided tray with paperclips, mini stapler, and sticky notes, and a full-width pull-out lower drawer',
    details: [
      {
        label: 'Design Highlights',
        value: 'Sloped architectural side walls, dual rear bays, twin gold-rimmed pen caddy, notched card/note pocket, angled phone backrest, sectioned accessory tray & smooth lower drawer',
      },
      {
        label: 'Materials & Finish',
        value: 'Rich dark walnut wood-finish construction paired with matte charcoal panel inserts and restrained brushed champagne-gold edge trims and drawer pull',
      },
      {
        label: 'Functional Benefits',
        value: 'Consolidates upright mail, notebooks, pens, phone, clips, cards, and small desk tools into one structured station to reduce surface clutter',
      },
      {
        label: 'Suitable Use Cases',
        value: 'Executive office desks, director cabins, managerial workspaces, home studies & senior corporate gifting programmes',
      },
      {
        label: 'Customisation Options',
        value: 'Optional logo engraving, personalised metallic or acrylic nameplate additions, custom wood-finish tones, colour palettes, layout adjustments & bulk corporate runs on enquiry',
      },
    ],
  },
  {
    slug: 'layered-acrylic-executive-desk-nameplate',
    name: 'Layered Acrylic Executive Desk Nameplate',
    shortLine:
      'Architectural dual-layer clear and frosted acrylic-style nameplate anchored on a chamfered matte black base.',
    description:
      'Crafted to bring understated distinction to executive cabins and reception counters, this horizontal desk nameplate layers a thick, polished crystal-clear front plate over a slightly taller translucent frosted-white back panel. A warm champagne-gold metallic accent strip runs along the lower edge where both layers seat cleanly inside a bevel-chamfered matte black base. Shown here with sample leadership lettering, the display face is prepared for clean custom names, designations, and corporate identity.',
    image: '/images/personalised-desk-accessories/layered-acrylic-executive-desk-nameplate.webp',
    alt: 'Wide architectural executive desk nameplate on a stitched dark-brown leather desk pad beside a leather notebook and brass pen, pairing a thick crystal-clear acrylic-style front layer over a slightly taller frosted-white back panel with a warm champagne-gold bottom accent strip seated in a bevel-chamfered matte black base, displaying sample text VIKRAM SEN and EXECUTIVE DIRECTOR',
    details: [
      {
        label: 'Design Highlights',
        value: 'Offset dual-layer silhouette creating subtle dimensional depth, polished perimeter edges, horizontal champagne-gold accent band & clean minimalist typography zone',
      },
      {
        label: 'Materials & Finish',
        value: 'Thick crystal-clear and frosted translucent acrylic-style panels, warm brushed gold-tone base accent strip & weighted bevel-chamfered matte black base',
      },
      {
        label: 'Functional Benefits',
        value: 'Establishes clear visitor wayfinding and executive identity while adding architectural polish without occupying excessive desk depth',
      },
      {
        label: 'Suitable Use Cases',
        value: 'CEO & director cabins, conference rooms, reception desks, senior workstations & executive welcome or promotion gifting',
      },
      {
        label: 'Customisation Options',
        value: 'Personalised names and designations (sample lettering shown in photo), optional company logos, alternate base finishes, acrylic tints, custom dimensions & multi-desk office sets',
      },
    ],
  },
  {
    slug: 'ivory-sage-modular-desk-set',
    name: 'Ivory & Sage Modular Desk Set',
    shortLine:
      'Five-piece freestanding desktop set combining ivory panels, muted sage accents, matte charcoal dividers, and light wood.',
    description:
      'Designed for contemporary workspaces that value flexible layout over a single fixed organiser, this coordinated five-piece set lets teams arrange each station exactly where it serves them best. Combining calm ivory-white outer faces, muted sage-green plates, matte charcoal dividers, warm wood corner accents, and a clear acrylic-style lip, the suite brings together a sectioned catch-all tray, upright document stand, folding phone dock, corner-accented pen cup, and grooved pen-and-card resting pad.',
    image: '/images/personalised-desk-accessories/ivory-sage-modular-desk-set.webp',
    alt: 'Five separate freestanding modular desk accessories arranged on a light oak office desk in a bright studio: a shallow ivory catch-all tray with sage base and charcoal L-divider, an upright sage-and-ivory document stand with frosted clear acrylic-style front lip, an ivory and charcoal angled smartphone stand with wood bottom ledge, a square ivory-and-sage pen cup with wood corner accents holding four pens, and a low two-tone sage-and-ivory pen and card pad with charcoal divider bar',
    details: [
      {
        label: 'Design Highlights',
        value: 'Five independent coordinated modules — catch-all tray with removable corner divider, upright document/notebook stand, folding angled phone dock, square pen cup & grooved pen-and-card pad',
      },
      {
        label: 'Materials & Finish',
        value: 'Soft matte ivory-white and muted sage-green wood-finish/composite-style panels, matte charcoal structural accents, frosted-edge clear acrylic-style lip & light natural wood highlights',
      },
      {
        label: 'Functional Benefits',
        value: 'Adapts effortlessly to compact or wide desks, allowing right- or left-handed placement and clean separation of tech, correspondence, pens, cards, and small supplies',
      },
      {
        label: 'Suitable Use Cases',
        value: 'Modern corporate offices, design studios, hybrid & home desks, employee workstations & curated corporate onboarding or team gifting',
      },
      {
        label: 'Customisation Options',
        value: 'Optional subtle company branding, personalised piece selections, custom colour combinations, alternate wood-tone accents, dimensional adjustments & bulk team desk sets',
      },
    ],
  },
];

export function getDeskAccessoryUrl(slug: string): string {
  return `${DESK_ACCESSORIES_BASE_PATH}?design=${encodeURIComponent(slug)}`;
}

export function getDeskAccessoryBySlug(
  slug: string | null | undefined
): DeskAccessoryProduct | null {
  if (!slug) return null;
  return DESK_ACCESSORIES_ITEMS.find((item) => item.slug === slug) || null;
}
