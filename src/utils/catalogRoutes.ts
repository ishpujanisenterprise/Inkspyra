/**
 * Lightweight catalog navigation & route lookup helper.
 * Kept separate from catalogData.ts (28 KB) and productShowcases.ts (32.7 KB)
 * so the main entry bundle stays lean on Home, About, and Contact routes.
 */

export const CATALOG_NAV_LINKS = [
  { id: 'luxury-wedding', name: 'Luxury Wedding Collections' },
  { id: 'corporate-gifting', name: 'Corporate Gifting' },
  { id: 'premium-packaging', name: 'Premium Packaging' },
  { id: 'mdf-creations', name: 'MDF Creations' },
  { id: 'acrylic-creations', name: 'Acrylic Creations' },
  { id: 'displays-signage', name: 'Displays & Signage' },
  { id: 'custom-solutions', name: 'Custom Solutions' },
] as const;

const CATALOG_PRODUCT_SLUGS: Record<string, ReadonlySet<string>> = {
  'luxury-wedding': new Set([
    'wedding-invitation-boxes',
    'wedding-hampers',
    'return-gift-packaging',
    'ceremonial-trays-platters',
    'event-decor-table-elements',
    'custom-wedding-sets',
  ]),
  'corporate-gifting': new Set([
    'executive-gift-sets',
    'corporate-welcome-kits',
    'personalised-desk-accessories',
    'awards-recognition-gifts',
    'branded-promotional-gifts',
  ]),
  'premium-packaging': new Set([
    'luxury-mdf-gift-boxes',
    'laser-cut-decorative-boxes',
    'premium-dry-fruit-boxes',
    'custom-product-packaging',
    'rigid-presentation-boxes',
    'personalised-brand-packaging',
  ]),
  'mdf-creations': new Set([
    'mdf-decorative-boxes',
    'mdf-wedding-invitation-boxes',
    'mdf-gift-hampers',
    'mdf-desk-organisers',
    'mdf-decorative-panels',
    'mdf-custom-cutouts',
    'mdf-trays-platters',
  ]),
  'acrylic-creations': new Set([
    'personalised-acrylic-nameplates',
    'acrylic-office-signage',
    'acrylic-display-stands',
    'acrylic-awards-plaques',
    'acrylic-table-decor',
    'acrylic-product-displays',
    'custom-acrylic-cutouts',
    'branded-acrylic-accessories',
  ]),
  'displays-signage': new Set([
    'reception-office-signage',
    'corporate-logo-displays',
    'acrylic-display-stands-signage',
    'retail-product-displays',
    'event-exhibition-signage',
    'tabletop-branding-displays',
    'decorative-name-boards',
    'custom-architectural-displays',
  ]),
  'custom-solutions': new Set([
    'custom-mdf-products',
    'custom-acrylic-products',
    'bespoke-packaging-solutions',
    'personalised-corporate-gifts-custom',
    'custom-laser-cut-designs',
    'made-to-order-display-solutions',
  ]),
};

export function getProductUrl(categoryId: string, productSlug: string): string {
  return `/catalog/${categoryId}/${productSlug}`;
}

export function parseProductRoute(
  rawPath: string
): { categoryId: string; productSlug: string } | null {
  if (!rawPath) return null;
  const clean = rawPath.split('?')[0].split('#')[0].replace(/\/+$/, '');
  const parts = clean.split('/').filter(Boolean);
  if (parts.length !== 3 || parts[0] !== 'catalog') return null;

  const [, categoryId, productSlug] = parts;
  const slugs = CATALOG_PRODUCT_SLUGS[categoryId];
  return slugs && slugs.has(productSlug) ? { categoryId, productSlug } : null;
}
