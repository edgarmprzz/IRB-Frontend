# Guest Search UX — Screenshot Comparison

Evidence: user-supplied desktop screenshots of the signed-in InstaRoomBookings home/search page and Kayak hotel results. This review describes visible content only; no live interactions, mobile behavior, performance, or accessibility testing were performed. No application code changes are authorized by this review.

Implementation note (December 8, 2026): the user subsequently authorized the guest frontend. The discovery-only approval statements below describe the earlier review stage and are superseded by that go-ahead. Latest color direction uses the InstaRoomBookings indigo palette with Kayak's structure; see `context.md`. Screenshot evidence still does not establish live reference-site behavior.

## Intent to preserve

Help the public find and book event spaces through a familiar hotel-search experience. Kayak is the primary workflow and visual reference; Booking.com and Hotels.com support it. Adapt the interaction to event dates/times, attendees, occasions, and room policies. Business and payment requirements remain retained but their implementation is deferred until the guest experience is done.

## Comparison

| Area | Friend's site: visible evidence | Kayak: visible evidence | Direction for our frontend |
| --- | --- | --- | --- |
| Search entry | No location, date/time, guest-count fields, or main search button visible in this view | Prominent top search with destination, dates, occupancy, and a high-contrast Search button | Keep location, event date/start/end time, attendee count, and a clear Find spaces action together; make occasion easy to access |
| Page hierarchy | Large welcome heading, verification banner, wide account sidebar, and a dominant map | Compact search/header and filter area above a list/map workspace | Give discovery controls and comparable results the most useful space; keep account tasks accessible with less visual weight |
| Results | One map pin visible; no room cards, result count, price summary, or sort control visible | Result count, sorting, photo-rich cards, names, location, ratings, amenities, prices, and primary actions beside the map | Show room cards with photos, type, capacity, suitability, availability state, price basis/total, and View space action |
| Filters | Price, Size, and Filters buttons; their contents and selected state cannot be determined from the screenshot | Named filter categories, All filters with a count, and a visibly selected removable filter | Use explicit labels, clear active states/counts, removable selections, and advanced filters; distinguish guest capacity from floor area |
| Map | Large map with a generic pin and zoom controls | Map beside results with multiple price labels, map search, and zoom/fullscreen controls | Keep the map as a companion to the list, with comparable price labels and adjustable radius; provide clear unknown/quote states |
| Pricing | No room pricing visible | Price basis stated above results, prominent prices on cards and map, visible offer conditions | State event-period totals and known fees clearly; separate refundable deposits/holds; do not copy hotel nightly units |
| Next action | No room-specific next action visible in this view | Strong View deal buttons on result cards | Use View space, then a clear reservation/request path; approval requests must not look confirmed |
| Account requirements | Verification banner states email verification is required before booking | Search and results dominate the supplied view | Allow discovery to remain prominent; communicate booking prerequisites near the relevant step. Existing browsing restrictions are unknown |

## Primary finding

The friend's screenshot presents a map and account navigation before it presents the information needed to choose a space. The Kayak screenshot puts search context, refinement, comparable options, prices, and a next action together. The proposed frontend should follow that information hierarchy closely.

## Concrete layout direction

- Compact top navigation and an editable search bar.
- A filter row with an accessible full-filter panel and visible applied selections.
- Results count and sorting above photo-led cards on the left, with the map on the right at desktop widths. Use a balanced split similar to the supplied Kayak view; exact dimensions remain a design task.
- Each card should make the room's suitability, cost, booking mode, and next action easy to scan.
- Map markers should show useful prices when available. List/map hover, selection, and viewport synchronization are proposed behaviors to validate, not interactions proven by these screenshots.
- Keep search values and filters stable when exploring cards and the map. Radius remains a product requirement even though its control is not visible in the Kayak screenshot.
- Provide a mobile list/map switch and usable filter controls; mobile layouts were not supplied and remain unreviewed.

## Adapt selectively

Kayak's supplier price-comparison rows, hotel stars, breakfast filters, travel-product rail, promotional overlays, and nightly pricing are specific to its business. They are not automatic requirements for this room marketplace. Preserve the search/list/map hierarchy and visual clarity while replacing hotel details with room capacity, occasion fit, amenities, rules, availability, and event pricing. Ratings, comparisons, and favorites need their own scope/data decisions rather than invented content.

## Limits and next review

The initial friend's screenshot does not prove that search fields, listings, or sorting are absent elsewhere on the site. The Kayak screenshot establishes a visual reference but does not prove control behavior, responsive rules, or checkout behavior. Review further supplied screens before finalizing those interactions. The screenshot comparison does not authorize application implementation.

## Additional reference — Kayak search landing page

The user supplied a second Kayak screenshot showing the page before results. This complements the results/map reference rather than replacing it.

Visible evidence:
- Simple top navigation with branding and account/utility controls.
- A large light-background hero with a bold purpose-led headline and a decorative photo collage on the right.
- Travel-category shortcuts above a prominent horizontal search bar; Stays is visibly selected.
- Search groups destination, dates, and occupancy with a high-contrast Search action.
- Destination/deal cards follow below the main search area. A supplier-comparison checkbox and AI entry points are also visible.

Application to this product:
- Treat the landing page and results page as distinct stages: welcoming search first, comparable cards plus map after searching.
- Use a concise event-space headline such as “Find the right space for your occasion.” Avoid supplier-count claims that our product cannot substantiate.
- Make location, event date/start/end time, and attendees the primary search controls. Give occasion an easy optional selector or nearby shortcuts; exact placement remains open.
- Use relevant event-space photography and a restrained hero composition that keeps search prominent.
- If using category shortcuts, make them relevant occasions or space types, not unrelated travel products. Choosing a shortcut should not discard entered search values or silently impose amenity filters.
- Below-search inspiration may feature available space categories or locations when inventory supports it. Promotional deals, supplier comparison, AI features, and favorites are not implied requirements.
- Carry the submitted criteria into the compact editable search header on results. The screenshot pair motivates this continuity; exact live navigation behavior has not been tested.

Together the references establish the intended flow: landing/search → results with filters and map → space details → reservation or request. They do not establish checkout or mobile design.
