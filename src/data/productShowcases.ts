import {
  CATALOG_CATEGORIES,
  type CatalogCategory,
  type CatalogProduct,
} from '../components/CatalogPage/catalogData';

/**
 * ============================================================================
 * INKSPYRA INDUSTRIES — DATA-DRIVEN PRODUCT SHOWCASE SCHEMA
 * ============================================================================
 * To add or replace photographs for any product:
 *   1. Drop your images inside: public/images/products/<product-slug>/
 *   2. Add/edit the matching slug entry inside PRODUCT_SHOWCASE_OVERRIDES below.
 *   3. See public/images/products/README.md for the full quick-start guide.
 *
 * All fields are structured to swap cleanly into a headless CMS or cloud
 * storage API (e.g., Cloudflare R2) in the future with zero UI rewrites.
 */

export interface ProductGalleryImage {
  src: string;
  alt: string;
  title: string;
  caption?: string;
}

export interface ProductVariation {
  index: string;
  title: string;
  description: string;
  tag?: string;
}

export interface ProductCustomizationField {
  label: string;
  value: string;
}

export interface ProductShowcase {
  slug: string;
  name: string;
  categoryId: string;
  categoryName: string;
  categoryIndex: string;
  tagline: string;
  shortDescription: string;
  description: string;
  mainImage: string;
  mainImageAlt: string;
  gallery: ProductGalleryImage[];
  variations: ProductVariation[];
  sizesAndCustomization: ProductCustomizationField[];
  displayOrder: number;
  published: boolean;
  relatedSlugs: string[];
}

export type ProductShowcaseOverride = Partial<
  Omit<ProductShowcase, 'slug' | 'categoryId' | 'categoryName' | 'categoryIndex'>
>;

/**
 * Build honest, category-grounded customization fields without fabricating
 * unconfirmed exact measurements, prices, or unsupported specifications.
 */
function buildCategoryDefaults(
  category: CatalogCategory,
  product: CatalogProduct
): Omit<
  ProductShowcase,
  | 'slug'
  | 'name'
  | 'categoryId'
  | 'categoryName'
  | 'categoryIndex'
  | 'displayOrder'
  | 'published'
  | 'relatedSlugs'
