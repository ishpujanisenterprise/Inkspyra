export interface ReturnGiftDetail {
  label: string;
  value: string;
}

export interface ReturnGiftProduct {
  slug: string;
  name: string;
  shortLine: string;
  description: string;
  image: string;
  alt: string;
  details: ReturnGiftDetail[];
}

export const RETURN_GIFT_BASE_PATH =
  '/catalog/luxury-wedding/return-gift-packaging';

export const RETURN_GIFT_ITEMS: ReturnGiftProduct[] = [
  {
    slug: 'petite-royale-wedding-favour-box',
    name: 'Petite Royale Wedding Favour Box',
    shortLine:
      'Compact laser-cut favour boxes with satin ribbon detailing, crafted for thoughtful wedding guest gifting.',
    description:
      'A petite square hinged favour box crafted from matte blush-pink painted MDF, designed for individual wedding guest gifting and intimate celebrations. Its bevelled lid showcases an inset satin champagne-gold laser-cut floral jaali overlay supported by slim brushed-brass side hinges, while a blush-cream satin ribbon band finishes the front rim with a tailored bow. Inside, an ivory velvet-lined cavity cradles almonds, gourmet chocolates, sweets, or small keepsakes with understated refinement.',
    image: '/images/return-gift-packaging/petite-royale-wedding-favour-box.webp',
    alt: 'Compact matte blush-pink square MDF wedding favour box on a warm cream travertine plinth, hinged lid propped open on brushed-brass side hinges revealing an inset champagne-gold laser-cut floral jaali overlay, blush-cream satin ribbon bow around the base rim, and ivory velvet interior holding whole almonds and two gold-foil square chocolates',
    details: [
      {
        label: 'Structure & Scale',
        value: 'Compact square hinged keepsake box (indicative ~6 × 6 × 3 in proportion; customisable on enquiry)',
      },
      {
        label: 'Material & Finish',
        value: 'Matte blush-pink / soft dusty-rose painted MDF with smooth bevelled lid edges',
      },
      {
        label: 'Laser-Cut & Hardware',
        value: 'Inset satin champagne-gold floral jaali lid overlay, slim brushed-brass side hinges & blush-cream satin ribbon bow',
      },
      {
        label: 'Interior & Gifting Use',
        value: 'Ivory velvet-lined cavity ideal for chocolates, almonds, dry fruits, sweets, or individual wedding favours',
      },
      {
        label: 'Personalisation & Customisation',
        value: 'Optional acrylic name tags, couple initials, wedding dates, monograms, custom jaali motifs, colours & lining choices',
      },
    ],
  },
  {
    slug: 'emerald-keepsake-drawer-box',
    name: 'Emerald Keepsake Drawer Box',
    shortLine:
      'Refined pull-out drawer boxes with laser-cut fretwork and metallic pulls, built for curated return gifts.',
    description:
      'A medium-sized sliding sleeve-and-drawer return gift box finished in deep emerald green matte painted MDF with crisp architectural proportions. An antique champagne-gold laser-cut floral lattice crowns the outer sleeve, complemented by a matching fine fretwork border framing a brushed-gold circular knob on the drawer face and a blank gold-rimmed circular acrylic tag poised for personalisation. Inside, a divided pale sand-ivory velvet drawer pairs a cream drawstring pouch with artisanal chocolates.',
    image: '/images/return-gift-packaging/emerald-keepsake-drawer-box.webp',
    alt: 'Medium deep emerald green matte MDF sliding drawer return gift box on a cream travertine plinth with antique champagne-gold floral jaali top panel, blank gold-rimmed circular acrylic tag, front gold lattice border and brushed-gold circular pull knob, revealing a pale sand-ivory velvet two-compartment drawer holding a cream drawstring pouch and four dark chocolate truffles in gold cups',
    details: [
      {
        label: 'Structure & Scale',
        value: 'Medium sliding sleeve-and-drawer box (indicative ~8 × 8 × 4 in proportion; customisable on enquiry)',
      },
      {
        label: 'Material & Finish',
        value: 'Deep emerald green matte painted MDF with crisp square outer sleeve construction',
      },
      {
        label: 'Laser-Cut & Hardware',
        value: 'Antique champagne-gold floral lattice top overlay, matching front fretwork frame, brushed-gold circular knob & blank gold-rimmed acrylic tag',
      },
      {
        label: 'Interior & Gifting Use',
        value: 'Two-compartment pale sand-ivory velvet drawer suited for chocolate truffles, silk pouches, dry fruits, or keepsakes',
      },
      {
        label: 'Personalisation & Customisation',
        value: 'Optional engraved acrylic tags, monograms, couple names, custom lattice artwork, cavity layouts, colours & pull styles',
      },
    ],
  },
  {
    slug: 'marigold-celebration-carry-box',
    name: 'Marigold Celebration Carry Box',
    shortLine:
      'Handled festive carry boxes featuring arched laser-cut jaali panels, designed for generous wedding giveaways.',
    description:
      'A generous rectangular handled carry box in warm saffron-marigold matte painted MDF that brings vibrant festive presence to Haldi, Mehendi, and wedding return gifting. A thick braided ivory-and-gold twisted rope handle anchors neatly through antique-brass grommets atop a bevelled lid fastened by a classic brass hook clasp. Intricate antique-gold laser-cut Indian quatrefoil jaali panels with a central scalloped arch line the front and sides over warm champagne-ivory textured paper, finished with a blank gold-edged acrylic arch tag.',
    image: '/images/return-gift-packaging/marigold-celebration-carry-box.webp',
    alt: 'Larger rectangular matte saffron-marigold painted MDF handled carry box on a warm travertine plinth featuring a braided ivory-and-gold twisted rope carry handle through antique-brass grommets, bevelled fitted lid with antique-brass front hook clasp, inset antique-gold laser-cut quatrefoil and scalloped-arch jaali panels backed by champagne-ivory paper, and a blank gold-edged clear acrylic arch tag',
    details: [
      {
        label: 'Structure & Scale',
        value: 'Larger rectangular handled carry box (indicative ~10 × 8 × 5 in proportion; customisable on enquiry)',
      },
      {
        label: 'Material & Finish',
        value: 'Warm saffron / marigold-yellow matte painted MDF with bevelled fitted lid and textured champagne-ivory paper backing',
      },
      {
        label: 'Closure & Handle',
        value: 'Braided ivory-and-gold twisted rope handle in antique-brass grommets, antique-brass hook clasp & blank gold-rimmed acrylic arch tag',
      },
      {
        label: 'Gifting Use',
        value: 'Ideal for larger festive sweets, dry-fruit assortments, Haldi and Mehendi return gifts, or celebratory wedding giveaways',
      },
      {
        label: 'Personalisation & Customisation',
        value: 'Optional tag engraving with couple names or event dates, custom colour palettes, jaali cutwork, internal inserts & rope finishes',
      },
    ],
  },
  {
    slug: 'royal-burgundy-gift-chest',
    name: 'Royal Burgundy Gift Chest',
    shortLine:
      'Multi-compartment luxury keepsake chests with palace-arch cutwork, tailored for premium family and guest gifting.',
    description:
      'An extra-large horizontal rectangular keepsake gift chest crafted in deep burgundy matte lacquered MDF, created for statement wedding return gifts and close family presentations. Its hinged lid opens gracefully on brushed-brass hinges with ivory satin ribbon stays to reveal intricate antique champagne-gold palace-arch jaali fretwork inset inside and echoed along the outer lid trim. A brushed-brass front clasp and blank notched gold-trimmed nameplate complement a plush four-compartment champagne-ivory velvet interior curated for jars, sweets, potlis, and chocolates.',
    image: '/images/return-gift-packaging/royal-burgundy-gift-chest.webp',
    alt: 'Extra-large horizontal rectangular deep burgundy matte MDF wedding gift chest propped open on a cream travertine plinth, featuring brushed-brass hinges with ivory satin ribbon stays, intricate antique champagne-gold palace-arch floral jaali fretwork inside the lid and along outer trim, brushed-brass clasp, blank notched gold-framed acrylic nameplate, and four champagne-ivory velvet compartments holding a hexagonal glass jar of almonds and cashews, an ivory-and-gold sweet box with burgundy ribbon, an ivory drawstring potli pouch, and four dark chocolate truffles in gold cups',
    details: [
      {
        label: 'Structure & Scale',
        value: 'Extra-large horizontal hinged keepsake chest (indicative ~12 × 10 × 4.5 in proportion; customisable on enquiry)',
      },
      {
        label: 'Material & Finish',
        value: 'Deep burgundy / wine-red matte lacquered MDF with antique champagne-gold palace-arch jaali fretwork & outer lid edge trim',
      },
      {
        label: 'Closure & Nameplate',
        value: 'Brushed-brass rear hinges, ivory satin ribbon stays, brushed-brass front clasp & blank notched gold-framed acrylic nameplate',
      },
      {
        label: 'Interior & Gifting Use',
        value: 'Four-compartment champagne-ivory velvet interior suited for dry-fruit jars, mithai boxes, silk potlis, chocolates & curated family gifts',
      },
      {
        label: 'Personalisation & Customisation',
        value: 'Optional engraved front nameplate with couple initials, family names, monograms or dates, custom partition layouts, colours & hardware',
      },
    ],
  },
];

export function getReturnGiftUrl(slug: string): string {
  return `${RETURN_GIFT_BASE_PATH}?design=${encodeURIComponent(slug)}`;
}

export function getReturnGiftBySlug(
  slug: string | null | undefined
): ReturnGiftProduct | null {
  if (!slug) return null;
  return RETURN_GIFT_ITEMS.find((item) => item.slug === slug) || null;
}
