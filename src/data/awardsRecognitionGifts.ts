export interface AwardProductDetail {
  label: string;
  value: string;
}

export interface AwardProduct {
  slug: string;
  name: string;
  materialLine: string;
  shortLine: string;
  description: string;
  highlights: string[];
  image: string;
  alt: string;
  details: AwardProductDetail[];
}

export const AWARDS_BASE_PATH =
  '/catalog/corporate-gifting/awards-recognition-gifts';

export const AWARDS_ITEMS: AwardProduct[] = [
  {
    slug: 'sapphire-faceted-excellence-trophy',
    name: 'Sapphire Faceted Excellence Trophy',
    materialLine: 'Clear & Cobalt-Blue Acrylic / Optical Crystal Style · Frosted Laser Engraving',
    shortLine:
      'Asymmetric faceted excellence trophy pairing a clear central face with a bevelled sapphire-blue side prism and tiered base.',
    description:
      'A commanding upright corporate trophy crafted around a peaked, diamond-cut silhouette that catches ambient light cleanly along its chamfered perimeter. A thick translucent cobalt-blue wing joins flush to the clear engraving face above a matching two-tier stepped plinth, creating authoritative depth without visual clutter. Shown with sample leadership text, the broad clear front panel provides crisp contrast for frosted laser-etched company crests, award titles, and citations.',
    highlights: [
      'Asymmetric peaked silhouette with deep diamond-cut chamfered edges',
      'Integrated sapphire-blue side prism and matching two-tier stepped base',
      'Broad clear engraving canvas ideal for frosted-white logos and citations',
      'Freestanding presentation suited to boardroom shelves and award stages',
    ],
    image: '/images/awards-recognition-gifts/sapphire-faceted-excellence-trophy.webp',
    alt: 'Freestanding asymmetric clear acrylic or optical crystal-style corporate excellence trophy on a dark wood table, featuring a peaked chamfered body fused with a faceted sapphire-blue side prism above a stepped blue-and-clear two-tier base, with frosted-white sample engraving reading EXCELLENCE AWARD, ACHIEVEMENT 2026, and Presented in Recognition of Outstanding Leadership and Corporate Excellence beneath a geometric crest',
    details: [
      {
        label: 'Primary Material',
        value: 'Clear body with sapphire-blue tinted wing — can be crafted in high-clarity cast acrylic or optical crystal glass depending on brief',
      },
      {
        label: 'Base & Construction',
        value: 'Two-tier stepped rectangular plinth pairing a cobalt-blue bevelled upper block over a thick clear lower slab with polished edges',
      },
      {
        label: 'Surface Finish',
        value: 'Optically polished faces with diamond-cut/chamfered edges and crisp frosted-white laser-etched lettering contrast',
      },
      {
        label: 'Design & Silhouette',
        value: 'Upright angled pentagonal-peak monolith combining clear viewing area with architectural blue edge refraction',
      },
      {
        label: 'Sizing Guidance',
        value: 'Freestanding tabletop trophy proportions; custom heights (typically compact to stage-ready scales) confirmed on enquiry',
      },
      {
        label: 'Customisation & Branding',
        value: 'Sample inscription shown is illustrative; customisable with company logo, recipient name, designation, award category, milestone year & citation via laser engraving or optional UV colour print',
      },
      {
        label: 'Suitable Occasions',
        value: 'Annual excellence awards, leadership recognition, top-performer honours, sales milestones, dealer/partner felicitations & corporate ceremonies',
      },
    ],
  },
  {
    slug: 'emerald-layered-milestone-trophy',
    name: 'Emerald Layered Milestone Trophy',
    materialLine: 'Emerald & Clear Multi-Layer Finish · Gloss Black Base · Brushed Silver Plate',
    shortLine:
      'Sculptural layered emerald and clear trophy on a bevelled gloss-black plinth with a riveted brushed-silver nameplate.',
    description:
      'Built to symbolise steady progress and multi-year commitment, this architectural trophy layers staggered angular planes of translucent emerald-green and crystal-clear material to create dramatic dimensional refraction from every angle. Its sculptural rise seats securely inside a weighted, bevelled gloss-black base accented by a horizontal brushed-silver front engraving plate fixed with corner pins—keeping the vertical silhouette pristine while presenting personalised milestone copy cleanly below.',
    highlights: [
      'Staggered multi-plane construction balancing emerald translucency with clear depth',
      'Heavy chamfered gloss-black base anchoring the tall asymmetric sculpture',
      'Riveted brushed-silver front nameplate dedicated to crisp engraved titles',
      'Distinctive visual option for years-of-service tiers and growth milestones',
    ],
    image: '/images/awards-recognition-gifts/emerald-layered-milestone-trophy.webp',
    alt: 'Sculptural corporate milestone trophy on a light stone plinth, built from intersecting staggered angular planes of translucent emerald-green and crystal-clear acrylic or glass rising to asymmetric peaks, mounted on a bevelled gloss-black stepped base featuring a riveted brushed-silver front nameplate displaying sample text CORPORATE MILESTONE and YEARS OF EXCELLENCE',
    details: [
      {
        label: 'Primary Material',
        value: 'Translucent emerald-green and clear layered panels — available in cast acrylic or optical glass-style fabrication on request',
      },
      {
        label: 'Base & Nameplate',
        value: 'Stepped bevel-chamfered gloss-black weighted base fitted with a rectangular brushed-silver metal/metallic engraving plate secured by twin corner pins',
      },
      {
        label: 'Surface Finish',
        value: 'High-polish translucent green and clear edges contrasted with glossy jet-black plinth and satin non-glare brushed-silver plate',
      },
      {
        label: 'Design & Silhouette',
        value: 'Stepped rising geometric planes creating overlapping emerald reflections while preserving a clean, unengraved sculptural upper body',
      },
      {
        label: 'Sizing Guidance',
        value: 'Medium-to-tall desk and stage proportions; exact heights, layer counts, and base footprints confirmed per milestone brief',
      },
      {
        label: 'Customisation & Branding',
        value: 'Sample plate wording shown is illustrative; customisable with employee name, tenure/years of service, designation, company logo, award title & dates on the front nameplate (alternate tint shades feasible on bulk runs)',
      },
      {
        label: 'Suitable Occasions',
        value: 'Long-service & tenure awards, corporate anniversary milestones, innovation recognition, sustainability leadership & quarterly team honours',
      },
    ],
  },
  {
    slug: 'walnut-heritage-appreciation-plaque',
    name: 'Walnut Heritage Appreciation Plaque',
    materialLine: 'Walnut Wood-Finish Backing · Brushed Satin Metal Plate · Domed Corner Pins',
    shortLine:
      'Horizontal walnut-finish appreciation plaque displaying a corner-pinned brushed metallic plate in a matching slotted stand.',
    description:
      'A timeless tabletop recognition piece that pairs warm walnut wood-grain framing with the quiet authority of a wide brushed satin silver-champagne metallic plate. Seated upright at a poised viewing angle inside a matching grooved bevelled wooden base, the front plate is framed by a fine etched double-line border with subtle corner scrollwork and fastened with four rounded metallic pins. Ideal for formal gratitude, leadership tributes, and partner felicitations displayed permanently on executive desks.',
    highlights: [
      'Classic dark walnut wood-finish bevelled backing with matching slotted display base',
      'Wide brushed satin silver-champagne metal plate for glare-free legibility',
      'Fine etched corner-scroll border and four rounded domed metallic corner pins',
      'Refined horizontal landscape format tailored for formal written citations',
    ],
    image: '/images/awards-recognition-gifts/walnut-heritage-appreciation-plaque.webp',
    alt: 'Horizontal walnut wood-finish tabletop corporate appreciation plaque seated in a matching bevelled grooved wooden stand on a warm wood desk, featuring a wide brushed satin silver-champagne metallic plate framed by a delicate etched corner-scroll border and secured with four rounded metallic corner pins, displaying sample inscription IN APPRECIATION, EXCELLENCE & DEDICATION, and leadership recognition text above a signature line',
    details: [
      {
        label: 'Primary Material',
        value: 'Rich dark walnut wood-finish bevelled backing board and slotted stand base — can be crafted in seasoned hardwood or veneered engineered wood/MDF',
      },
      {
        label: 'Plate & Mounting',
        value: 'Brushed satin silver-champagne metallic engraving plate (typically aluminium or composite metal) mounted with four domed metallic corner pins',
      },
      {
        label: 'Surface Finish',
        value: 'Warm satin wood grain finish paired with a low-glare horizontally brushed metallic face and dark precision-etched lettering',
      },
      {
        label: 'Design & Format',
        value: 'Horizontal landscape recognition plaque angled gracefully inside a recessed matching plinth for stable tabletop display',
      },
      {
        label: 'Sizing Guidance',
        value: 'Comparable corporate wooden plaques are commonly produced around 6 × 8 in, 7 × 9 in, or 8 × 10 in; exact Inkspyra dimensions are confirmed on enquiry',
      },
      {
        label: 'Customisation & Branding',
        value: 'Sample citation shown is illustrative; customisable with company logo, recipient name, personalised appreciation message, signature line, milestone date & choice of metallic plate finish',
      },
      {
        label: 'Suitable Occasions',
        value: 'Leadership & executive appreciation, client & partner recognition, keynote speaker mementos, retirement tributes, AGM honours & long-service ceremonies',
      },
    ],
  },
];

export function getAwardUrl(slug: string): string {
  return `${AWARDS_BASE_PATH}?design=${encodeURIComponent(slug)}`;
}

export function getAwardBySlug(
  slug: string | null | undefined
): AwardProduct | null {
  if (!slug) return null;
  return AWARDS_ITEMS.find((item) => item.slug === slug) || null;
}