> {
  const galleryByCategory: Record<string, ProductGalleryImage[]> = {
    'luxury-wedding': [
      {
        src: product.image,
        alt: product.alt,
        title: product.title,
        caption: 'Primary presentation reference highlighting form, detailing, and warm celebratory styling.',
      },
      {
        src: '/images/cat-wedding.jpg',
        alt: 'Gold filigree laser-cut wedding invitation boxes resting on cream linen',
        title: 'Filigree Detailing Study',
        caption: 'Intricate laser-cut lid work paired with monogrammed metallic nameplate accents.',
      },
      {
        src: '/images/catalog-laser-cut-decorative-box.jpg',
        alt: 'Glowing laser-cut wooden keepsake box placed on ivory velvet',
        title: 'Laser-Cut Lattice Craft',
        caption: 'Warm light play through fine geometric fretwork and precision joinery.',
      },
      {
        src: '/images/catalog-premium-dry-fruit-box.jpg',
        alt: 'Four-compartment luxury wooden dry-fruit hamper tied with burgundy satin ribbon',
        title: 'Compartment Hamper Styling',
        caption: 'Partitioned interior paired with crystal-clear acrylic viewing lid and satin ribbon tie.',
      },
    ],
    'corporate-gifting': [
      {
        src: product.image,
        alt: product.alt,
        title: product.title,
        caption: 'Primary executive gifting reference showcasing presentation and finish.',
      },
      {
        src: '/images/catalog-executive-gift-set.jpg',
        alt: 'Open deep navy executive gift box with pen, notebook, and brass keychain',
        title: 'Executive Rigid Presentation',
        caption: 'Structured navy outer shell with fitted internal cavities for coordinated gift sets.',
      },
      {
        src: '/images/catalog-branded-promotional-gifts.jpg',
        alt: 'Branded navy promotional gift boxes with ribbon ties and wooden stationery',
        title: 'Coordinated Branded Series',
        caption: 'Consistent corporate identity carried across boxes, stationery, and keepsake inserts.',
      },
      {
        src: '/images/catalog-corporate-welcome-kit.jpg',
        alt: 'Matte black corporate onboarding welcome kit with insulated flask and notebook',
        title: 'Curated Onboarding Format',
        caption: 'Tailored welcome sets assembled around team culture and brand guidelines.',
      },
    ],
    'premium-packaging': [
      {
        src: product.image,
        alt: product.alt,
        title: product.title,
        caption: 'Primary packaging study illustrating structure, proportion, and material tone.',
      },
      {
        src: '/images/hero-luxury-boxes.jpg',
        alt: 'Cream laser-cut dry fruit box beside a deep navy rigid hamper on marble',
        title: 'Dual Material Pairing',
        caption: 'Fine laser-cut timber contrasted against matte navy rigid board presentation.',
      },
      {
        src: '/images/catalog-laser-cut-decorative-box.jpg',
        alt: 'Intricate laser-cut decorative wooden keepsake box on ivory velvet',
        title: 'Decorative Fretwork Lid',
        caption: 'Precision-cut motifs designed to turn outer packaging into a lasting keepsake.',
      },
      {
        src: '/images/cat-corporate.jpg',
        alt: 'Deep navy rigid presentation gift box with gold crest',
        title: 'Rigid Closure & Foil Accent',
        caption: 'Crisp folded corners and understated brand detailing suited for flagship collections.',
      },
    ],
    'mdf-creations': [
      {
        src: product.image,
        alt: product.alt,
        title: product.title,
        caption: 'Primary MDF creation reference showing clean laser-cut edge definition.',
      },
      {
        src: '/images/proc-laser.jpg',
        alt: 'Precision CNC laser cutting intricate geometric pattern in MDF',
        title: 'CNC Laser Precision',
        caption: 'In-house cutting bed delivering repeatable detail across bespoke and batch runs.',
      },
      {
        src: '/images/catalog-mdf-desk-organisers.jpg',
        alt: 'Multi-tier walnut and birch MDF desk organiser in bright office',
        title: 'Layered Structural Joinery',
        caption: 'Functional modular compartments engineered for crisp assembly and durability.',
      },
      {
        src: '/images/catalog-mdf-decorative-panels.jpg',
        alt: 'Architectural backlit geometric laser-cut MDF decorative wall panel',
        title: 'Architectural Lattice Application',
        caption: 'Scaled fretwork panels demonstrating versatility from keepsakes to interior screens.',
      },
    ],
    'acrylic-creations': [
      {
        src: product.image,
        alt: product.alt,
        title: product.title,
        caption: 'Primary acrylic showcase illustrating optical clarity and clean edge fabrication.',
      },
      {
        src: '/images/proc-acrylic.jpg',
        alt: 'Custom clear acrylic fabrication and edge polishing workshop',
        title: 'Edge Polishing & Fabrication',
        caption: 'Careful finishing for crisp reflections and clean optical joints.',
      },
      {
        src: '/images/acrylic-display.jpg',
        alt: 'Laser cut gold mirror and crystal clear acrylic display accents on travertine',
        title: 'Clear & Mirror Contrasts',
        caption: 'Pairing transparent cast sheets with metallic-mirror acrylic silhouettes.',
      },
      {
        src: '/images/acrylic-sign.jpg',
        alt: 'Minimalist frosted and clear acrylic office room signage',
        title: 'Architectural Detailing',
        caption: 'Refined frosted surfaces and precision engraving suited for contemporary spaces.',
      },
    ],
    'displays-signage': [
      {
        src: product.image,
        alt: product.alt,
        title: product.title,
        caption: 'Primary display and signage study showcasing spatial presence.',
      },
      {
        src: '/images/catalog-corporate-logo-displays.jpg',
        alt: 'Dimensional brushed gold corporate logo display with warm halo backlighting on fluted wood wall',
        title: 'Illuminated Dimensional Identity',
        caption: 'Layered lettering set against architectural backdrops for strong reception presence.',
      },
      {
        src: '/images/catalog-retail-product-displays.jpg',
        alt: 'Stepped acrylic and walnut retail product display riser in boutique',
        title: 'Retail Risers & Plinths',
        caption: 'Tiered acrylic and wood display forms engineered for product elevation.',
      },
      {
        src: '/images/catalog-custom-architectural-displays.jpg',
        alt: 'Multi-layered architectural wood and acrylic feature wall in boardroom',
        title: 'Custom Wall Installations',
        caption: 'Made-to-measure spatial elements uniting timber craft with acrylic fabrication.',
      },
    ],
    'custom-solutions': [
      {
        src: product.image,
        alt: product.alt,
        title: product.title,
        caption: 'Primary custom manufacturing study tailored to bespoke briefs.',
      },
      {
        src: '/images/proc-design.jpg',
        alt: 'Design studio desk with custom packaging blueprints and swatches',
        title: 'Concept & CAD Blueprinting',
        caption: 'Translating sketches and dimensions into production-ready structural layouts.',
      },
      {
        src: '/images/about-workshop.jpg',
        alt: 'Craftsman hand-assembling finger-joint wooden presentation box in workshop',
        title: 'In-House Assembly',
        caption: 'Dedicated workshop production bridging prototyping and repeatable bulk orders.',
      },
      {
        src: '/images/proc-quality.jpg',
        alt: 'Quality inspection team checking finished luxury gift boxes',
        title: 'Pre-Dispatch Quality Check',
        caption: 'Every finished batch reviewed prior to packing and pan-India B2B dispatch.',
      },
    ],
  };

  const variationsByCategory: Record<string, ProductVariation[]> = {
    'luxury-wedding': [
      {
        index: '01',
        title: 'Traditional Decorative Formats',
        description: 'Classic floral and architectural jali motifs crafted for timeless wedding ceremonies.',
      },
      {
        index: '02',
        title: 'Personalised Monogram Editions',
        description: 'Couple initials, wedding dates, and bespoke crest detailing engraved or mounted on lids.',
      },
      {
        index: '03',
        title: 'Compartment Gift & Hamper Styling',
        description: 'Structured internal dividers suited for dry fruits, keepsakes, or curated guest offerings.',
      },
      {
        index: '04',
        title: 'Coordinated Event Suites',
        description: 'Harmonised packaging, trays, and table elements aligned to a single celebration palette.',
      },
    ],
    'corporate-gifting': [
      {
        index: '01',
        title: 'Executive Presentation Sets',
        description: 'Structured gift boxes pairing curated desk accessories with crisp brand presentation.',
      },
      {
        index: '02',
        title: 'Festive & Client Hampers',
        description: 'Multi-compartment wooden or rigid hampers designed for annual and seasonal gifting.',
      },
      {
        index: '03',
        title: 'Employee Onboarding Kits',
        description: 'Thoughtfully arranged welcome sets combining stationery, drinkware, and branded inserts.',
      },
      {
        index: '04',
        title: 'Recognition & Milestone Pieces',
        description: 'Custom plaques, awards, and engraved keepsakes created to mark achievements.',
      },
    ],
    'premium-packaging': [
      {
        index: '01',
        title: 'Rigid Presentation Boxes',
        description: 'High-density structural packaging tailored for luxury retail, gifting, and product launches.',
      },
      {
        index: '02',
        title: 'Laser-Cut Keepsake Structures',
        description: 'Decorative wooden and MDF enclosures featuring clean filigree patterns and fitted lids.',
      },
      {
        index: '03',
        title: 'Partitioned Display Packaging',
        description: 'Custom internal compartments, viewing lids, and protective nests built around product shape.',
      },
      {
        index: '04',
        title: 'Brand-Embossed Editions',
        description: 'Subtle foil accents, engraved nameplates, and coordinated ribbon pulls aligned to identity.',
      },
    ],
    'mdf-creations': [
      {
        index: '01',
        title: 'Decorative & Keepsake Boxes',
        description: 'Cleanly joined wooden enclosures with intricate fretwork lids and tailored internal spaces.',
      },
      {
        index: '02',
        title: 'Personalised Engraving & Cutouts',
        description: 'Custom 2D and 3D lettering, crests, and layered silhouettes cut from CAD layouts.',
      },
      {
        index: '03',
        title: 'Functional Desk & Event Pieces',
        description: 'Organisers, ceremonial trays, and tabletop elements built for daily or event presentation.',
      },
      {
        index: '04',
        title: 'Architectural Panels & Screens',
        description: 'Larger geometric jali panels suited for interior partitions and feature backdrops.',
      },
    ],
    'acrylic-creations': [
      {
        index: '01',
        title: 'Clear Optical Cast Designs',
        description: 'Crystal-clear acrylic pieces finished with clean, polished edges and minimal lines.',
      },
      {
        index: '02',
        title: 'Frosted & Tinted Finishes',
        description: 'Subtle diffused surfaces offering understated elegance for offices, studios, and signage.',
      },
      {
        index: '03',
        title: 'Mirror Gold & Accent Layering',
        description: 'Laser-cut metallic-mirror details suited for celebration décor, crests, and display contrast.',
      },
      {
        index: '04',
        title: 'Mixed Material Pairings',
        description: 'Cast acrylic combined seamlessly with hardwood bases, brass details, or MDF frames.',
      },
    ],
    'displays-signage': [
      {
        index: '01',
        title: 'Reception & Architectural Signage',
        description: 'Dimensional lobby logos and clean identification plates built for modern brand spaces.',
      },
      {
        index: '02',
        title: 'Retail Counter & Window Displays',
        description: 'Tiered risers, plinths, and product stands designed to highlight hero merchandise.',
      },
      {
        index: '03',
        title: 'Event & Exhibition Installations',
        description: 'Directional totems, branded welcome boards, and tabletop displays for live environments.',
      },
      {
        index: '04',
        title: 'Custom Wall & Feature Elements',
        description: 'Layered wood and acrylic installations engineered to fit exact site dimensions.',
      },
    ],
    'custom-solutions': [
      {
        index: '01',
        title: 'Concept-to-Prototype Builds',
        description: 'Turning rough sketches, reference images, or briefs into structured manufacturing drawings.',
      },
      {
        index: '02',
        title: 'Custom Dimensions & Tooling',
        description: 'Tailored proportions, internal dividers, and fitments developed around your exact items.',
      },
      {
        index: '03',
        title: 'Mixed-Material Fabrication',
        description: 'Combining MDF, wood, rigid board, and optical cast acrylic in one cohesive piece.',
      },
      {
        index: '04',
        title: 'Bulk B2B Production Runs',
        description: 'Repeatable in-house fabrication with pre-production proof approval before full batches.',
      },
    ],
  };

  const specsByCategory: Record<string, ProductCustomizationField[]> = {
    'luxury-wedding': [
      { label: 'Dimensions', value: 'Custom sizes available to match invitations, jars, or keepsakes' },
      { label: 'Material Options', value: 'Precision MDF, decorative board, velvet linings, acrylic accents' },
      { label: 'Finishes', value: 'Laser-cut filigree, metallic accents, satin ribbons (project-specific)' },
      { label: 'Personalisation', value: 'Couple names, monograms, wedding dates, custom motifs' },
      { label: 'Production Approach', value: 'Made to order · Proof approval available prior to batch production' },
    ],
    'corporate-gifting': [
      { label: 'Dimensions', value: 'Custom sizes available around selected gift contents' },
      { label: 'Material Options', value: 'Rigid presentation board, MDF, cast acrylic, fitted inserts' },
      { label: 'Finishes', value: 'Matte wraps, subtle foil branding, laser-engraved wood or acrylic' },
      { label: 'Personalisation', value: 'Company logos, individual recipient names, custom greeting inserts' },
      { label: 'Production Approach', value: 'Made to order · Suitable for team, client, and festive bulk runs' },
    ],
    'premium-packaging': [
      { label: 'Dimensions', value: 'Custom sizes available around exact product footprints' },
      { label: 'Material Options', value: 'High-density rigid board, precision MDF, clear acrylic viewing lids' },
      { label: 'Finishes', value: 'Laser-cut detailing, soft-touch textures, foil stamping, ribbon pulls' },
      { label: 'Personalisation', value: 'Brand crests, custom compartment layouts, tailored protective nests' },
      { label: 'Production Approach', value: 'Made to order · Pre-production sample coordination before bulk runs' },
    ],
    'mdf-creations': [
      { label: 'Dimensions', value: 'Custom sizes available — from tabletop keepsakes to architectural panels' },
      { label: 'Material Options', value: 'Precision laser-cut MDF and complementary wood veneers' },
      { label: 'Thickness Options', value: 'Tailored to structural design and project brief' },
      { label: 'Personalisation', value: 'Custom CAD patterns, engraving, layered lettering, brand marks' },
      { label: 'Production Approach', value: 'Made to order · Cut and assembled in-house' },
    ],
    'acrylic-creations': [
      { label: 'Dimensions', value: 'Custom sizes available to fit desk, counter, or wall placement' },
      { label: 'Material Options', value: 'Optical-grade clear, frosted, tinted, and mirror-finish cast acrylic' },
      { label: 'Thickness Options', value: 'Selected to suit structural span and visual weight' },
      { label: 'Finishes & Detailing', value: 'Polished edges, precision engraving, heat-bent forms, wood bases' },
      { label: 'Production Approach', value: 'Made to order · Brand logos and custom shapes supported' },
    ],
    'displays-signage': [
      { label: 'Dimensions', value: 'Custom sizes available for tabletop, retail counter, or feature walls' },
      { label: 'Material Options', value: 'Cast acrylic, precision MDF, brushed metal accents, hardwood bases' },
      { label: 'Finishes', value: 'Clear, frosted, dimensional lettering, backlit options on request' },
      { label: 'Personalisation', value: 'Corporate logos, directional copy, modular tiered layouts' },
      { label: 'Production Approach', value: 'Made to order · Engineered to exact site or fixture briefs' },
    ],
    'custom-solutions': [
      { label: 'Dimensions', value: 'Fully custom dimensions developed from your concept or drawings' },
      { label: 'Material Options', value: 'MDF, wood, rigid packaging board, optical cast acrylic' },
      { label: 'Finishes & Colours', value: 'Specified per project brief during design consultation' },
      { label: 'Personalisation', value: 'Custom branding, bespoke inserts, engraving, and one-off prototypes' },
      { label: 'Production Approach', value: 'Made to order · Pre-production approval before bulk manufacturing' },
    ],
  };

  // Deduplicate gallery entries where product.image equals one of the curated category references
  const rawGallery = galleryByCategory[category.id] || [];
  const seen = new Set<string>();
  const uniqueGallery = rawGallery.filter((g) => {
    if (seen.has(g.src)) return false;
    seen.add(g.src);
    return true;
  });

  return {
    tagline: category.tagline,
    shortDescription: product.description,
    description: `${product.description} Developed to order by Inkspyra Industries, each piece is proportioned, finished, and prepared around your material preferences, occasion, and branding requirements.`,
    mainImage: product.image,
    mainImageAlt: product.alt,
    gallery: uniqueGallery,
    variations: variationsByCategory[category.id] || [],
    sizesAndCustomization: specsByCategory[category.id] || [],
  };
}

