# Licensed Casino Starter

A modern Astro-based casino affiliate website template with MDX content management, customizable branding, and SEO optimization.

## 🏗️ Project Structure

```
src/
├── assets/                 # Static assets (images, icons, brand logos)
├── components/            # Reusable Astro components
├── content/              # MDX content files
├── layouts/              # Page layouts
├── pages/                # Route pages
├── styles/               # Global styles
└── utils/                # Utility files and configuration
```

## 🚀 Quick Start

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 📝 Content Management

### 1. Main Homepage Content
**File:** `src/content/pages/index.mdx`

This file contains the main content that appears below the hero section on your homepage. Edit this file to:
- Change the main page content
- Add or modify sections about your casino reviews
- Update the methodology or rating criteria

**SEO Configuration:**
```yaml
---
title: Your Page Title
description: Your meta description for SEO
---
```

### 2. Legal Pages
All legal pages are located in `src/pages/` as MDX files:

- **Privacy Policy:** `src/pages/privacy-policy.mdx`
- **Terms of Use:** `src/pages/terms-of-use.mdx`  
- **Responsible Gambling:** `src/pages/responsible-gambling.mdx`

Each file includes:
```yaml
---
layout: ../layouts/MDXLayout.astro
title: Page Title
description: SEO description
updatedDate: 2025-01-15  # Date format: YYYY-MM-DD
---
```

## 🎨 Branding & Configuration

### Site Configuration
**File:** `src/utils/constants.ts`

#### Basic Settings
```typescript
export const LANGUAGE = "en";           // Site language
export const SITE_NAME = "Website Name"; // Your site name
```

#### Brand/Casino Configuration
The `BRANDS` array contains all casinos/brands featured on your site:

```typescript
export const BRANDS = [
    {
        name: "Casino Name",                    // Display name
        href: "/go.domain.com/casino-url",     // Affiliate link
        logo: brandLogo.src,                   // Logo image
        rating: 4.5,                          // Rating out of 5
        votes: 100,                           // Number of reviews
        usps: [                               // Unique selling points
            "Fast withdrawals in 24 hours",
            "Large selection of slots and live casino",
            "24/7 support in Portuguese"
        ]
    }
];
```

#### Footer Links
```typescript
export const FOOTER_LINKS = [
    {
        label: "Privacy Policy",
        href: "/privacy-policy"
    }
    // Add more footer links as needed
];
```

## 🖼️ Image Management

### Brand Logos
**Directory:** `src/assets/brands/`
- Add your casino/brand logos here
- Supported formats: SVG, PNG, JPG
- Import in `constants.ts`: `import brandLogo from "../assets/brands/logo.svg";`

### Icons
**Directory:** `src/assets/icons/`
- Contains UI icons (fast.svg, shield.svg, portugal-flag.svg)
- Add new icons as needed for features/benefits

### General Assets
**Directory:** `src/assets/`
- Main site assets
- Favicon: Update `public/favicon.svg`

## 🔧 SEO Configuration

### Page-Level SEO
Each MDX file supports frontmatter for SEO:

```yaml
---
title: "Your Page Title"
description: "Your meta description (150-160 characters recommended)"
updatedDate: 2025-01-15  # For legal pages
---
```

### Global SEO
**File:** `src/components/Head.astro`
- Handles meta tags, Open Graph, and other head elements
- Uses `SITE_NAME` from constants.ts as fallback title
- Automatically generates og:title and og:description

## 🎯 Customization Guide

### 1. Update Site Identity
1. Change `SITE_NAME` in `src/utils/constants.ts`
2. Replace `public/favicon.svg` with your favicon
3. Update language if needed: `LANGUAGE` in constants.ts

### 2. Add New Casinos/Brands
1. Add logo to `src/assets/brands/`
2. Import logo in `src/utils/constants.ts`
3. Add new entry to `BRANDS` array with all required fields
4. Logos will automatically appear in the main listing

### 3. Modify Content
- **Homepage:** Edit `src/content/pages/index.mdx`
- **Legal pages:** Edit files in `src/pages/`
- **Navigation:** Update `FOOTER_LINKS` in constants.ts

### 4. Styling
- **Global styles:** `src/styles/global.css`
- **Component-specific:** Individual `.astro` component files
- **Tailwind CSS:** Pre-configured for utility-first styling

### 5. Add New Pages
1. Create new `.mdx` file in `src/pages/`
2. Use `MDXLayout.astro` as layout
3. Add frontmatter for SEO
4. Link from navigation or footer

## ⚠️ Important Notes

### Before Going Live
- [ ] Update all placeholder content in MDX files
- [ ] Replace brand logos with actual casino logos
- [ ] Update affiliate links in `BRANDS` array
- [ ] Verify all legal pages are compliant with your jurisdiction
- [ ] Update contact information in privacy policy
- [ ] Test all affiliate links
- [ ] Configure proper domain and hosting

### Content Schema
The content collection is defined in `src/content.config.ts` and supports:
- `title`: Page title
- `description`: SEO description  
- `publishDate`: Publication date
- `updatedDate`: Last updated date

## 🔗 Key Files Reference

| File | Purpose |
|------|---------|
| `src/utils/constants.ts` | Site configuration, brands, footer links |
| `src/content/pages/index.mdx` | Homepage content |
| `src/pages/*.mdx` | Legal and static pages |
| `src/components/Head.astro` | SEO and meta tags |
| `src/layouts/MDXLayout.astro` | Layout for MDX pages |
| `src/assets/brands/` | Casino/brand logos |
