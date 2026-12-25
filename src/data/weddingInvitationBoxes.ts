export interface WeddingInvitationBoxDetail {
  label: string;
  value: string;
}

export interface WeddingInvitationBoxGalleryItem {
  src: string;
  thumbSrc?: string;
  alt: string;
  label: string;
  caption?: string;
}

export interface WeddingInvitationBoxProduct {
  slug: string;
  name: string;
  shortLine: string;
  description: string;
  image: string;
  alt: string;
  details: WeddingInvitationBoxDetail[];
  gallery?: WeddingInvitationBoxGalleryItem[];
}

export const WEDDING_INVITATION_BOX_BASE_PATH =
  '/catalog/luxury-wedding/wedding-invitation-boxes';

export const WEDDING_INVITATION_BOXES: WeddingInvitationBoxProduct[] = [
  {
    slug: 'royal-burgundy-invitation-box',
    name: 'Royal Burgundy Invitation Box',
    shortLine: 'Velvet gatefold cabinet with antique-gold Mughal arch detailing.',
    description:
      'A regal double-door jharokha-style rigid invitation cabinet wrapped in deep burgundy silk velvet. Designed to open from the center with a divided brushed-brass medallion clasp, revealing a raw-silk lined suite crafted for royal and destination Indian weddings.',
    image: '/images/wedding-invitation-boxes/royal-burgundy-invitation-box.webp',
    alt: 'Partially open royal burgundy silk-velvet double-door gatefold Indian wedding invitation box with antique-gold Mughal arch foil border, brushed-brass medallion clasp, raw silk lining, and blank deckle-edge cotton cards',
    details: [
      { label: 'Structure', value: 'Upright double-door gatefold rigid cabinet' },
      { label: 'Exterior Finish', value: 'Deep burgundy silk velvet wrap' },
      { label: 'Detailing', value: 'Antique-gold foil Mughal arch & lotus borders' },
      { label: 'Interior', value: 'Champagne-ivory raw silk lining with recessed card well' },
      { label: 'Closure', value: 'Divided brushed-brass circular medallion clasp' },
    ],
  },
  {
    slug: 'ivory-champagne-invitation-box',
    name: 'Ivory Champagne Invitation Box',
    shortLine: 'Minimal linen clamshell box with concealed magnetic closure.',
    description:
      'An understated, low-profile book-style rigid invitation box wrapped in warm ivory woven linen with chamfered champagne trim. Built with a clean single-flap magnetic closure and a stepped interior tray separating invitation cards from the matching envelope pocket.',
    image: '/images/wedding-invitation-boxes/ivory-champagne-invitation-box.webp',
    alt: 'Open warm ivory woven-linen low-profile rectangular magnetic clamshell wedding invitation box with thin champagne-gold foil border, stepped champagne tray, blank fanned cotton cards tied with grosgrain ribbon, and cream envelope',
    details: [
      { label: 'Structure', value: 'Low-profile rectangular book-style clamshell' },
      { label: 'Exterior Finish', value: 'Warm ivory woven fine-linen specialty paper' },
      { label: 'Detailing', value: 'Thin satin champagne-gold foil border & trim' },
      { label: 'Interior', value: 'Stepped pale-champagne tray with side envelope well' },
      { label: 'Closure', value: 'Concealed single-flap magnetic latch' },
    ],
  },
  {
    slug: 'emerald-royale-invitation-box',
    name: 'Emerald Royale Invitation Box',
    shortLine: 'Two-tier silk coffret trunk with lotus crest and lower drawer.',
    description:
      'A stately square two-tier heirloom coffret wrapped in deep emerald green raw-silk textured paper. Its closed lid showcases a laser-cut antique-gold geometric lotus medallion and border, while the lower ribbon-pull drawer divides plush velvet cavities for cards and wedding favors.',
    image: '/images/wedding-invitation-boxes/emerald-royale-invitation-box.webp',
    alt: 'Deep emerald green raw-silk two-tier coffret wedding invitation box with closed flat lid featuring antique-gold lotus medallion and lattice border, plus half-open lower velvet drawer pulled by a champagne ribbon holding blank cotton cards',
    details: [
      { label: 'Structure', value: 'Deep two-tier square coffret with sliding base drawer' },
      { label: 'Exterior Finish', value: 'Emerald green raw-silk textured wrap' },
      { label: 'Detailing', value: 'Brushed antique-gold laser-cut lotus & jaali border' },
      { label: 'Interior', value: 'Two-section pale-sand velvet drawer for cards & favors' },
      { label: 'Closure', value: 'Fitted upper lid & satin-gold ribbon drawer pull' },
    ],
  },
  {
    slug: 'blush-contemporary-invitation-box',
    name: 'Blush Contemporary Invitation Box',
    shortLine: 'Sculptural arched cotton box with pearl-ivory stepped collar.',
    description:
      'A contemporary soft-arched rigid invitation box finished in dusty blush-pink matte cotton paper with subtle brushed rose-gold botanical line art. Lifting off the outer arched lid reveals a clean pearl-ivory stepped shoulder collar framing layered arched cards and envelope.',
    image: '/images/wedding-invitation-boxes/blush-contemporary-invitation-box.webp',
    alt: 'Dusty blush-pink matte cotton soft-arched wedding invitation box with brushed rose-gold lotus arch line art, lift-off lid resting beside the open arched tray with pearl-ivory collar, layered blank arched cards, and ivory envelope',
    details: [
      { label: 'Structure', value: 'Soft-arched rigid base with lift-off arched lid' },
      { label: 'Exterior Finish', value: 'Dusty blush-pink fine-grain matte cotton paper' },
      { label: 'Detailing', value: 'Brushed champagne rose-gold botanical arch foil line art' },
      { label: 'Interior', value: 'Pearl-ivory stepped collar with layered arched card bed' },
      { label: 'Closure', value: 'Precision lift-off lid & dusty-rose silk pull tab' },
    ],
  },
  {
    slug: 'ivory-royale-wedding-invitation-hamper',
    name: 'Ivory Royale Wedding Invitation Hamper',
    shortLine:
      'An elegant ivory and gold invitation hamper, thoughtfully designed for luxurious wedding celebrations.',
    description:
      'A refined rectangular rigid wedding invitation hamper finished in warm ivory fine-linen textured wrap with brushed champagne-gold filigree corner accents, a central lotus-geometric gold foil motif, and a minimal front metal latch. Inside, ribbon-supported ivory lining and gold-trimmed suede partitions organize layered invitation inserts alongside two custom-fitted wedding gifting compartments.',
    image: '/images/wedding-invitation-boxes/ivory-royale-wedding-invitation-hamper.webp',
    alt: 'Closed Ivory Royale luxury rectangular rigid wedding invitation hamper in warm ivory fine-linen wrap with brushed champagne-gold filigree corner accents, central lotus-geometric gold foil medallion inside a double hairline border, and centered gold front latch on pale travertine',
    details: [
      { label: 'Structure', value: 'Rectangular hinged rigid invitation hamper box' },
      { label: 'Exterior Design', value: 'Warm ivory fine-linen wrap with double champagne-gold foil border & edge trim' },
      { label: 'Lid & Hardware', value: 'Central lotus-geometric gold foil motif, filigree corner accents & brushed-gold front latch' },
      { label: 'Interior Layout', value: 'Dedicated invitation card compartment paired with two partitioned gifting hamper wells' },
      { label: 'Lining & Finish', value: 'Ivory linen inner lid with satin ribbon stays & gold-trimmed ivory suede dividers' },
    ],
    gallery: [
      {
        src: '/images/wedding-invitation-boxes/ivory-royale-wedding-invitation-hamper.webp',
        alt: 'Closed Ivory Royale luxury rectangular rigid wedding invitation hamper in warm ivory fine-linen wrap with brushed champagne-gold filigree corner accents, central lotus-geometric gold foil medallion inside a double hairline border, and centered gold front latch on pale travertine',
        label: 'Exterior View',
        caption: 'Warm ivory rigid hamper box with champagne-gold corner filigree, central foil motif, and front metal latch.',
      },
      {
        src: '/images/wedding-invitation-boxes/ivory-royale-wedding-invitation-hamper-open.webp',
        thumbSrc: '/images/wedding-invitation-boxes/ivory-royale-wedding-invitation-hamper-open-thumb.webp',
        alt: 'Open Ivory Royale luxury wedding invitation hamper box showing double-gold-bordered ivory linen inner lid with ribbon stays, gold-trimmed ivory suede partitions, blank deckle-edge cotton invitation suite tied with champagne silk ribbon, fluted glass almond jar with gold lid, and matching ivory-and-gold keepsake favor box',
        label: 'Open Interior',
        caption: 'Partitioned ivory suede interior housing a layered invitation suite and two dedicated wedding gifting wells.',
      },
    ],
  },
];

export function getWeddingInvitationBoxUrl(slug: string): string {
  return `${WEDDING_INVITATION_BOX_BASE_PATH}?design=${encodeURIComponent(slug)}`;
}

export function getWeddingInvitationBoxBySlug(
  slug: string | null | undefined
): WeddingInvitationBoxProduct | null {
  if (!slug) return null;
  return WEDDING_INVITATION_BOXES.find((item) => item.slug === slug) || null;
}
