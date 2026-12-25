import {
  WEDDING_INVITATION_BOXES,
  WEDDING_INVITATION_BOX_BASE_PATH,
} from '../../data/weddingInvitationBoxes';
import {
  WEDDING_HAMPERS,
  WEDDING_HAMPER_BASE_PATH,
} from '../../data/weddingHampers';
import {
  CEREMONIAL_TRAYS,
  CEREMONIAL_TRAYS_BASE_PATH,
} from '../../data/ceremonialTrays';
import {
  EVENT_DECOR_ITEMS,
  EVENT_DECOR_BASE_PATH,
} from '../../data/eventDecor';
import {
  RETURN_GIFT_ITEMS,
  RETURN_GIFT_BASE_PATH,
} from '../../data/returnGiftPackaging';
import {
  EXECUTIVE_GIFT_SETS_ITEMS,
  EXECUTIVE_GIFT_SETS_BASE_PATH,
} from '../../data/executiveGiftSets';
import {
  DESK_ACCESSORIES_ITEMS,
  DESK_ACCESSORIES_BASE_PATH,
} from '../../data/personalisedDeskAccessories';
import {
  AWARDS_ITEMS,
  AWARDS_BASE_PATH,
} from '../../data/awardsRecognitionGifts';
import type { CollectionViewConfig } from './CollectionView';

