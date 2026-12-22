export interface CatalogProduct {
  id: string;
  title: string;
  categoryLabel: string;
  description: string;
  image: string;
  alt: string;
}

export interface CatalogCategory {
  id: string;
  index: string;
  name: string;
  shortName: string;
  eyebrow: string;
  tagline: string;
  headingPrefix: string;
  headingHighlight: string;
  headingSuffix?: string;
  description: string;
  coverImage: string;
  coverAlt: string;
  materialNote: string;
  iconType: 'rings' | 'gift' | 'packaging' | 'mdf' | 'acrylic' | 'signage' | 'star';
  products: CatalogProduct[];
}

export const CATALOG_CRAFT_STEPS = [
  {
    index: '01',
    title: 'Design & Prototyping',
    caption: 'Bespoke CAD structural layouts, compartment planning, and material pairing tailored to your brief.',
    image: '/images/proc-design.jpg',
    alt: 'Inkspyra design desk with custom packaging blueprints and material swatches',
  },
  {
    index: '02',
    title: 'Precision Laser Cutting',
    caption: 'Clean architectural edges, intricate fretwork, and sharp brand engraving across fine MDF and wood.',
    image: '/images/proc-laser.jpg',
    alt: 'Precision CNC laser cutting intricate geometric patterns in MDF',
  },
  {
    index: '03',
    title: 'Acrylic Fabrication',
    caption: 'Optical-grade cast acrylic shaped with flame-polished clarity, heat bending, and crisp detailing.',
    image: '/images/proc-acrylic.jpg',
    alt: 'Custom clear acrylic fabrication and edge polishing workshop',
  },
  {
    index: '04',
    title: 'Finishing & Quality Check',
    caption: 'Hand-assembled hardware, satin pulls, and piece-by-piece inspection prior to pan-India dispatch.',
    image: '/images/proc-quality.jpg',
    alt: 'Quality inspection of finished luxury gift boxes before dispatch',
  },
];