/**
 * ============================================================================
 * PRODUCT-SPECIFIC OVERRIDES (Edit or extend any product right here!)
 * ============================================================================
 * Key = product `slug` (matches `id` in catalogData.ts).
 * When you shoot real photographs of a product, drop them in:
 *   public/images/products/<slug>/
 * and override `mainImage` / `gallery` below.
 */
export const PRODUCT_SHOWCASE_OVERRIDES: Record<string, ProductShowcaseOverride> = {
  'personalised-acrylic-nameplates': {
    tagline: 'Refined Clarity for Executive Desks & Branded Spaces.',
    description:
      'Custom-made acrylic nameplates balancing optical clarity with grounded hardwood or minimalist stand bases. Designed for executive desks, reception counters, studios, and personalised corporate gifting.',
    variations: [
      {
        index: '01',
        title: 'Clear Cast Desk Plates',
        description: 'Crystal-clear upright acrylic featuring crisp laser-engraved names, roles, and subtle emblems.',
      },
      {
        index: '02',
        title: 'Hardwood Base Editions',
        description: 'Clear or frosted acrylic slotted cleanly into warm solid timber bases for executive contrast.',
      },
      {
        index: '03',
        title: 'Frosted Architectural Plates',
        description: 'Diffused matte acrylic surfaces offering soft legibility under warm office lighting.',
      },
      {
        index: '04',
        title: 'Branded Corporate Series',
        description: 'Uniform multi-desk nameplate suites personalised per team member with company marks.',
      },
    ],
  },
  'acrylic-display-stands': {
    tagline: 'Clean Elevation That Keeps the Focus on Your Product.',
    description:
      'Precision-fabricated acrylic display stands designed to elevate retail merchandise, fragrances, jewellery, literature, and curated tabletop presentations with crisp flame-polished clarity.',
    variations: [
      {
        index: '01',
        title: 'Tiered Stands',
        description: 'Multi-level stepped risers creating depth and clear visual hierarchy across counters.',
      },
      {
        index: '02',
        title: 'Tabletop Stands',
        description: 'Compact freestanding plinths and angled holders sized for desks, receptions, and showcases.',
      },
      {
        index: '03',
        title: 'Retail Product Displays',
        description: 'Optical-grade boutique pedestals and display blocks built for jewellery, fragrance, and accessories.',
      },
      {
        index: '04',
        title: 'Branded Display Stands',
        description: 'Custom-engraved logo bases and mirror-accent risers reinforcing identity at point of display.',
      },
    ],
  },
  'mdf-wedding-invitation-boxes': {
    tagline: 'A Lasting Keepsake Before the Celebration Even Begins.',
    description:
      'Bespoke laser-cut MDF wedding invitation boxes crafted to hold invitation cards, dry fruits, sweets, or ceremonial accompaniments. Every lid pattern, crest, and interior divider is tailored to your wedding identity.',
    variations: [
      {
        index: '01',
        title: 'Traditional Decorative Boxes',
        description: 'Ornate floral and heritage latticework lids evoking timeless Indian celebration artistry.',
      },
      {
        index: '02',
        title: 'Premium Engraved Boxes',
        description: 'Precision-etched typography, couple monograms, and refined metallic crest plates.',
      },
      {
        index: '03',
        title: 'Customised Wedding Boxes',
        description: 'Made-to-measure compartments tailored for cards, sweet tins, glass jars, or dry fruits.',
      },
      {
        index: '04',
        title: 'Luxury Invitation Packaging',
        description: 'Coordinated rigid outer sleeves, velvet linings, and satin ribbon closures for grand gifting.',
      },
    ],
  },
  'wedding-invitation-boxes': {
    tagline: 'First Impressions Crafted to Be Treasured.',
    description:
      'Signature MDF and velvet-accented wedding invitation boxes designed with delicate laser-cut fretwork, personalised names, and wedding details — turning every invitation into an heirloom keepsake.',
    variations: [
      {
        index: '01',
        title: 'Traditional Decorative Boxes',
        description: 'Heritage filigree cut-work lids paired with soft neutral linings and warm metallic finishes.',
      },
      {
        index: '02',
        title: 'Premium Engraved Boxes',
        description: 'Personalised couple crests, names, and celebration dates cleanly engraved on lid plaques.',
      },
      {
        index: '03',
        title: 'Customised Wedding Boxes',
        description: 'Tailored internal cavities sized for invitations, dry fruits, favours, or glass jars.',
      },
      {
        index: '04',
        title: 'Luxury Invitation Packaging',
        description: 'Layered presentation ensembles finished with refined clasps and satin ribbon detailing.',
      },
    ],
  },
  'acrylic-office-signage': {
    tagline: 'Quiet Precision Across Every Corridor & Room.',
    description:
      'Architectural office and wayfinding signage fabricated in clear and frosted cast acrylic. Engineered for reception walls, meeting rooms, executive suites, and contemporary corporate interiors.',
    variations: [
      {
        index: '01',
        title: 'Meeting & Suite Plates',
        description: 'Clean room identification mounted with minimalist standoffs or flush architectural backing.',
      },
      {
        index: '02',
        title: 'Frosted Directional Boards',
        description: 'Low-glare matte surfaces providing effortless readability across bright hallways.',
      },
      {
        index: '03',
        title: 'Lobby & Reception Panels',
        description: 'Layered acrylic wall panels displaying company marks with crisp spatial depth.',
      },
      {
        index: '04',
        title: 'Tabletop Room Markers',
        description: 'Freestanding conference and desk identifiers suited for flexible workspaces.',
      },
    ],
  },
  'acrylic-awards-plaques': {
    tagline: 'Honouring Excellence in Crystal-Clear Form.',
    description:
      'Custom acrylic recognition trophies, appreciation plaques, and milestone awards combining diamond-faceted clarity with weighted accent bases — made for corporate summits, anniversaries, and team recognition.',
    variations: [
      {
        index: '01',
        title: 'Faceted Achievement Awards',
        description: 'Geometric upright trophies crafted to catch studio and stage lighting cleanly.',
      },
      {
        index: '02',
        title: 'Appreciation Plaques',
        description: 'Minimalist framed or freestanding engraved recognition pieces for key partners.',
      },
      {
        index: '03',
        title: 'Weighted Base Editions',
        description: 'Clear cast forms seated on brushed metallic-tone or warm hardwood plinths.',
      },
      {
        index: '04',
        title: 'Annual Recognition Series',
        description: 'Coordinated trophy families personalised with individual names, titles, and event years.',
      },
    ],
  },
  'acrylic-table-decor': {
    tagline: 'Sculptural Accents That Catch Every Glow.',
    description:
      'Bespoke acrylic table numbers, mirrored celebration lettering, and illuminated tabletop accents designed to elevate weddings, gala dinners, milestone events, and curated hospitality tables.',
    variations: [
      {
        index: '01',
        title: 'Mirrored Script Centerpieces',
        description: 'Laser-cut gold or silver mirror acrylic lettering paired with crystal-clear bases.',
      },
      {
        index: '02',
        title: 'Arched Table Numbers',
        description: 'Refined arched silhouettes engraved with floral accents and guest table numbering.',
      },
      {
        index: '03',
        title: 'Illuminated Stand Editions',
        description: 'Acrylic plaques paired with warm-glow wooden bases for evening reception tables.',
      },
      {
        index: '04',
        title: 'Custom Event Signage Sets',
        description: 'Matching welcome markers, menu holders, and directional tabletop cues.',
      },
    ],
  },
  'mdf-decorative-boxes': {
    tagline: 'Architectural Fretwork Meets Warm Tactile Craft.',
    description:
      'Laser-cut MDF decorative keepsake boxes showcasing intricate latticework lids, finger-joint construction, and tailored latch closures — built for luxury gifting, home presentation, and retail packaging.',
    variations: [
      {
        index: '01',
        title: 'Arabesque Lattice Keepsakes',
        description: 'Fine scrollwork panels revealing warm interior tones and intricate shadow patterns.',
      },
      {
        index: '02',
        title: 'Partitioned Gift Chests',
        description: 'Removable or fixed internal dividers suited for curated dry fruits and hampers.',
      },
      {
        index: '03',
        title: 'Engraved Branded Boxes',
        description: 'Logo crests and custom inscriptions cleanly etched directly into lid surfaces.',
      },
      {
        index: '04',
        title: 'Hinged & Clasp Enclosures',
        description: 'Refined brass-tone hinges, clasps, and latch fittings completing the heirloom feel.',
      },
    ],
  },
  'mdf-gift-hampers': {
    tagline: 'Structured Abundance for Festive & Wedding Gifting.',
    description:
      'Multi-compartment MDF gift hampers designed to hold gourmet dry fruits, glass jars, artisanal treats, and curated festive assortments with refined stability and memorable unboxing.',
    variations: [
      {
        index: '01',
        title: 'Multi-Compartment Dry Fruit Boxes',
        description: 'Precision dividers presenting almonds, cashews, pistachios, and treats cleanly.',
      },
      {
        index: '02',
        title: 'Jar & Assortment Hampers',
        description: 'Deep rigid MDF cavities engineered to cradle glass jars securely in transit.',
      },
      {
        index: '03',
        title: 'Acrylic Viewing Lid Styles',
        description: 'Transparent display tops tied with satin ribbons for immediate shelf and gift appeal.',
      },
      {
        index: '04',
        title: 'Bespoke Festive Editions',
        description: 'Custom-branded exterior sleeves and inner plates prepared for Diwali and corporate runs.',
      },
    ],
  },
};

