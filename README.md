# Vandan Distributors Website

Production website for **Vandan Distributors**, a radiology and imaging supplies business. The site presents product categories, company information, customer testimonials, downloadable brochures, and contact options.

## Technology

- **Framework:** Next.js 16 with the App Router
- **UI:** React 19 and TypeScript
- **Styling:** Tailwind CSS 4, PostCSS, and project CSS modules
- **Animation:** Framer Motion, Embla Carousel, and Lenis
- **Icons:** Lucide React
- **Components:** Base UI and shadcn configuration
- **Testing/browser tooling:** Playwright
- **Deployment:** Vercel-compatible Next.js deployment

## Requirements

- Node.js 20 or later is recommended
- npm 10 or later is recommended

## Local setup

```bash
npm install
npm run prepare:assets
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

You can start with `npm install && npm run dev`; run `npm run prepare:assets` after updating source assets or before a clean build.

## Environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Public website origin used for canonical URLs, Open Graph metadata, sitemap, and robots output |

The default value is `https://vandandistributors.vercel.app`. Replace it with the final production domain before deployment.

## Available commands

| Command | Purpose |
|---------|---------|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm start` | Serve the production build |
| `npm run lint` | Run ESLint across the project |
| `npm run sync:assets` | Copy PDFs and images from `assets/` into `public/` |
| `npm run prepare:assets` | Sync assets and copy the source brand logo |
| `npm run copy:images` | Run the general image copy utility |
| `npm run copy:radiology-images` | Run the radiology image copy utility |
| `npm run copy:brand-logo` | Copy the brand logo to the public directory |
| `npm run extract:framer` | Extract or process exported Framer page data |

## Project structure

```text
.
├── assets/                 Source PDFs, images, and downloadable material
├── public/
│   ├── downloads/          PDF files served by the website
│   └── images/
│       ├── brand/          Brand logo and brand assets
│       ├── products/       Product images
│       └── radiology/      Radiology and diagnostic images
├── scripts/                Asset and migration utilities
├── src/
│   ├── app/                Next.js routes, layout, and global styles
│   ├── components/         Reusable React components
│   ├── content/            Brand, product, download, and testimonial content
│   └── lib/                Shared helpers and Framer page support
├── .env.example
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Editing website content

Most site copy and business information is stored in TypeScript modules under `src/content/`:

| File | Content |
|------|---------|
| `src/content/site.ts` | Brand details, hero copy, contact information, navigation, and shared site content |
| `src/content/products.ts` | Main product catalogue entries |
| `src/content/contrast-media.ts` | Contrast media information |
| `src/content/xray-films.ts` | X-ray film information |
| `src/content/printing-solutions.ts` | Printing solutions information |
| `src/content/other-products.ts` | Additional product entries |
| `src/content/downloads.ts` | Downloadable catalogue and brochure metadata |
| `src/content/testimonials.ts` | Customer testimonial content |

Update these modules rather than duplicating content across page components. Reusable components read this content to keep layouts consistent across the site.

## Routes

| URL | Description |
|-----|-------------|
| `/` | Home page |
| `/about` | Company overview |
| `/process` | Business or service process |
| `/why-us` | Reasons to choose Vandan Distributors |
| `/work` | Work, portfolio, or showcase information |
| `/category` | Product category overview |
| `/products` | Product catalogue |
| `/products/contrast-media` | Contrast media products |
| `/products/x-ray-films` | X-ray films |
| `/products/other-products` | Other radiology products |
| `/products/printing-solutions` | Printing solutions |
| `/testimonials` | Customer testimonials |
| `/contact` | Contact details and enquiry form |
| `/downloads` | Brochures and downloadable PDFs |

## Assets and downloads

Place source files in `assets/` and run:

```bash
npm run prepare:assets
```

The asset sync utility:

- Copies `assets/image.png` to `public/images/brand/logo.png`.
- Copies PDF files from `assets/` to `public/downloads/` with URL-safe names.
- Copies JPG, JPEG, PNG, and WebP files from `assets/` and `assets/images/` to `public/images/products/`.
- Preserves an existing `public/images/radiology/` directory.

After syncing, add or update the corresponding file reference in `src/content/downloads.ts` or the relevant product content module.

Generated files in `public/` should correspond to source files in `assets/`; do not maintain source and public copies independently when they can be synchronized with scripts.

## SEO and metadata

The application includes Next.js-generated metadata, a sitemap, robots configuration, and canonical/Open Graph support. Set `NEXT_PUBLIC_SITE_URL` to the final production origin so these values use the correct public domain.

Source metadata files include:

- `src/app/layout.tsx`
- `src/app/sitemap.ts`
- `src/app/robots.ts`

## Production build

```bash
npm run prepare:assets
npm run lint
npm run build
npm start
```

Confirm the production site at [http://localhost:3000](http://localhost:3000) or the URL reported by Next.js.

## Deployment on Vercel

1. Import the repository into Vercel.
2. Keep the repository root as the project root.
3. Use the framework preset **Next.js**.
4. Set `NEXT_PUBLIC_SITE_URL` to the deployed domain.
5. Deploy using `npm run build` as the build command, or retain Vercel's Next.js defaults.

No custom Next.js output directory is required. After changing the production domain, update `NEXT_PUBLIC_SITE_URL`, redeploy, and verify `/sitemap.xml` and `/robots.txt`.

## Contributing

1. Create a focused feature or fix branch.
2. Update content in `src/content/` and assets in `assets/` where appropriate.
3. Run `npm run prepare:assets` if source assets changed.
4. Run `npm run lint` and `npm run build`.
5. Open a pull request with a summary of the page, content, or asset changes.
