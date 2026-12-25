export interface ExecutiveGiftSetDetail {
  label: string;
  value: string;
}

export interface ExecutiveGiftSetProduct {
  slug: string;
  name: string;
  shortLine: string;
  description: string;
  image: string;
  alt: string;
  details: ExecutiveGiftSetDetail[];
}

export const EXECUTIVE_GIFT_SETS_BASE_PATH =
  '/catalog/corporate-gifting/executive-gift-sets';

export const EXECUTIVE_GIFT_SETS_ITEMS: ExecutiveGiftSetProduct[] = [
  {
    slug: 'executive-signature-desk-set',
    name: 'The Executive Signature Desk Set',
    shortLine:
      'Navy and charcoal desk organiser gift set pairing executive stationery with personalised desk essentials.',
    description:
      'Designed for executive desks and leadership appointments, this hinged presentation box transforms neatly into a permanent workspace organiser. Finished in deep ink-navy matte lacquer with brushed-gunmetal hardware and a blank metallic front nameplate, its charcoal suede-lined compartments house a stitched navy leatherette notebook, weighted metal rollerball pen, slim business card holder, anodized desk organiser block, and a frosted-acrylic nameplate seated on a solid dark-walnut base.',
    image: '/images/executive-gift-sets/executive-signature-desk-set.webp',
    alt: 'Open deep ink-navy matte lacquered MDF executive desk gift box on honed warm-grey stone, propped on brushed-gunmetal hinges with dark grey ribbon stays and a blank brushed silver-champagne front nameplate, matte charcoal suede interior holding a navy stitched leatherette A5 notebook with elastic strap, charcoal and gunmetal rollerball pen, slim gunmetal and leatherette business card holder, anodized charcoal desk organiser block, and blank frosted-acrylic nameplate in a dark-walnut base',
    details: [
      {
        label: 'Use Case',
        value: 'Executive desk gifting, director appointments, senior manager recognition & boardroom presentations',
      },
      {
        label: 'Design Highlights',
        value: 'Deep ink-navy & matte charcoal palette, hinged desk-organiser layout, stitched leatherette notebook, rollerball pen, slim card holder, desk block & acrylic nameplate',
      },
      {
        label: 'Structure & Materials',
        value: 'Matte lacquered rigid MDF box, brushed-gunmetal rear hinges with dark ribbon stays, charcoal suede-lined fitted compartments, walnut & frosted-acrylic nameplate accents',
      },
      {
        label: 'Indicative Scale',
        value: 'Conceptual ~12 × 9 × 4 in rectangular proportion (customisable to suit selected stationery contents)',
      },
      {
        label: 'Branding & Customisation',
        value: 'Optional company logo branding, laser-engraved metallic or acrylic nameplates, personalised recipient names, custom box colours, tailored internal compartments & bulk corporate orders',
      },
      {
        label: 'Gifting Occasions',
        value: 'Leadership promotions, annual executive appreciation, conferences, milestone anniversaries & CXO meetings',
      },
    ],
  },
  {
    slug: 'corporate-welcome-onboarding-kit',
    name: 'The Corporate Welcome & Onboarding Kit',
    shortLine:
      'Linen-wrapped book-style onboarding kit curated for a thoughtful, organised first-day employee experience.',
    description:
      'Created to make every new hire feel valued from day one, this contemporary book-style magnetic-flap box opens cleanly to reveal a recessed branding frame and a cotton welcome card tucked beneath a sage ribbon loop. Inside its die-cut warm beige molded tray sit daily workspace essentials in a calm ivory, beige, and muted sage-green palette: an ivory linen journal, matte insulated tumbler, matching metal ballpoint pen, stitched ID holder with coiled lanyard, and minimalist wooden phone stand.',
    image: '/images/executive-gift-sets/corporate-welcome-onboarding-kit.webp',
    alt: 'Open warm beige linen book-style magnetic-flap corporate onboarding gift box on cream travertine, featuring a muted sage-green ribbon pull tab, blank recessed sage-bordered inner branding frame, and blank ivory cotton welcome card held by a sage ribbon loop; right-hand die-cut beige molded tray holds an ivory linen A5 journal with sage elastic band, matte sage-green insulated stainless-steel tumbler, matching sage and silver pen, beige stitched leatherette vertical ID holder with coiled sage lanyard, and light-wood minimalist phone stand block',
    details: [
      {
        label: 'Use Case',
        value: 'New employee onboarding, Day-1 welcome kits, campus hiring cohorts & remote team welcome shipments',
      },
      {
        label: 'Design Highlights',
        value: 'Soft ivory, warm beige & muted sage-green palette with linen journal, insulated tumbler, matching pen, ID holder & lanyard, wooden phone stand & welcome card pocket',
      },
      {
        label: 'Structure & Materials',
        value: 'Book-style hinged magnetic-flap rigid box wrapped in textured woven linen, muted sage ribbon hardware & precision die-cut molded interior tray',
      },
      {
        label: 'Indicative Scale',
        value: 'Conceptual ~13 × 10 × 4 in rectangular proportion (customisable around chosen onboarding items)',
      },
      {
        label: 'Branding & Customisation',
        value: 'Optional recessed inner-lid company branding, logo engraving on drinkware & stationery, personalised welcome cards, custom brand colour wraps, compartment layouts & bulk kit fulfilment',
      },
      {
        label: 'Gifting Occasions',
        value: 'Employee onboarding, team offsites, company culture launches, founder welcome boxes & hybrid workforce kits',
      },
    ],
  },
  {
    slug: 'heritage-client-appreciation-hamper',
    name: 'The Heritage Client Appreciation Hamper',
    shortLine:
      'Walnut and burgundy client hamper with geometric laser-cut lid, combining gourmet treats and executive stationery.',
    description:
      'Built for valued clients, strategic partners, and festive corporate gifting, this deeper walnut-finished hamper balances executive utility with warm hospitality. Its separate lift-off lid features an inlaid antique champagne-gold geometric laser-cut lattice panel, paired with a blank acrylic front branding plaque. Inside the ivory-champagne linen-velvet four-compartment base rest two glass jars of almonds and pistachios, a ribbon-tied burgundy chocolate box, pocket notebook with brass pen, walnut-and-brass card holder, and appreciation card.',
    image: '/images/executive-gift-sets/heritage-client-appreciation-hamper.webp',
    alt: 'Open deep rectangular walnut hardwood corporate client appreciation hamper on cream travertine with its separate lift-off walnut lid propped upright behind showing an inlaid antique champagne-gold geometric laser-cut lattice panel, blank gold-rimmed clear acrylic front plaque, and warm ivory-champagne linen-velvet four-compartment interior holding two unlabeled clear glass jars with brushed-brass lids containing whole almonds and in-shell pistachios, a matte burgundy chocolate box tied with champagne-gold satin ribbon, a burgundy stitched leatherette pocket notebook with champagne-gold rollerball pen, a walnut-and-brass card holder, and a blank ivory cotton appreciation card with burgundy border',
    details: [
      {
        label: 'Use Case',
        value: 'Client appreciation, strategic partner gratitude, account renewals & premium festive corporate gifting',
      },
      {
        label: 'Design Highlights',
        value: 'Rich burgundy, walnut & champagne palette pairing gourmet dry-fruit jars and chocolate packaging with executive stationery, walnut card holder & appreciation card slot',
      },
      {
        label: 'Structure & Materials',
        value: 'Walnut-finished wood/MDF hamper base with lift-off geometric laser-cut lid, blank gold-trimmed acrylic front plaque, linen-velvet lining & walnut-topped dividers',
      },
      {
        label: 'Indicative Scale',
        value: 'Conceptual ~14 × 11 × 5 in deeper rectangular proportion (customisable to fit gourmet or corporate selections)',
      },
      {
        label: 'Branding & Customisation',
        value: 'Optional engraved acrylic front plaque, custom laser-cut geometric lid patterns, company logo sleeves, corporate message cards, custom interior partitions, wood stains & bulk festive runs',
      },
      {
        label: 'Gifting Occasions',
        value: 'Diwali & New Year corporate gifting, deal closures, client retention programmes, vendor appreciation & annual summits',
      },
    ],
  },
  {
    slug: 'prestige-leadership-gift-chest',
    name: 'The Prestige Leadership Gift Chest',
    shortLine:
      'Extra-large emerald and obsidian keepsake chest crafted for CEOs, directors, and VIP business gifting.',
    description:
      'Our most commanding corporate presentation piece, this extra-large hinged keepsake chest pairs deep forest emerald-green matte lacquer with matte obsidian-black framing and restrained brushed champagne-gold hardware. Its dual rear hinges, black ribbon stays, front clasp, and blank smoked-acrylic identity panel open to a dark charcoal-obsidian velvet interior housing a hardbound emerald executive notebook, matte black insulated flask, executive pen, smoked-glass gourmet nut jar, bevelled desk paperweight, and appreciation card.',
    image: '/images/executive-gift-sets/prestige-leadership-gift-chest.webp',
    alt: 'Extra-large open deep forest emerald-green matte MDF corporate leadership gift chest with matte obsidian-black bevelled framing on cream travertine, hinged lid propped open on brushed champagne-gold hinges with black satin ribbon stays, front clasp, and blank smoked-black acrylic nameplate trimmed in champagne gold; dark charcoal-obsidian velvet multi-compartment interior holds an emerald hardbound executive notebook with black elastic strap, matte black stainless-steel insulated flask with champagne-gold collar, matte black and gold executive pen, smoked glass jar of whole almonds and cashews with brushed-gold lid, matte black geometric desk paperweight with champagne-gold bevel, and blank ivory cotton appreciation card with dark charcoal border',
    details: [
      {
        label: 'Use Case',
        value: 'VIP and CXO gifting, board member appreciation, keynote speaker gifts & marquee client partnerships',
      },
      {
        label: 'Design Highlights',
        value: 'Emerald green, matte black & brushed champagne-gold luxury identity uniting notebook, thermal flask, executive pen, smoked-glass jar, desk paperweight & leadership card',
      },
      {
        label: 'Structure & Materials',
        value: 'Heavy MDF/wooden keepsake chest with matte lacquer, obsidian bevelled trim, brushed champagne-gold clasp & hinges, smoked-acrylic nameplate & dark charcoal-obsidian velvet tray',
      },
      {
        label: 'Indicative Scale',
        value: 'Conceptual ~16 × 12 × 6 in extra-large chest proportion (customisable around curated VIP gift assortments)',
      },
      {
        label: 'Branding & Customisation',
        value: 'Optional custom company identity nameplate, laser-engraved logo on flask/pen/paperweight, personalised recipient names, corporate leadership message cards, custom colours, velvet linings & bespoke tray layouts',
      },
      {
        label: 'Gifting Occasions',
        value: 'Board & investor relations, CEO milestone gifting, strategic alliance signings, award galas & flagship corporate events',
      },
    ],
  },
];

export function getExecutiveGiftSetUrl(slug: string): string {
  return `${EXECUTIVE_GIFT_SETS_BASE_PATH}?design=${encodeURIComponent(slug)}`;
}

export function getExecutiveGiftSetBySlug(
  slug: string | null | undefined
): ExecutiveGiftSetProduct | null {
  if (!slug) return null;
  return EXECUTIVE_GIFT_SETS_ITEMS.find((item) => item.slug === slug) || null;
}
