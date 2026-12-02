# SoftHeart Clay Co. — React storefront

A responsive React + Vite storefront for SoftHeart Clay Co., using the product photographs and brand logo supplied in the conversation.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

The production-ready site is generated in `dist/`.

## Before launch: update contact links

Open `src/main.jsx` and update these constants near the top:

```js
const WHATSAPP_NUMBER = '91XXXXXXXXXX'; // country code + number, digits only
const INSTAGRAM_URL = 'https://www.instagram.com/yourprofile/';
```

If `WHATSAPP_NUMBER` is blank, WhatsApp opens with a pre-filled message and lets the visitor choose a contact. Add the actual business number for direct-to-business ordering.

## Product content

Product names, descriptions, categories and image filenames are in the `products` array in `src/main.jsx`. All 15 supplied product photographs and the logo are in `public/images/`. No product prices have been invented; the site invites customers to enquire for pricing and details.

## Deployment

This is a standard Vite React app and can be deployed to Vercel, Netlify or any static hosting provider. For Vercel, use the default Vite settings: build command `npm run build`, output directory `dist`.
