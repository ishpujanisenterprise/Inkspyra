export interface WeddingHamperDetail {
  label: string;
  value: string;
}

export interface WeddingHamperProduct {
  slug: string;
  name: string;
  shortLine: string;
  description: string;
  image: string;
  alt: string;
  details: WeddingHamperDetail[];
}

export const WEDDING_HAMPER_BASE_PATH = '/catalog/luxury-wedding/wedding-hampers';

export const WEDDING_HAMPERS: WeddingHamperProduct[] = [
  {
    slug: 'royal-heritage-wedding-hamper',
    name: 'Royal Heritage Wedding Hamper',
    shortLine: 'Burgundy velvet keepsake trunk with brass hardware, dry-fruit jars, mithai box, and silk potli.',
    description:
      'A regal rectangular keepsake trunk wrapped in deep burgundy silk velvet, finished with brushed antique-brass corner guards, swing side handles, and a front clasp. Opening the ribbon-supported lid reveals a champagne-ivory raw silk lining framed by a fine gold geometric border, with fitted dividers arranging two airtight glass dry-fruit jars, a matching burgundy-and-gold mithai box, and a pleated silk potli pouch — designed for family exchanges and traditional Indian wedding ceremonies.',
    image: '/images/wedding-hampers/royal-heritage-wedding-hamper.webp',
    alt: 'Open deep burgundy silk-velvet rectangular keepsake trunk wedding hamper with antique-brass corner guards, side carry handle, ribbon lid stays, gold-bordered ivory raw silk lining, two glass jars holding whole almonds and cashews, a square burgundy-and-gold pistachio barfi mithai box, and a pleated burgundy silk potli pouch on pale travertine',
    details: [
      { label: 'Structure', value: 'Hinged rectangular rigid keepsake trunk with ribbon stays' },
      { label: 'Exterior Finish', value: 'Deep burgundy silk velvet wrap with antique-brass corner guards & clasp' },
      { label: 'Interior Lining', value: 'Champagne-ivory raw silk inner lid with fine gold geometric foil border' },
      { label: 'Arrangement', value: 'Four partitioned velvet wells for two glass dry-fruit jars, square mithai box & silk potli' },
      { label: 'Customization', value: 'Custom box dimensions, fabric colours, brass hardware, and interior dividers on enquiry' },
    ],
  },
  {
    slug: 'ivory-champagne-wedding-hamper',
    name: 'Ivory Champagne Wedding Hamper',
    shortLine: 'Minimal ivory linen presentation tray with champagne-gold handles, canisters, and ribboned sweet box.',
    description:
      'An understated, open-top rectangular presentation tray wrapped in warm ivory fine-weave linen with crisp stepped edges and subtle champagne-gold trim. Sleek brushed champagne-gold side loop handles make carrying effortless, while the low-profile suede-lined deck neatly partitions two matte ivory ribbed canisters with gold slip lids, a satin-ribboned confection box, a frosted ivory candle jar, and space for a personalised gift card — tailored for contemporary weddings and refined guest welcomes.',
    image: '/images/wedding-hampers/ivory-champagne-wedding-hamper.webp',
    alt: 'Open warm ivory woven-linen low-profile rectangular wedding hamper presentation tray with brushed champagne-gold trim and side loop carry handles, pale-champagne suede dividers, two blank ribbed ivory canisters with gold slip lids, a wide satin-ribboned pale-champagne sweet box, a frosted ivory glass candle jar, and a blank deckle-edge card on travertine',
    details: [
      { label: 'Structure', value: 'Open-top stepped rectangular presentation tray with metal side handles' },
      { label: 'Exterior Finish', value: 'Warm ivory fine-weave linen wrap with satin champagne-gold rim trim' },
      { label: 'Interior Lining', value: 'Pale-champagne suede deck with low slim ivory-wrapped partitions' },
      { label: 'Arrangement', value: 'Two ribbed canisters, ribbon-tied confection box, frosted candle jar & card slot' },
      { label: 'Customization', value: 'Tailored tray sizes, handle finishes, ribbon palettes, and monogrammed cards on enquiry' },
    ],
  },
  {
    slug: 'emerald-celebration-wedding-hamper',
    name: 'Emerald Celebration Wedding Hamper',
    shortLine: 'Two-tier emerald raw-silk hamper with four open compartments, jaali fretwork, and sliding drawer.',
    description:
      'A bold, architecturally structured two-tier wedding hamper wrapped in deep emerald-green raw-silk textured paper and accented with a refined inset band of laser-cut antique-gold geometric jaali fretwork. Its four-compartment open upper deck presents fluted glass dry-fruit jars, an emerald ribbon-tied sweet box, and a matte brushed-brass caddy, while the ribbon-pull lower drawer provides concealed storage for keepsakes, envelopes, or ceremony notes.',
    image: '/images/wedding-hampers/emerald-celebration-wedding-hamper.webp',
    alt: 'Deep emerald-green raw-silk two-tier rectangular wedding hamper with delicate laser-cut antique-gold geometric jaali front panel, four open pale-sand velvet compartments holding fluted glass jars of green pistachios and golden raisins with almonds, a ribboned emerald sweet box, and a brushed-brass cylindrical tea caddy above a partially open sliding ribbon-pull drawer on travertine',
    details: [
      { label: 'Structure', value: 'Two-tier open four-compartment rigid hamper with sliding base drawer' },
      { label: 'Exterior Finish', value: 'Emerald-green raw-silk textured wrap with laser-cut antique-gold jaali trim' },
      { label: 'Interior Lining', value: 'Pale-sand velvet compartments with thin brushed-gold top-edge trims' },
      { label: 'Arrangement', value: 'Two fluted glass jars, emerald sweet box, brass caddy & tissue-lined lower drawer' },
      { label: 'Customization', value: 'Bespoke compartment layouts, jaali motifs, wrap shades, and drawer pulls on enquiry' },
    ],
  },
  {
    slug: 'blush-floral-wedding-hamper',
    name: 'Blush Floral Wedding Hamper',
    shortLine: 'Pastel blush woven oval trousseau basket with arched rose-gold handle and floral sweet box.',
    description:
      'A soft, romantic oval trousseau hamper basket crafted in blush-pink fine-woven painted cane, lined with softly pleated pearl-ivory silk, and topped with a slender brushed rose-gold arched carry handle accented by dusty-rose ribbon bows. Nestled on crimped ivory tissue are a round floral-embossed sweet box, two frosted-glass gifting jars with rose-gold caps, a muted-peach ceramic candle, and a pearl-corded silk potli — well suited to bridal gifting, daytime ceremonies, and return favours.',
    image: '/images/wedding-hampers/blush-floral-wedding-hamper.webp',
    alt: 'Oval pastel blush-pink woven-cane trousseau wedding hamper basket with pleated pearl-ivory silk liner, slender brushed rose-gold arched overhead handle tied with dusty-rose ribbon bows, round blush floral-embossed gift box, two frosted-glass jars holding almonds and pastel dragees, a muted-peach ceramic candle, a pearl-corded dusty-rose silk potli, and a delicate dried rosebud on travertine',
    details: [
      { label: 'Structure', value: 'Curved oval woven-cane trousseau basket with arched overhead carry handle' },
      { label: 'Exterior Finish', value: 'Dusty blush-pink fine-woven cane with brushed rose-gold handle & satin bows' },
      { label: 'Interior Lining', value: 'Pleated pearl-ivory silk liner cushioned with finely crimped ivory tissue' },
      { label: 'Arrangement', value: 'Round floral-rimmed gift box, two frosted jars, ceramic candle & silk potli' },
      { label: 'Customization', value: 'Custom pastel palettes, ribbon colours, handle metals, and curated gift mixes on enquiry' },
    ],
  },
];

export function getWeddingHamperUrl(slug: string): string {
  return `${WEDDING_HAMPER_BASE_PATH}?design=${encodeURIComponent(slug)}`;
}

export function getWeddingHamperBySlug(
  slug: string | null | undefined
): WeddingHamperProduct | null {
  if (!slug) return null;
  return WEDDING_HAMPERS.find((item) => item.slug === slug) || null;
}
