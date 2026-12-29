# Ember & Oak Steakhouse
![App Preview](https://imgix.cosmicjs.com/5ba90e70-03d5-11f2-b5b2-779f7fe0c51f-ember-oak-category-starters.jpg?w=1200&h=630&fit=crop&auto=format,compress)

A polished, dark steakhouse website built with Next.js 16 and [Cosmic](https://www.cosmicjs.com).

## Features
- Full-bleed hero, tagline and reservation call to action
- Featured menu items and an about section
- Hours, contact details and social links
- Menu grouped by category, with prices and dietary tags
- Responsive, imgix-optimized images

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6b342bd0d415d7a7bf9fe24e&clone_repository=6b344355d415d7a7bf9fef92)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> No content model prompt provided - app built from existing content structure

### Code Generation Prompt

> "Build me an app: A polished, dark, upscale steakhouse website for Ember & Oak Steakhouse built from the Cosmic content: homepage with full-bleed hero image from restaurant-info, tagline, reservation CTA (reservation_url), featured menu items, about section, hours and contact; a /menu page grouping menu items by category ordered by display_order with prices and dietary tags (handle null tags); responsive, imgix-optimized images, warm gold accent on near-black.. Generate the complete application code."

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies
Next.js 16, React 19, TypeScript, Tailwind CSS and the [Cosmic SDK](https://www.cosmicjs.com/docs).

## Getting Started

### Prerequisites
- [Bun](https://bun.sh)
- A Cosmic bucket with `restaurant-info`, `menu-categories` and `menu-items`

### Installation
```bash
bun install
bun run dev
```

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY` and `COSMIC_WRITE_KEY` in your environment. The site only reads content.

The Cosmic deploy process adds `lib/cosmic-preview.ts`, which provides draft preview through `getCosmic()`. Make sure that file is present before running or type-checking a local copy.

## Cosmic SDK Example
```typescript
const { cosmic } = await getCosmic()
const { objects } = await cosmic.objects
  .find({ type: 'menu-items' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration
| Object type | Used for |
|---|---|
| `restaurant-info` | Hero, about, hours, contact, reservations |
| `menu-categories` | Menu sections and ordering |
| `menu-items` | Dishes, prices, tags, featured picks |

See the [Cosmic docs](https://www.cosmicjs.com/docs) for more.

## Deployment Options
- **Vercel:** import the repository, add the environment variables and deploy.
- **Netlify:** import the repository, use `bun run build` and add the same variables.

<!-- README_END -->