export const CATALOG_CATEGORIES: CatalogCategory[] = [
  {
    id: 'luxury-wedding',
    index: '01',
    name: 'Luxury Wedding Collections',
    shortName: 'Wedding',
    eyebrow: 'LUXURY WEDDING COLLECTIONS',
    tagline: 'Made for Moments That Last Forever.',
    headingPrefix: 'Elegant Creations for',
    headingHighlight: 'Your Special Day',
    description: 'Premium wedding packaging, hampers, and décor solutions crafted to honour every celebration with quiet grandeur.',
    coverImage: '/images/cat-wedding.jpg',
    coverAlt: 'Luxury gold filigree laser-cut wedding invitation boxes resting on cream linen with almonds',
    materialNote: 'Velvet · Filigree Brass Finish · Precision MDF',
    iconType: 'rings',
    products: [
      {
        id: 'wedding-invitation-boxes',
        title: 'Wedding Invitation Boxes',
        categoryLabel: 'Luxury Wedding',
        description: 'Premium MDF invitation boxes with intricate laser-cut patterns, personalised names and wedding details.',
        image: '/images/catalog-luxury-wedding-invitation-box.jpg',
        alt: 'Open warm ivory linen luxury wedding invitation box with laser-cut arched botanical lid panel and blank deckle-edge cards tied in champagne silk ribbon'
      },
      {
        id: 'wedding-hampers',
        title: 'Wedding Hampers',
        categoryLabel: 'Luxury Wedding',
        description: 'Luxury dry-fruit hampers with custom compartment gift boxes and premium wedding presentation.',
        image: '/images/catalog-premium-dry-fruit-box.jpg',
        alt: 'Four-compartment luxury wood dry-fruit wedding hamper tied with burgundy satin ribbon'
      },
      {
        id: 'return-gift-packaging',
        title: 'Return Gift Packaging',
        categoryLabel: 'Luxury Wedding',
        description: 'Decorative return gift boxes and personalised guest gifting solutions in elegant laser-cut designs.',
        image: '/images/catalog-laser-cut-decorative-box.jpg',
        alt: 'Intricate glowing laser-cut MDF keepsake return gift box on ivory velvet'
      },
      {
        id: 'ceremonial-trays-platters',
        title: 'Ceremonial Trays & Platters',
        categoryLabel: 'Luxury Wedding',
        description: 'MDF decorative serving and presentation trays for ritual offerings and premium event styling.',
        image: '/images/catalog-wedding-ceremonial-trays.jpg',
        alt: 'Luxury ivory laser-cut floral jaali ceremonial wedding tray with brass accents, crystal dry-fruit jars, keepsake box, and engraved octagonal platter on travertine'
      },
      {
        id: 'event-decor-table-elements',
        title: 'Event Décor & Table Elements',
        categoryLabel: 'Luxury Wedding',
        description: 'Mirrored acrylic centerpieces, illuminated bases, table markers, and custom event styling elements.',
        image: '/images/catalog-wedding-acrylic-mdf-table-elements.jpg',
        alt: 'Studio collection of custom acrylic and MDF wedding table elements including frosted acrylic arched table number 08 in walnut base, clear acrylic risers, champagne mirror floral cutout, and laser-cut ivory MDF card box'
      },
      {
        id: 'custom-wedding-sets',
        title: 'Custom Wedding Sets',
        categoryLabel: 'Luxury Wedding',
        description: 'Coordinated bespoke wedding packaging collections and personalized celebration gift products.',
        image: '/images/catalog-custom-wedding-collection.jpg',
        alt: 'Coordinated bespoke wedding packaging set with stacked ivory rigid boxes, velvet hatbox, fretwork hamper tray with favor jars, linen invitation box, and silk potli'
      }
    ]
  },
  {
    id: 'corporate-gifting',
    index: '02',
    name: 'Corporate Gifting',
    shortName: 'Corporate',
    eyebrow: 'CORPORATE GIFTING',
    tagline: 'Thoughtful Gifts. Lasting Impressions.',
    headingPrefix: 'Thoughtful Gifting.',
    headingHighlight: 'Lasting Impressions.',
    description: 'Distinctive corporate gifting solutions designed to celebrate relationships, recognise achievements and represent your brand.',
    coverImage: '/images/catalog-executive-gift-set.jpg',
    coverAlt: 'Open deep navy executive corporate gift box holding leather notebook, gold pen, and brass keychain',
    materialNote: 'Rigid Board · Brushed Metal · Hot Foil',
    iconType: 'gift',
    products: [
      {
        id: 'executive-gift-sets',
        title: 'Executive Gift Sets',
        categoryLabel: 'Corporate Gifting',
        description: 'Premium corporate gift combinations, custom presentation boxes with executive desk accessories.',
        image: '/images/catalog-executive-gift-set.jpg',
        alt: 'Luxury matte navy executive gift set with gold pen, leather notebook, and brass keychain'
      },
      {
        id: 'corporate-welcome-kits',
        title: 'Corporate Welcome Kits',
        categoryLabel: 'Corporate Gifting',
        description: 'Employee onboarding gift sets, branded desk accessories, insulated drinkware, and bespoke packaging.',
        image: '/images/catalog-corporate-welcome-kit.jpg',
        alt: 'Matte black corporate welcome kit with thermal flask, journal, and pen'
      },
      {
        id: 'dry-fruit-festive-hampers',
        title: 'Dry Fruit & Festive Hampers',
        categoryLabel: 'Corporate Gifting',
        description: 'Premium multi-compartment hampers, glass dry fruit jars, and custom festive celebration packaging.',
        image: '/images/catalog-dry-fruit-festive-hamper.jpg',
        alt: 'Festive corporate gift hamper with roasted dry fruits and gold foil accents'
      },
      {
        id: 'personalised-desk-accessories',
        title: 'Personalised Desk Accessories',
        categoryLabel: 'Corporate Gifting',
        description: 'Custom nameplates, desk organisers, cardholders, and branded executive accessories.',
        image: '/images/acrylic-nameplate.jpg',
        alt: 'Crystal clear executive acrylic nameplate with solid hardwood walnut base'
      },
      {
        id: 'awards-recognition-gifts',
        title: 'Awards & Recognition Gifts',
        categoryLabel: 'Corporate Gifting',
        description: 'Custom acrylic achievement awards, appreciation plaques, and weighted brass recognition displays.',
        image: '/images/catalog-awards-recognition.jpg',
        alt: 'Diamond-cut clear acrylic corporate achievement trophy with brushed gold base'
      },
      {
        id: 'branded-promotional-gifts',
        title: 'Branded Promotional Gifts',
        categoryLabel: 'Corporate Gifting',
        description: 'Custom corporate merchandise packaging, laser-etched timber gift boxes, and presentation sets.',
        image: '/images/catalog-branded-promotional-gifts.jpg',
        alt: 'Royal navy corporate promotional gift boxes with gold ribbon and wooden stationery'
      }
    ]
  },
  {
    id: 'premium-packaging',
    index: '03',
    name: 'Premium Packaging',
    shortName: 'Packaging',
    eyebrow: 'PREMIUM PACKAGING',
    tagline: 'Packaging That Elevates Every Experience.',
    headingPrefix: 'Packaging That',
    headingHighlight: 'Makes an Impression.',
    description: 'Distinctive packaging crafted to elevate product presentation through thoughtful design, intricate detailing and premium finishes.',
    coverImage: '/images/catalog-premium-dry-fruit-box.jpg',
    coverAlt: 'Four-compartment luxury wooden gift box with clear acrylic lid and burgundy satin ribbon',
    materialNote: 'Fine Timber · Clear Acrylic Lids · Custom Inserts',
    iconType: 'packaging',
    products: [
      {
        id: 'luxury-mdf-gift-boxes',
        title: 'Luxury MDF Gift Boxes',
        categoryLabel: 'Premium Packaging',
        description: 'Handcrafted wooden presentation boxes with gold foil detailing and bespoke velvet-lined interiors.',
        image: '/images/cat-wedding.jpg',
        alt: 'Luxury gold filigree laser-cut MDF gift box with velvet lining'
      },
      {
        id: 'laser-cut-decorative-boxes',
        title: 'Laser-Cut Decorative Boxes',
        categoryLabel: 'Premium Packaging',
        description: 'Intricate floral and geometric arabesque fretwork boxes with warm internal tone and precision joinery.',
        image: '/images/catalog-laser-cut-decorative-box.jpg',
        alt: 'Intricate laser-cut fretwork decorative wooden keepsake box on ivory velvet'
      },
      {
        id: 'premium-dry-fruit-boxes',
        title: 'Premium Dry Fruit Boxes',
        categoryLabel: 'Premium Packaging',
        description: 'Multi-compartment presentation boxes with transparent crystal acrylic lids and satin ribbon ties.',
        image: '/images/catalog-packaging-dry-fruit-boxes.jpg',
        alt: 'Open ivory linen-textured luxury dry-fruit gift box with brass hardware and six divided trays holding almonds, cashews, pistachios, walnuts, golden raisins, dates, and figs'
      },
      {
        id: 'custom-product-packaging',
        title: 'Custom Product Packaging',
        categoryLabel: 'Premium Packaging',
        description: 'Tailored rigid packaging, die-cut protective inserts, and precision corporate brand embossing.',
        image: '/images/catalog-custom-product-packaging.jpg',
        alt: 'Open matte midnight-navy bespoke rigid box with blind-embossed lid and multi-layered champagne-ivory precision die-cut protective insert cradling corporate products'
      },
      {
        id: 'rigid-presentation-boxes',
        title: 'Rigid Presentation Boxes',
        categoryLabel: 'Premium Packaging',
        description: 'High-density rigid presentation boxes with magnetic closures, gold hot foil, and soft-touch finish.',
        image: '/images/cat-corporate.jpg',
        alt: 'Deep navy rigid presentation gift box with gold crest and magnetic closure'
      },
      {
        id: 'personalised-brand-packaging',
        title: 'Personalised Brand Packaging',
        categoryLabel: 'Premium Packaging',
        description: 'Bespoke corporate brand packaging with metallic hot stamping, custom textures, and ribbon pulls.',
        image: '/images/catalog-personalised-brand-packaging.jpg',
        alt: 'Coordinated luxury corporate branded packaging ensemble featuring champagne-gold hot-foil stamping, textured linen navy magnetic box with grosgrain ribbon pull tab, cotton drawer box with satin pull loop, and ivory ribboned box'
      }
    ]
  },
  {
    id: 'mdf-creations',
    index: '04',
    name: 'MDF Creations',
    shortName: 'MDF',
    eyebrow: 'MDF CREATIONS',
    tagline: 'Precision Crafted. Beautifully Designed.',
    headingPrefix: 'Precision Cut.',
    headingHighlight: 'Beautifully Crafted.',
    description: 'Versatile MDF creations shaped through detailed laser cutting, engraving and custom architectural fabrication.',
    coverImage: '/images/catalog-mdf-decorative-panels.jpg',
    coverAlt: 'Architectural backlit geometric laser-cut MDF decorative wall panel in warm minimalist interior',
    materialNote: 'CNC Laser · Engraved Detail · Architectural Screens',
    iconType: 'mdf',
    products: [
      {
        id: 'mdf-decorative-boxes',
        title: 'MDF Decorative Boxes',
        categoryLabel: 'MDF Creations',
        description: 'Precision laser-cut wooden boxes, intricate geometric lattice filigree, and magnetic latch closures.',
        image: '/images/catalog-laser-cut-decorative-box.jpg',
        alt: 'Laser-cut MDF decorative wooden box with arabesque lattice work'
      },
      {
        id: 'mdf-wedding-invitation-boxes',
        title: 'MDF Wedding Invitation Boxes',
        categoryLabel: 'MDF Creations',
        description: 'Bespoke invitation boxes with floral jali patterns, gold metallic inserts, and personalized engravings.',
        image: '/images/mdf-wedding-invitation-boxes-new.jpg',
        alt: 'Open ivory matte-duco rigid MDF Indian wedding invitation box with brass hinges and clasp, laser-cut arched jaali lid panel, deep maroon velvet cavity, and ribbon-banded blind-embossed ivory invitation suite'
      },
      {
        id: 'mdf-gift-hampers',
        title: 'MDF Gift Hampers',
        categoryLabel: 'MDF Creations',
        description: 'Multi-tier festive hampers, custom internal dividers, and durable laser-joined corners.',
        image: '/images/mdf-gift-hampers-new.jpg',
        alt: 'Two-tone matte navy and champagne-beige duco-painted rigid MDF gift hamper tray with oval cutout side handles, brass corner brackets, front laser-cut jaali fretwork, slotted MDF dividers, and curated dry-fruit jars, candle, and keepsake boxes'
      },
      {
        id: 'mdf-desk-organisers',
        title: 'MDF Desk Organisers',
        categoryLabel: 'MDF Creations',
        description: 'Modular desktop stationery storage, pen caddies, mobile docks, and business card slots.',
        image: '/images/catalog-mdf-desk-organisers.jpg',
        alt: 'Precision laser-cut walnut and birch MDF multi-tier desk organiser'
      },
      {
        id: 'mdf-decorative-panels',
        title: 'MDF Decorative Panels',
        categoryLabel: 'MDF Creations',
        description: 'Architectural jali screens, geometric fretwork wall panels, and interior partition motifs.',
        image: '/images/catalog-mdf-decorative-panels.jpg',
        alt: 'Architectural laser-cut MDF geometric decorative wall panel with backlighting'
      },
      {
        id: 'mdf-custom-cutouts',
        title: 'MDF Custom Cutouts',
        categoryLabel: 'MDF Creations',
        description: 'Laser-cut 2D and 3D wooden shapes, dimensional lettering, and bespoke event backdrop motifs.',
        image: '/images/proc-laser.jpg',
        alt: 'Laser-cutting precision machine producing custom MDF decorative cutouts'
      },
      {
        id: 'mdf-trays-platters',
        title: 'MDF Trays & Platters',
        categoryLabel: 'MDF Creations',
        description: 'Laser-crafted serving trays, intricate fretwork borders, and reinforced ergonomic handles.',
        image: '/images/mdf-trays-and-platters-new.jpg',
        alt: 'Four-piece engineered MDF serveware collection featuring a rectangular navy geometric serving tray with cutout handles, a scalloped round ivory tray with brass handles, a low-profile oval sage-and-ivory enameled MDF platter, and a round floral MDF platter'
      },
      {
        id: 'mdf-event-decor',
        title: 'MDF Event Décor',
        categoryLabel: 'MDF Creations',
        description: 'Custom celebration centerpieces, illuminated keepsake boxes, and bespoke celebration styling elements.',
        image: '/images/catalog-premium-dry-fruit-box.jpg',
        alt: 'Custom MDF celebration presentation box with clear acrylic lid and satin ribbon'
      }
    ]
  },
  {
    id: 'acrylic-creations',
    index: '05',
    name: 'Acrylic Creations',
    shortName: 'Acrylic',
    eyebrow: 'ACRYLIC CREATIONS',
    tagline: 'Where Clarity Meets Creativity.',
    headingPrefix: 'Designed to',
    headingHighlight: 'Stand Out.',
    description: 'Custom acrylic products combining optical clarity, clean detailing, precision fabrication and refined presentation.',
    coverImage: '/images/catalog-acrylic-product-displays.jpg',
    coverAlt: 'Illuminated crystal-clear cylindrical acrylic display plinth showcasing a fragrance bottle in a boutique',
    materialNote: 'Optical Cast Acrylic · Flame-Polished Edges',
    iconType: 'acrylic',
    products: [
      {
        id: 'personalised-acrylic-nameplates',
        title: 'Personalised Acrylic Nameplates',
        categoryLabel: 'Acrylic Creations',
        description: 'Crystal-clear cast acrylic desk nameplates, solid hardwood base, and precision laser engraving.',
        image: '/images/acrylic-nameplate.jpg',
        alt: 'Personalized crystal-clear acrylic desk nameplate with wood stand'
      },
      {
        id: 'acrylic-office-signage',
        title: 'Acrylic Office Signage',
        categoryLabel: 'Acrylic Creations',
        description: 'Minimalist corporate signage, frosted finishes, and architectural stainless steel standoffs.',
        image: '/images/acrylic-sign.jpg',
        alt: 'Minimalist crystal-clear conference room acrylic office sign'
      },
      {
        id: 'acrylic-display-stands',
        title: 'Acrylic Display Stands',
        categoryLabel: 'Acrylic Creations',
        description: 'Multi-tier showcase risers, flame-polished edges, and optical-grade UV-resistant clarity.',
        image: '/images/acrylic-display.jpg',
        alt: 'Laser cut gold and transparent custom acrylic showcase displays'
      },
      {
        id: 'acrylic-awards-plaques',
        title: 'Acrylic Awards & Recognition Plaques',
        categoryLabel: 'Acrylic Creations',
        description: 'Diamond-faceted recognition awards, frosted geometric accents, and weighted gold pedestals.',
        image: '/images/catalog-acrylic-awards-plaques.jpg',
        alt: 'Faceted crystal-clear acrylic appreciation plaque with champagne gold base'
      },
      {
        id: 'acrylic-table-decor',
        title: 'Acrylic Table Décor',
        categoryLabel: 'Acrylic Creations',
        description: 'Mirrored gold and silver centerpieces, table numbers, and bespoke celebratory accents.',
        image: '/images/acrylic-decor.jpg',
        alt: 'Laser-cut gold mirror acrylic Happy Birthday event centerpiece'
      },
      {
        id: 'acrylic-product-displays',
        title: 'Acrylic Product Displays',
        categoryLabel: 'Acrylic Creations',
        description: 'Bespoke retail showcase pedestals, illuminated counter display plinths, and anti-scratch coatings.',
        image: '/images/catalog-acrylic-product-displays.jpg',
        alt: 'Illuminated clear acrylic cylindrical showcase pedestal for luxury products'
      },
      {
        id: 'custom-acrylic-cutouts',
        title: 'Custom Acrylic Cutouts',
        categoryLabel: 'Acrylic Creations',
        description: 'Precision CNC laser cut corporate logos, dimensional signage lettering, and branding silhouettes.',
        image: '/images/proc-acrylic.jpg',
        alt: 'Precision fabrication and edge polishing of custom acrylic cutouts'
      },
      {
        id: 'branded-acrylic-accessories',
        title: 'Branded Acrylic Accessories',
        categoryLabel: 'Acrylic Creations',
        description: 'Executive desk organizers, branded acrylic coasters, card stands, and desktop stationery.',
        image: '/images/acrylic-sign.jpg',
        alt: 'Branded frosted and clear acrylic office accessories with precision laser detailing'
      }
    ]
  },
  {
    id: 'displays-signage',
    index: '06',
    name: 'Displays & Signage',
    shortName: 'Signage',
    eyebrow: 'DISPLAYS & SIGNAGE',
    tagline: 'Make Your Brand Impossible to Miss.',
    headingPrefix: 'Make Your Brand',
    headingHighlight: 'Impossible to Miss.',
    description: 'Custom display and signage solutions engineered to bring brand spaces, products and architectural environments to life.',
    coverImage: '/images/catalog-corporate-logo-displays.jpg',
    coverAlt: 'Dimensional brushed gold corporate logo display with warm halo LED backlighting on fluted wood wall',
    materialNote: 'Dimensional Letters · Halo Lighting · Retail Plinths',
    iconType: 'signage',
    products: [
      {
        id: 'reception-office-signage',
        title: 'Reception & Office Signage',
        categoryLabel: 'Displays & Signage',
        description: 'Architectural lobby identification, illuminated dimensional lettering, and premium brushed accents.',
        image: '/images/cat-signage.jpg',
        alt: 'Architectural dimensional illuminated signage for corporate headquarters'
      },
      {
        id: 'corporate-logo-displays',
        title: 'Corporate Logo Displays',
        categoryLabel: 'Displays & Signage',
        description: '3D dimensional brushed gold metal and acrylic corporate logo letters with warm LED halo backlighting.',
        image: '/images/catalog-corporate-logo-displays.jpg',
        alt: '3D dimensional brushed gold corporate logo with warm LED halo backlighting on fluted wood wall'
      },
      {
        id: 'acrylic-display-stands-signage',
        title: 'Acrylic Display Stands',
        categoryLabel: 'Displays & Signage',
        description: 'Crystal-clear counter risers, brochure holders, and point-of-sale product stands.',
        image: '/images/acrylic-display.jpg',
        alt: 'Multi-tier acrylic retail display stands with flame-polished edges'
      },
      {
        id: 'retail-product-displays',
        title: 'Retail Product Displays',
        categoryLabel: 'Displays & Signage',
        description: 'Modern stepped luxury retail display riser stands combining clear acrylic tiers with polished wood.',
        image: '/images/catalog-retail-product-displays.jpg',
        alt: 'Stepped acrylic and walnut retail product display riser in luxury boutique'
      },
      {
        id: 'event-exhibition-signage',
        title: 'Event & Exhibition Signage',
        categoryLabel: 'Displays & Signage',
        description: 'Freestanding branded totems, expo directional boards, and welcome entrance signage.',
        image: '/images/event-exhibition-signage-new.jpg',
        alt: 'Corporate exhibition signage ensemble in a sunlit limestone and ribbed-oak atrium featuring a freestanding chamfered muted-navy branding totem with brass side trim and raised 3D SOLVANE lettering, a framed warm-ivory directional wayfinding board with Registration, Conference Hall, and Exhibition Zone arrows, and a frosted-acrylic Welcome SOLVANE EXPO sign on a stepped navy plinth'
      },
      {
        id: 'tabletop-branding-displays',
        title: 'Tabletop Branding Displays',
        categoryLabel: 'Displays & Signage',
        description: 'Compact executive meeting room displays, conference table markers, and QR standees.',
        image: '/images/table-top-branding-display-new.jpg',
        alt: 'Three compact tabletop branding displays on a pale travertine reception counter: a clear beveled optical acrylic stand in a navy MDF groove base, an angled champagne-beige MDF stand with raised 3D navy lettering, and a small frosted acrylic reception plaque in a walnut base'
      },
      {
        id: 'decorative-name-boards',
        title: 'Decorative Name Boards',
        categoryLabel: 'Displays & Signage',
        description: 'Executive cabin door plates, architectural floor directory boards, and directional plaques.',
        image: '/images/decorative-name-boards-new.jpg',
        alt: 'Three layered decorative entrance name boards showcasing a navy and champagne-beige MDF plaque with brass standoffs, an arched frosted acrylic plaque with 3D navy lettering, and a walnut MDF and ivory acrylic studio board on a travertine ledge'
      },
      {
        id: 'custom-architectural-displays',
        title: 'Custom Architectural Displays',
        categoryLabel: 'Displays & Signage',
        description: 'Bespoke multi-layered architectural wall feature installations crafted from laser-cut wood and acrylic.',
        image: '/images/catalog-custom-architectural-displays.jpg',
        alt: 'Multi-layered architectural wood and illuminated acrylic wall installation in corporate boardroom'
      }
    ]
  },
  {
    id: 'custom-solutions',
    index: '07',
    name: 'Custom Solutions',
    shortName: 'Custom',
    eyebrow: 'CUSTOM SOLUTIONS',
    tagline: 'Your Vision. Our Craftsmanship.',
    headingPrefix: 'Your Vision.',
    headingHighlight: 'Our Craftsmanship.',
    description: 'Made-to-order manufacturing solutions developed around your exact dimensions, materials, finishes and brand requirements.',
    coverImage: '/images/about-workshop.jpg',
    coverAlt: 'Master craftsman hand-assembling a finger-joint wooden presentation box inside the Inkspyra workshop',
    materialNote: 'Made to Order · Custom Tooling · Bulk Production',
    iconType: 'star',
    products: [
      {
        id: 'custom-mdf-products',
        title: 'Custom MDF Products',
        categoryLabel: 'Custom Solutions',
        description: 'Bespoke laser-cut wooden assemblies, tailored dimensions, specialty joinery, and custom finishes.',
        image: '/images/proc-laser.jpg',
        alt: 'Precision laser cutting of bespoke custom MDF product assemblies'
      },
      {
        id: 'custom-acrylic-products',
        title: 'Custom Acrylic Products',
        categoryLabel: 'Custom Solutions',
        description: 'Bespoke fabrication, heat-bent acrylic shapes, frosted, tinted and optical-grade clear acrylics.',
        image: '/images/proc-acrylic.jpg',
        alt: 'Custom precision acrylic fabrication and edge finishing'
      },
      {
        id: 'bespoke-packaging-solutions',
        title: 'Bespoke Packaging Solutions',
        categoryLabel: 'Custom Solutions',
        description: 'Made-to-order luxury rigid packaging, magnetic latches, custom die-cut foam nests, and gold foil.',
        image: '/images/custom-bespoke-packaging-solution.jpg',
        alt: 'Open warm ivory-champagne linen rigid presentation box with single magnetic closure flap, subtle satin gold foil pinstripe border, flush brass magnetic contact points, champagne grosgrain pull tab, and precision die-cut deep navy velvet-flocked EVA foam insert compartments on travertine'
      },
      {
        id: 'personalised-corporate-gifts-custom',
        title: 'Personalised Corporate Gifts',
        categoryLabel: 'Custom Solutions',
        description: 'End-to-end custom branded gifting combinations, custom packaging, and branded merchandise.',
        image: '/images/catalog-executive-gift-set.jpg',
        alt: 'Personalized bespoke corporate gift combination set'
      },
      {
        id: 'custom-laser-cut-designs',
        title: 'Custom Laser-Cut Designs',
        categoryLabel: 'Custom Solutions',
        description: 'Complex geometric CAD patterns, architectural screens, decorative art pieces, and custom logos.',
        image: '/images/proc-quality.jpg',
        alt: 'Custom laser-cut precision patterns and quality inspection'
      },
      {
        id: 'made-to-order-display-solutions',
        title: 'Made-to-Order Display Solutions',
        categoryLabel: 'Custom Solutions',
        description: 'Full retail store display fixtures, custom exhibition setups, illuminated plinths, and vitrines.',
        image: '/images/custom-made-to-order-display-solution.jpg',
        alt: 'Bespoke retail display and exhibition installation featuring an illuminated frosted cast-acrylic plinth with brushed brass trim and glass vitrine, a fluted ivory and travertine display counter with clear acrylic riser, and a modular backdrop with lit alcove, slatted white oak fins, and tonal curved-line matte navy panel'
      }
    ]
  }
];
