# SwiftShip Logistics 🚚

A responsive React + Vite logistics startup web app for parcel booking, shipment tracking, customer self-service, and admin dispatch management.

## Product Vision & USP
SwiftShip is designed for individuals and small online sellers who want simple parcel booking and clear delivery progress without a complicated courier workflow. Its unique selling points are upfront shipping estimates, an easy-to-follow public tracking timeline, and a compact seller-friendly dashboard.

## Features
- React + Vite + JavaScript, React Router
- Context API + `useReducer` for authentication and shipment state
- Public, private, and admin-only route guards
- LocalStorage persistence for accounts, session, and shipments
- Customer registration/login, shipment booking, price calculator, generated tracking IDs
- Customer shipment list, status filters/search, pending cancellation
- Public parcel tracking timeline with private customer data hidden
- Admin summary cards, dispatch status and note updates, shipment deletion
- Responsive layout for desktop, tablet, and mobile

## Demo credentials
**Customer**
- Email: `customer@swiftship.demo`
- Password: `Customer123!`

**Admin**
- Email: `admin@swiftship.demo`
- Password: `Admin123!`

Demo accounts and a sample tracking record are seeded automatically on first launch.

## Tech Stack
- React 18, Vite, JavaScript
- React Router DOM
- Context API + useReducer
- Tailwind CSS setup + custom responsive CSS
- LocalStorage (no backend required for this demo)
- Lucide React icons

## Getting started
1. Install Node.js LTS.
2. Download or clone this repository.
3. Open the project folder in VS Code / terminal.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build and deploy
```bash
npm run build
npm run preview
```
Deploy the project folder/repository to Vercel or Netlify. Vercel's framework preset can be set to **Vite** with build command `npm run build` and output directory `dist`.

## Screenshots
Add your own screenshots here after running the app:
- Landing page
- Customer dashboard
- Booking form / live price
- Public tracking timeline
- Admin dispatch panel

## Price calculation
Sample demo pricing: base fee + weight fee + category surcharge, multiplied by an Express factor. Update `src/utils/priceCalculator.js` to customize the rates.

## Important demo limitation
This assignment version uses browser LocalStorage. It is suitable for a class demo, but data is local to each browser and demo passwords are stored locally. For production, replace the storage/auth service with Firebase or Supabase and add secure server-side authorization.

## Routes
- `/` — Home
- `/track` and `/track/:trackingId` — Public tracking
- `/login`, `/register` — Guest auth pages
- `/dashboard` — Customer shipment dashboard
- `/dashboard/new` — Shipment booking
- `/admin` — Admin dispatch panel
- `*` — 404 page
