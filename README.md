# Sree Balaji Logistics Website

A multi-page React + Vite website styled with Tailwind CSS.

## Pages
- Home (image hero slider, about, services, why choose us, gallery preview, FAQ and CTA)
- About
- Services
- Gallery (lightbox viewer)
- Documents (view/download Udyam and GST PDFs)
- Contact (enquiry form, contact details and full-width Google map)

## Run locally

```bash
npm install
npm run dev
```

Build for deployment:

```bash
npm run build
npm run preview
```

## Notes
- All supplied company photographs and the logo are stored locally in `public/assets`.
- Registration PDFs are stored locally in `public/documents`.
- The enquiry form opens the visitor's default email app with a pre-filled email to `Info@sreebalajilogistics.in`; it does not store submissions on a server.
- Google Maps is embedded on the Contact page and the map area links to Google Maps.
