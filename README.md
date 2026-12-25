# MobileBuzz — rebuilt from scratch

## Run locally
```powershell
npm install
npm run dev
```
Open http://localhost:5173

## Production build
```powershell
npm run build
npm run preview
```

## Routes
- `/` — MobileBuzz public website
- `/admin` — CRM demo dashboard

## Brand assets
- `public/images/mobilebuzz-logo.svg` — logo for light backgrounds
- `public/images/mobilebuzz-logo-dark.svg` — logo for dark backgrounds
- `public/images/mobilebuzz-icon.svg` — favicon / compact icon
- `public/images/whatsapp.webp` — exact WhatsApp icon supplied by the user

The floating WhatsApp button links to `https://wa.me/917703934588`.

## Included
- Responsive public website and booking modal
- Back glass replacement service with booking-form preselection
- Four locally hosted repair photographs: technician, screen damage, battery repair and back-glass replacement
- Expanded device catalogue for Apple, Samsung, OnePlus, Google Pixel, Motorola, OPPO, vivo, POCO, realme and Redmi
- Continuous right-to-left brand marquee
- GSAP scroll reveals, Lenis smooth scrolling, Motion interactions
- Booking form captures leads in browser localStorage and continues to WhatsApp
- CRM demo with search, status updates and CSV export

## Production note
CRM and booking lead capture currently use browser localStorage. Connect the frontend to your FastAPI + PostgreSQL API for secure, shared production lead management. All homepage photography is bundled locally in `public/images/`, so the page does not rely on remote image URLs. Supplied brand/product images from the previous project archive are retained where available.


## Local image assets
All website photography is bundled locally in `public/images/` so the homepage does not depend on external image URLs.

- `hero-smartphone.jpg` — homepage hero phone image
- `technician-repair.jpg` — technician repair showcase
- `screen-damage.jpg` — cracked screen showcase
- `battery-repair.jpg` — battery repair showcase
- Brand device images, three logo variants, and the supplied WhatsApp image are also in this folder.

The four new repair photographs were generated specifically for this project and are included as separate image files.
