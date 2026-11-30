# Bill Clipford Maata — Creative Portfolio

A responsive Next.js portfolio for graphic design, print, branding, digital
design, and visual communication. Project context is described individually;
brand names and marks shown in supplied artwork do not imply endorsement. The
Individual product-ad concepts are not affiliated with or commissioned by the
featured brands.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Create a production build
with `npm run build`, then preview it locally with `npm run start`.

## Personalize the portfolio

- Update the contact email in `src/app/portfolio.tsx` if it changes.
- Optionally set `NEXT_PUBLIC_SITE_URL` to the canonical site origin (for
  example, the custom domain) so social metadata uses that URL. Vercel's
  deployment URL is used automatically when the variable is not set.
- Update project copy, categories, tools, skill names, and optional
  self-assessed skill levels in `src/data/portfolio.ts`.
- Replace project artwork in `public/images/` as needed. Keep each project's
  image path and descriptive alt text in sync. The `social-media`, `print`,
  `branding`, `marketing`, and `digital` folders hold the portfolio images.
- The Dot & Key and boAt social advertisements are separate case studies in
  `public/images/social-media/`, along with the supplied Lotus, Herbavore,
  NuFACE, Special Falooda, and GIGI Laboratories ACNON campaign artwork.
- The Modern Living print case study uses
  `public/images/print/modern-living-property-flyer-mockup.png` and
  `public/images/print/modern-living-property-flyer-design.png`. Listing
  details shown in that design are illustrative placeholders.
- The Haveno print concept uses
  `public/images/print/haveno-property-flyer-hand-mockup.jpg` and
  `public/images/print/haveno-property-flyer-presentation.jpg`. Brand and
  listing details are illustrative placeholders.
- The ZIK'S JERSEY identity project uses the supplied artwork in
  `public/images/branding/`.
- The ARKAN identity presentation uses the supplied images in
  `public/images/branding/`.
- The individual marketing-material projects use the supplied images in
  `public/images/marketing/`.
- The supplied digital-design artwork is organized into separate visual
  categories in `public/images/digital/`; its image-only previews do not add
  project descriptions.
- Update `src/app/opengraph-image.tsx` if the share-card identity changes.

Print concepts intentionally do not claim dimensions, bleed, margins, color
profiles, resolution, or PDF output settings. Confirm those details with the
selected print provider before preparing production artwork.

## Deploy to Vercel

1. Push the project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected Next.js framework and default build settings.
4. Deploy. Vercel builds the App Router app and serves the optimized static
   artwork and generated social images.

The project does not require environment variables or external image-host
configuration.
