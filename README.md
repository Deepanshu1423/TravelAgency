# Safar Junction

Safar Junction is a modern travel and tour website built with React and Vite. It showcases holiday packages, destination highlights, collage/gallery pages, package details, and contact information for a travel business.

## Project overview

This website is designed for a travel brand that wants to:

- Showcase featured packages and tours
- Display domestic and international travel offers
- Present package details with itineraries and pricing
- Provide gallery and contact pages
- Support SEO metadata and structured data
- Maintain a premium, mobile-friendly design

## Tech stack

- React 19
- Vite
- React Router
- Tailwind CSS
- React Icons
- Swiper
- Vercel Speed Insights

## Features

- Responsive homepage with hero section and CTA
- Featured and filtered package listings
- Package detail pages with itinerary, inclusions, and exclusions
- Gallery page for destinations and travel experiences
- Contact page for inquiries
- Privacy policy and terms pages
- SEO meta tags and schema support
- Floating WhatsApp/contact actions
- Light/dark theme support

## Project structure

```bash
src/
├── App.jsx
├── main.jsx
├── index.css
├── App.css
├── assets/
├── components/
│   ├── common/
│   ├── home/
│   └── packages/
├── context/
├── data/
│   └── packagesData.js
├── pages/
├── utils/
│   └── seoSchemas.js
public/
├── logo/
├── robots.txt
├── sitemap.xml
index.html
package.json
vite.config.js
vercel.json
```

## Main data source

Package content is currently stored in:

- `src/data/packagesData.js`

This file contains all package data such as:

- title
- slug
- location
- category
- type
- duration
- price
- image
- description
- overview
- itinerary
- inclusions
- exclusions

If you want to add or update packages, this is the main file to edit in the current version of the project.

## Prerequisites

Make sure you have the following installed:

- Node.js 18+
- npm or yarn

## Installation

1. Clone the repository

```bash
git clone <your-repository-url>
cd "safar junction"
```

2. Install dependencies

```bash
npm install
```

## Run locally

```bash
npm run dev
```

The app will start on the configured Vite port:

- http://localhost:6001

## Production build

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

## Linting

```bash
npm run lint
```

## Available routes

The application includes these routes:

- `/` — Home page
- `/packages` — All packages
- `/packages/:id` — Package detail page
- `/gallery` — Gallery
- `/contact` — Contact page
- `/privacy-policy` — Privacy policy
- `/terms-and-conditions` — Terms and conditions

## Deployment

This project is configured for Vercel deployment.

Check the configuration in:

- `vercel.json`

## Customization guide

### Update company details
You can customize branding and site content in:

- `src/components/common/Navbar.jsx`
- `src/components/common/Footer.jsx`
- `src/pages/Contact.jsx`
- `src/components/home/Hero.jsx`

### Update package info
Edit package entries in:

- `src/data/packagesData.js`

### Update SEO and schema
SEO configuration is handled in:

- `src/utils/seoSchemas.js`
- `src/components/common/SEO.jsx`

## Notes

This project currently uses static JSON-like data for the packages. For a real admin panel where anyone can add, edit, or delete package items, the next step would be to connect the app to a backend and database such as Supabase, Firebase, MongoDB, or PostgreSQL.

## License

This project is for personal or business use and can be customized according to your travel brand requirements.

## Future improvement ideas

- Add admin login and dashboard
- Add package CRUD API
- Add database-backed package management
- Add image upload support
- Add blog or travel destination pages
- Add booking form integration
- Add CMS support for easier content updates

## Contact

For business-related inquiries or customizations, contact the project owner or update the details in the contact page and footer components.