/** Build canonical URL for any product showcase page */
export function getProductUrl(categoryId: string, productSlug: string): string {
  return `/catalog/${categoryId}/${productSlug}`;
}

/** Generate complete list of ProductShowcase records across all 7 categories */
export function getAllProductShowcases(): ProductShowcase[] {
  const result: ProductShowcase[] = [];

  for (const category of CATALOG_CATEGORIES) {
    category.products.forEach((product, idx) => {
      const defaults = buildCategoryDefaults(category, product);
      const override = PRODUCT_SHOWCASE_OVERRIDES[product.id] || {};
      const siblings = category.products
        .filter((p) => p.id !== product.id)
        .slice(0, 3)
        .map((p) => p.id);

      result.push({
        slug: product.id,
        name: override.name ?? product.title,
        categoryId: category.id,
        categoryName: category.name,
        categoryIndex: category.index,
        tagline: override.tagline ?? defaults.tagline,
        shortDescription: override.shortDescription ?? defaults.shortDescription,
        description: override.description ?? defaults.description,
        mainImage: override.mainImage ?? defaults.mainImage,
        mainImageAlt: override.mainImageAlt ?? defaults.mainImageAlt,
        gallery: override.gallery ?? defaults.gallery,
        variations: override.variations ?? defaults.variations,
        sizesAndCustomization:
          override.sizesAndCustomization ?? defaults.sizesAndCustomization,
        displayOrder: override.displayOrder ?? idx + 1,
        published: override.published ?? true,
        relatedSlugs: override.relatedSlugs ?? siblings,
      });
    });
  }

  return result;
}

