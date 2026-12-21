# IRB-Frontend

IRB collaborative frontend

## InstaRoomBookings guest prototype

A React + TypeScript + Vite frontend for discovering event rooms. This project is deliberately separate from the existing, unprovided backend.

## Preview

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Open http://127.0.0.1:5173. The dev server is local only. `npm run build` runs strict TypeScript checks and creates `dist/`; `npm run preview` serves that production build locally. Nothing has been published.

## Try the guest journey

- Default search: Austin, December 19, 2026, 2–6 p.m., 20 attendees. Search values persist in this browser tab across navigation and reloads. Choose another future date when this sample date passes.
- Search → separate results page with editable search, opt-in occasion suggestions, filters, removable selections, sorting, radius, coordinated price markers, and mobile list/map switching.
- Open a room for its room details and property information together, including parking certainty, capacity, food/catering policies, sound rules, cancellation and deposits.
- The Sunlit Loft and Workshop Room demonstrate instant reservation. Garden Room and Movement Studio demonstrate host approval. The Table Room demonstrates quote-only pricing with unknown minimum spend. Each path ends in a distinctly labeled demo outcome.
- December 20, 2026 is blocked in the sample calendar. Rentals shorter than two hours are unavailable. Capacity uses seated attendees. Filters do not silently relax when nothing matches.
- Chicago contains one additional sample hall. Unsupported locations and restrictive searches demonstrate empty states. `http://127.0.0.1:5173/?demoError=1#results` demonstrates a catalog error with working recovery. The repository delay exposes loading states.

All venues, operators, addresses, pricing, policies and availability are fictional sample data. Photos are illustrative Unsplash stock images, not actual venue photos. Fonts and photos require an internet connection; system fonts and photo-unavailable states are provided. The map is a local SVG schematic with approximate positions, price markers, a radius indicator and visual zoom, not real geocoding or navigation.

## Integration boundaries

- `src/models.ts`: typed property, room, policy, search and repository contracts.
- `src/data.ts`: sample catalog, availability and event-period pricing helpers, and `demoRepository`. Replace this repository and map backend responses to the models to connect live inventory. UI components do not call backend endpoints.
- `src/main.tsx`: search, results, detail and review screens. Hash routes support browser back/forward. Only search criteria are stored in session storage. Demo contact fields remain in the page, are not persisted, and are not transmitted.
- `src/styles.css`: centralized semantic color variables in `:root`, typography, layout and responsive behavior. Update the palette here rather than adding component colors.

Before production integration, agree on API/auth contracts, inventory and conflict checks, venue-local time semantics, pricing/tax/fee calculation, real addresses/map provider, policy inheritance and agreement versions. Client calculations are illustrative and must not become booking authority. The simulated outcomes are in-memory only and disappear on navigation/reload. There is no account, real notification, payment, contract acceptance record, or room hold.

**SKIP IMPLEMENTATION UNTIL GUEST EXPERIENCE IS DONE:** business onboarding/listing/calendar tools and all production payment, deposit, hold, refund, damage-claim and agreement workflows. Requirements remain in `context.md` and `event-space-booking.md`.

## Verification

```sh
npm run build
python -m pip install -r requirements-dev.txt
python -m playwright install chromium
npm test
```

Run the Vite server first for browser checks. Python Playwright checks search validation/persistence, strict parking and food filters, sorting/radius, details and totals, blocked dates/capacity, distinct reservation/request/quote outcomes, error recovery, mobile list/map, dialog focus and horizontal overflow. Screenshots are written to ignored `test-results/`. To use another local server set `BASE_URL`; to use a specific Chromium executable set `BROWSER_PATH`.
