# Adding & Replacing Inkspyra Product Photographs

This folder is the dedicated home for real Inkspyra Industries product photography.
Every product type on `/catalog/<category>/<product-slug>` reads its images from:

`src/data/productShowcases.ts`

## Quick Steps to Add Your Own Photos

1. **Create a folder for the product** (using the product's `slug` from `productShowcases.ts`):
   ```
   public/images/products/personalised-acrylic-nameplates/
     main.jpg
     detail-01.jpg
     detail-02.jpg
     detail-03.jpg
   ```
   Recommended image specs:
   - Format: `.jpg` or `.webp` (sharp, well-lit studio photos)
   - Aspect ratio: `4:3` or `16:10` landscape (at least `1200px` wide for Retina clarity)
   - File size: aim for under `450 KB` per photo for fast mobile loading

2. **Open `src/data/productShowcases.ts`** and find the product's entry by `slug`.
   You can add an explicit entry inside `PRODUCT_SHOWCASE_OVERRIDES` for any product — no need to touch React components or CSS!

3. **Update `mainImage` and `gallery`** with your new image paths:
   ```ts
   'personalised-acrylic-nameplates': {
     mainImage: '/images/products/personalised-acrylic-nameplates/main.jpg',
     mainImageAlt: 'Clear cast acrylic desk nameplate with walnut base',
     gallery: [
       {
         src: '/images/products/personalised-acrylic-nameplates/detail-01.jpg',
         alt: 'Laser-engraved executive nameplate close-up',
         title: 'Laser-Engraved Front Edge',
         caption: 'Custom typography engraved onto optical-grade cast acrylic.',
       },
       {
         src: '/images/products/personalised-acrylic-nameplates/detail-02.jpg',
         alt: 'Nameplate on executive desk',
         title: 'Hardwood Stand Pairing',
         caption: 'Warm timber base matched to corporate office interiors.',
       },
     ],
   },
   ```

4. **Optional fields you can customize per product** in `PRODUCT_SHOWCASE_OVERRIDES`:
   - `published`: set to `false` to temporarily hide a product showcase
   - `displayOrder`: numeric order inside the category
   - `tagline`, `shortDescription`, `description`
   - `variations`: list of style/application variations
   - `sizesAndCustomization`: exact dimensions, materials, finishes, thicknesses, colours, engraving, or personalisation once confirmed

5. **Save & preview** locally on `http://localhost:5173/catalog`.
   Vite serves everything inside `public/` immediately — no extra import statements needed.

## Future CMS / Cloud Storage Readiness

Because all product copy, image paths, display order, and publish states are stored strictly as typed JSON-like records in `src/data/productShowcases.ts`, this module can later be swapped directly for a headless CMS or Cloudflare R2 / S3 API response without redesigning any page component.