/** Look up a single published ProductShowcase by category slug & product slug */
export function getProductShowcase(
  categoryId: string,
  productSlug: string
): ProductShowcase | null {
  const all = getAllProductShowcases();
  return (
    all.find(
      (p) =>
        p.published &&
        p.categoryId === categoryId &&
        p.slug === productSlug
    ) || null
  );
}

/** Look up sibling/related published showcases for cross-discovery */
export function getRelatedProductShowcases(
  product: ProductShowcase,
  limit = 3
): ProductShowcase[] {
  const all = getAllProductShowcases().filter((p) => p.published);
  const picked = product.relatedSlugs
    .map((slug) =>
      all.find((p) => p.categoryId === product.categoryId && p.slug === slug)
    )
    .filter((p): p is ProductShowcase => Boolean(p));

  if (picked.length >= limit) return picked.slice(0, limit);

  const extras = all.filter(
    (p) =>
      p.slug !== product.slug &&
      p.categoryId === product.categoryId &&
      !picked.some((x) => x.slug === p.slug)
  );
  return [...picked, ...extras].slice(0, limit);
}

/** Validate whether a raw pathname is a valid /catalog/<category>/<product> route */
export function parseProductRoute(
  rawPath: string
): { categoryId: string; productSlug: string } | null {
  if (!rawPath) return null;
  const clean = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '');
  const parts = clean.split('/').filter(Boolean);
  if (parts.length !== 3 || parts[0] !== 'catalog') return null;

  const [, categoryId, productSlug] = parts;
  const match = getProductShowcase(categoryId, productSlug);
  return match ? { categoryId, productSlug } : null;
}