const COLLECTION_CONFIG_MAP: Record<string, CollectionViewConfig> = {
  'luxury-wedding/wedding-invitation-boxes': {
    categoryId: 'luxury-wedding',
    categoryLabel: 'Luxury Wedding Collections',
    collectionName: 'Wedding Invitation Boxes',
    backLabel: 'Back to Wedding Collection',
    allItemsLabel: 'All Invitation Boxes',
    ctaLabel: 'Enquire About This Box',
    heading: 'Wedding Invitation Boxes',
    subtitle: 'Thoughtfully crafted invitation boxes for unforgettable celebrations.',
    basePath: WEDDING_INVITATION_BOX_BASE_PATH,
    detailNote:
      'Custom-manufactured to order. Dimensions, finishes, and personalisation are confirmed directly on enquiry.',
    specsAriaLabel: 'Design and material details',
    items: WEDDING_INVITATION_BOXES,
    aspectRatio: '1 / 1',
    columnsMode: 'five',
    detailAlign: 'center',
    showDetailIntro: false,
    imgWidth: 1024,
    imgHeight: 1024,
  },
  'luxury-wedding/wedding-hampers': {
    categoryId: 'luxury-wedding',
    categoryLabel: 'Luxury Wedding Collections',
    collectionName: 'Wedding Hampers',
    backLabel: 'Back to Wedding Collection',
    allItemsLabel: 'All Wedding Hampers',
    ctaLabel: 'Enquire About This Hamper',
    heading: 'Wedding Hampers',
    subtitle: 'Curated luxury gifting hampers designed for warm Indian wedding celebrations.',
    basePath: WEDDING_HAMPER_BASE_PATH,
    detailNote:
      'Custom-manufactured to order. Hamper configurations, finishes, and personalisation are confirmed directly on enquiry.',
    specsAriaLabel: 'Design and material details',
    items: WEDDING_HAMPERS,
    aspectRatio: '1 / 1',
    columnsMode: 'four',
    detailAlign: 'center',
    showDetailIntro: false,
    imgWidth: 1024,
    imgHeight: 1024,
  },
  'luxury-wedding/ceremonial-trays-platters': {
    categoryId: 'luxury-wedding',
    categoryLabel: 'Luxury Wedding Collections',
    collectionName: 'Ceremonial Trays & Platters',
    backLabel: 'Back to Wedding Collection',
    allItemsLabel: 'All Trays & Platters',
    ctaLabel: 'Enquire About This Tray',
    heading: 'Ceremonial Trays & Platters',
    subtitle: 'Trousseau trays, engagement platters, and ritual thalis crafted for cherished ceremonies.',
    basePath: CEREMONIAL_TRAYS_BASE_PATH,
    detailNote:
      'Custom-manufactured to order. Dimensions, finishes, inserts, and personalisation are confirmed directly on enquiry.',
    specsAriaLabel: 'Design and material details',
    items: CEREMONIAL_TRAYS,
    aspectRatio: '1 / 1',
    columnsMode: 'four',
    detailAlign: 'center',
    showDetailIntro: false,
    imgWidth: 1024,
    imgHeight: 1024,
  },
  'luxury-wedding/event-decor-table-elements': {
    categoryId: 'luxury-wedding',
    categoryLabel: 'Luxury Wedding Collections',
    collectionName: 'Event Décor & Table Elements',
    backLabel: 'Back to Wedding Collection',
    allItemsLabel: 'All Event Décor & Table Elements',
    ctaLabel: 'Enquire About This Piece',
    heading: 'Event Décor & Table Elements',
    subtitle: 'Sculptural mirror acrylic centrepieces, LED displays, table markers, and modular risers for luxury events.',
    basePath: EVENT_DECOR_BASE_PATH,
    detailNote:
      'Custom-manufactured to order. Shapes, mirror finishes, sizing, and personalisation are confirmed directly on enquiry.',
    specsAriaLabel: 'Design and material details',
    items: EVENT_DECOR_ITEMS,
    aspectRatio: '1 / 1',
    columnsMode: 'four',
    detailAlign: 'center',
    showDetailIntro: true,
    imgWidth: 1024,
    imgHeight: 1024,
  },
  'luxury-wedding/return-gift-packaging': {
    categoryId: 'luxury-wedding',
    categoryLabel: 'Luxury Wedding Collections',
    collectionName: 'Return Gift Packaging',
    backLabel: 'Back to Wedding Collection',
    allItemsLabel: 'All Return Gift Packaging',
    ctaLabel: 'Enquire About This Box',
    heading: 'Return Gift Packaging',
    subtitle:
      'Decorative return gift boxes and personalised gifting solutions with refined laser-cut designs.',
    basePath: RETURN_GIFT_BASE_PATH,
    detailNote:
      'Custom-manufactured to order. Dimensions, finishes, linings, and personalisation details are confirmed directly on enquiry.',
    specsAriaLabel: 'Design, material and customisation details',
    items: RETURN_GIFT_ITEMS,
    aspectRatio: '1 / 1',
    columnsMode: 'four',
    detailAlign: 'center',
    showDetailIntro: true,
    imgWidth: 1024,
    imgHeight: 1024,
  },
  'corporate-gifting/executive-gift-sets': {
    categoryId: 'corporate-gifting',
    categoryLabel: 'Corporate Gifting',
    collectionName: 'Executive Gift Sets',
    backLabel: 'Back to Corporate Gifting',
    allItemsLabel: 'All Executive Gift Sets',
    ctaLabel: 'Enquire About This Set',
    heading: 'Executive Gift Sets',
    subtitle:
      'Curated corporate presentation boxes crafted for executive desks, employee onboarding, client appreciation, and leadership gifting.',
    basePath: EXECUTIVE_GIFT_SETS_BASE_PATH,
    detailNote:
      'Custom-manufactured to order for corporate and bulk gifting briefs. Dimensions, contents, finishes, and branding details are confirmed directly on enquiry.',
    specsAriaLabel: 'Design, structure, branding and corporate gifting details',
    items: EXECUTIVE_GIFT_SETS_ITEMS,
    aspectRatio: '1 / 1',
    columnsMode: 'four',
    detailAlign: 'center',
    showDetailIntro: true,
    imgWidth: 1024,
    imgHeight: 1024,
  },
  'corporate-gifting/personalised-desk-accessories': {
    categoryId: 'corporate-gifting',
    categoryLabel: 'Corporate Gifting',
    collectionName: 'Personalised Desk Accessories',
    backLabel: 'Back to Corporate Gifting',
    allItemsLabel: 'All Desk Accessories',
    ctaLabel: 'Enquire About This Accessory',
    heading: 'Personalised Desk Accessories',
    subtitle:
      'Refined desk organisers, layered acrylic nameplates, and modular desktop sets crafted for executive cabins and contemporary workspaces.',
    basePath: DESK_ACCESSORIES_BASE_PATH,
    detailNote:
      'Custom-manufactured to order for corporate workspaces and gifting briefs. Dimensions, materials, finishes, and branding options are confirmed directly on enquiry.',
    specsAriaLabel: 'Design, material, functional and customisation details',
    items: DESK_ACCESSORIES_ITEMS,
    aspectRatio: '4 / 3',
    columnsMode: 'three',
    detailAlign: 'center',
    showDetailIntro: true,
    imgWidth: 1440,
    imgHeight: 1080,
  },
  'corporate-gifting/awards-recognition-gifts': {
    categoryId: 'corporate-gifting',
    categoryLabel: 'Corporate Gifting',
    collectionName: 'Awards & Recognition Gifts',
    backLabel: 'Back to Corporate Gifting',
    allItemsLabel: 'All Awards & Recognition',
    ctaLabel: 'Enquire About This Award',
    heading: 'Awards & Recognition Gifts',
    subtitle:
      'Custom corporate trophies, layered milestone awards, and walnut-finish recognition plaques personalised for leadership and team honours.',
    basePath: AWARDS_BASE_PATH,
    detailNote:
      'Custom-manufactured to order for corporate recognition programmes. Sample engraving shown in photographs is illustrative; dimensions, materials, finishes, and artwork are confirmed directly on enquiry.',
    specsAriaLabel: 'Materials, finish, customisation and occasion details',
    items: AWARDS_ITEMS,
    aspectRatio: '4 / 3',
    columnsMode: 'three',
    detailAlign: 'start',
    showDetailIntro: true,
    imgWidth: 1440,
    imgHeight: 1080,
  },
};

export function getDedicatedCollectionConfig(
  categoryId: string,
  slug: string
): CollectionViewConfig | null {
  return COLLECTION_CONFIG_MAP[`${categoryId}/${slug}`] || null;
}
