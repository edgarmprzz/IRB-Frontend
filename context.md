# Room Booking — Consolidated Context

Status: First guest frontend implemented after the user's explicit go-ahead on December 8, 2026. Earlier discovery-only instructions are superseded for this prototype. The imported file remains the detailed source; this file is the concise working brief.

## Product intent — preserve throughout implementation

A public web application that helps people find and book rooms and event spaces for occasions such as parties, dance rehearsals, meetings, Bible study, and outdoor gatherings. Businesses create profiles and list bookable spaces. Guests should quickly understand which spaces fit their location, timing, group, activity, and budget.

The defining experience is familiar hotel search adapted to event-space rental: a short search, useful results, filters, a map, clear space details, and a straightforward path to reservation. Avoid turning discovery into a long intake form or allowing detailed business operations to overwhelm it.

## HIGH PRIORITY — Booking page structure and navigation

The user explicitly prioritizes this structure because the experience must be intuitive. Preserve it throughout design and implementation:

1. **Booking entry:** selecting the product's booking section is analogous to selecting Stays on Kayak. It opens the booking search landing page; unrelated travel sections are not required.
2. **Search landing page:** show a clear event-space purpose and a prominent grouped search area. Ask for only a few useful inputs—location, event date/start/end times, and attendee count—with easy access to occasion. Provide one obvious Find spaces action. Use the supplied Kayak landing screenshot as the structural reference.
3. **Search results page:** submitting the search leads to the previously supplied Kayak-style results structure: compact editable search at the top, filters below, comparable photo-led space cards on the left, and a map with useful price markers on the right at desktop widths. Keep entered criteria and selected filters available and visible. Do not substitute a map-only account dashboard for this page.
4. **Continue toward booking:** selecting a space leads to its details and then the reservation/request flow, preserving search context. These later screens still require design review.

The two supplied Kayak screenshots represent successive stages of one guest journey, not competing layout alternatives. Their information hierarchy and intuitive progression take priority over decorative styling and secondary account/business features. Responsive adaptation must preserve that progression; exact mobile arrangements remain to be designed.

## Reference priority

1. **Kayak hotel booking is the primary source of truth for workflow, layout, and information hierarchy.** The user wants the experience to behave very much like its hotel-search experience. The latest explicit color direction uses the supplied InstaRoomBookings indigo palette, as documented below.
2. Booking.com and Hotels.com are supporting references.
3. Any additional website supplied later is supplementary and must preserve this booking direction.

Translate the reference interactions to event spaces: event dates and start/end times replace hotel stays; attendee count replaces hotel occupancy. Keep our own product identity and appropriate event-space labels.

Reference inspection status: The user supplied desktop screenshots of the signed-in InstaRoomBookings page and Kayak hotel results. The Kayak screenshot now establishes the primary visual reference: compact editable search, a filter row, photo-led result cards beside a price-marker map, and clear next actions. See `ux-review.md` for the comparison. Live interactions, mobile layouts, and checkout have not been verified; earlier automated Kayak access returned human verification.

## Guest journey and first build focus

1. **Search:** location, event date and start/end times, and guest count. Make occasion easy to select without a long questionnaire. Its exact placement—initial search or a prominent results refinement—remains a design decision. Offer flexible-date browsing where supported.
2. **Explore:** editable search, useful result cards, sorting, filters, and a coordinated map with adjustable radius. Preserve the search when switching views or refining it. Provide a practical mobile list/map experience.
3. **Refine:** occasion suggests suitable spaces and relevant filters; it does not silently apply amenity restrictions or exclude suitable room types. Show selected filters as removable chips and keep the full set accessible.
4. **Inspect a space:** photos, operator, location, capacity, amenities, applicable rules, availability, parking, and clear pricing. Distinguish the venue/operator profile from each bookable room and its exceptions.
5. **Reserve or request:** retain the selected space, date, times, and guest count. Support distinct paths for instant booking and host approval, according to backend capabilities. A request sent is not a confirmed booking.

Initial UI coverage should include search, results/map, space details, and a reservation/request review with appropriate outcome states. Use sample data until backend contracts are available; mark simulated outcomes clearly.

## Information and behavior to retain

- Core filters: location/radius, timing/availability, capacity and layout, price and pricing basis, space type, indoor/outdoor, accessibility, amenities, and booking mode.
- Activity-specific filters: outside food and catering, background noise versus event noise rules, amplified music, kitchen access, flooring, parking, setup/cleanup, and permits as relevant. Keep uncommon fields in advanced filters.
- Keywords may match published details and exceptions. A text match does not establish a confirmed amenity or policy. Structured fields determine strict filter eligibility.
- Show confirmed, estimated, shared, and unknown parking information distinctly. A strict minimum-parking filter requires a confirmed dedicated count or minimum. Broader alternatives must be visibly separate and must not silently change the search.
- Keep policy states such as allowed, conditional, approval required, prohibited, and unspecified. Room/time-specific rules override venue defaults where applicable. Unknown information must remain visibly unknown.
- Show total rental pricing for the selected period, currency, known required fees, and pricing basis. Keep minimum spend, booking deposits, refundable security deposits, and authorization holds distinct. Use request-a-quote states when pricing is unavailable.
- Use venue-local booking times and clear distance units. Handle loading, errors, empty results, unavailable spaces, and alternatives accessibly and responsively.
- Inventory is intended for ordinary public rental. Disclosed approval, public accounts, or permits may apply; closed employee-, student-, resident-, or organization-only facilities are outside the imported scope.

## Retained scope — SKIP implementation until the guest experience is done

These requirements remain part of the product. This is sequencing, not deletion or a permanent guest-only limitation. Preserve relevant fields in sample data and integration contracts when needed for guest screens, but defer the operational interfaces and production workflows below.

- Business onboarding, business/venue profiles, room creation and editing, inventory/calendar management, and policy inheritance with room-specific overrides.
- Standard policy entry, custom published searchable fields, full rental agreements, and reconciling contradictory policy summaries before publication.
- Real payment processing, booking deposits and balances, security deposits, card holds, refunds, conditional charges, damage/cleaning claims, and associated records.
- Binding agreement acceptance and versioned records of the exact terms and authorizations accepted; confirmation copies and renewed acceptance if terms change before commitment.
- Production booking conflict checks, approval administration, notifications, and backend enforcement. Guest UI may demonstrate their states; actual integration depends on the existing backend.
- Recurring reservation series and date-conflict handling, broad international coverage, specialized activity expansion, and usage analytics are retained candidates rather than automatic first-build commitments.

The imported file preserves the full detail for these areas. Revisit them after the guest journey is reviewed and considered complete; do not silently discard or implement them ahead of that sequence.

## Frontend and integration direction

Implemented stack: React, TypeScript, and Vite, following the user's preference for a conventional JavaScript ecosystem. A collaborator already has a backend, but its technology, API, authentication, and data contracts are unconfirmed.

Separate UI components from API access and data mapping. Use explicit models and a replaceable sample-data adapter so real endpoints can be connected without rewriting screens. Do not assume the backend already supports availability, payments, agreements, or any imported feature. The frontend language need not match the backend language.

## Comparison and decisions still open

- Both source files support a public marketplace with quick discovery. The user's latest direction establishes Kayak as the strongest reference and makes business/payment work deferred rather than removed.
- The imported file supplies detailed behavior; it is not proof of backend capability or approval to build every feature immediately.
- Its Where/When/Guests entry flow places occasion on results. The user's original brief emphasizes occasion among quick discovery questions. Preserve both intentions with easy occasion access; settle placement during design.
- Resolve the first-build boundary, occasion placement, booking versus inquiry behavior, account needs, map provider, launch geography, and backend contracts before production integration.
- References and research links inside the imported file are preserved source material, not independently revalidated research or evidence of market demand.

## Next step

Review the implemented guest prototype, then obtain the existing backend's contracts before production integration. The user's explicit implementation authorization supersedes the earlier instruction to stop after discovery. Business and payment operations remain deferred.


## Landing-page reference supplement

The user also supplied Kayak's search landing page. Use a distinct search-first landing screen with a clear event-space headline, relevant imagery, and a prominent grouped search bar; then transition to the compact search header and list/map results layout documented above. Carry search criteria forward. Occasion/space shortcuts and below-search inspiration may support discovery, but unrelated travel categories, supplier comparison, promotional claims, and AI tools are not automatic requirements. See `ux-review.md` for the screenshot-specific notes.


## Listing content — Available rooms and property information

The user explicitly wants listings to communicate both the available bookable room and metadata about the property itself, consistent with the hotel-search reference and retained event-space requirements.

- **Property/venue information:** property name, location, operator/profile, property photos, shared amenities, parking/accessibility information, and general policies where provided.
- **Specific room information:** room name/type, room photos, capacity/layout, room-specific amenities and policy exceptions, suitability for the occasion, selected date/start/end times, availability state, and applicable price and pricing basis.
- Make the room-to-property relationship clear. A property can contain multiple rooms; property-level information must not imply that every room has the same amenities, capacity, rules, or availability.
- Results should surface an available matching room or clearly identify the matching room options within a property. The exact choice between room-level cards and property cards with room summaries remains a layout decision; do not duplicate results ambiguously.
- On the property/detail page, let the guest inspect the property and choose among its matching room options without losing their search criteria. Distinguish unavailable rooms from rooms whose availability requires host confirmation.
- **Confirmed card-to-detail structure:** each result card presents one concise combined summary drawn from both the room and its property, like the hotel summaries in the supplied Kayak screenshot. For example, include room capacity, availability and price alongside property location and useful shared amenities. Do not split this into separate room and property result summaries or overload the card with full metadata. Clicking the card opens one detail page containing the full room details and the property information, organized into clear sections. Missing or unverified information remains visibly unknown; availability must reflect the selected event period and backend evidence.

This is a content hierarchy requirement, not authorization to invent live availability or begin backend implementation.

## Latest approved design and prototype decisions

- Retain the supplied InstaRoomBookings screenshot's color scheme while following Kayak's landing → list/map results structure: indigo/purple accent near `#4f40ed`, dark navy text, white and light gray surfaces, yellow for warnings. All component colors use centralized semantic CSS variables in `src/styles.css` so the palette can change in one place.
- Use stock or made-up illustrative room images. Label stock photography accurately; it does not depict actual listed venues. The user explicitly authorized these images so sample listings are visually complete.
- A recommended-spaces section is authorized. The landing page uses editorial demo selections, with no personalized, popularity, or verified-venue claims.
- Every field and label must remain event-room-specific: event date, start/end times, attendees, seated/standing capacity, occasion, amenities, parking certainty, food/catering and sound policies, and event-period pricing. No hotel stay or nightly-price assumptions.
- Implementation: React + TypeScript + Vite, typed room/property/search models, replaceable demo repository, session-persisted search criteria, distinct room/property detail sections, demo reservation/request/quote review and outcomes. Austin and Chicago are sample regions; schematic map positions are illustrative, not navigation.
- Business/payment scope: **SKIP IMPLEMENTATION UNTIL GUEST EXPERIENCE IS DONE.** No production accounts, business dashboard, payment processing, booking enforcement, agreement records, or backend integration are implemented. Detailed retained requirements in `event-space-booking.md` remain intact.

### First-build verification

Follow-up guest result-card additions: five noninteractive purple stars at each card's bottom left are visibly labeled **Demo rating**, with no fabricated review counts. Above each event price, a speaker icon and **Permitted sound** indicator describe sound the guests may make, rather than ambient noise. The indicator and room details share explicit per-room `permittedSound` sample policies: conversation only, moderate sound, amplified music with published cutoff/conditions, or unknown/ask host. Moderate permission is never inferred from amplified music being prohibited. Background-noise descriptions remain distinct. No decibel limits are invented. The Table Room's sample moderate-sound rule explicitly prohibits amplification; the Chicago hall's sound permissions remain unspecified.

Strict TypeScript compilation and the Vite production build pass. Chromium browser checks cover search validation and persistence, opt-in occasion suggestions, confirmed dedicated parking and structured food filters, sorting, price/radius filters, coordinated map markers, room/property details, gallery selection, rental fees versus refundable deposits, reservation/request/quote outcomes, unavailable dates, capacity guards, Chicago inventory, empty/error recovery, keyboard dialog focus and return, mobile list/map navigation, and horizontal overflow at 320, 390, 768, 1024 and 1440 pixels. Desktop and mobile screenshots were reviewed. No browser JavaScript errors were recorded. This does not establish backend behavior, real availability, cross-browser parity or production readiness.

### Design plan used for the first build

- Palette: accent `#4f40ed`, text `#18213c`, surface `#ffffff`, canvas `#f5f6f8`, muted text `#616779`, warning surface `#fff5d4`; additional semantic tokens cover status, borders, imagery overlays, and the illustrative map.
- Type: Manrope for room names and purposeful headlines; DM Sans for search controls, policies, and pricing.
- Layout: left-aligned landing headline and event-space photo composition above a grouped search; below it, three editorial demo picks. Results use compact editable search → filter row → photo-led cards beside an illustrative price-marker map. Details combine the room and its property in one page with a review sidebar. Mobile provides a list/map switch and stacked review.
- Review against brief: omit travel categories, supplier comparisons, promotional statistics, hotel ratings, and account dashboard hierarchy. Occasion suggestions are explicitly opt-in. A single combined card summary leads to one detailed listing. Visual emphasis stays on finding and comparing event rooms.

## Shared occasion taxonomy follow-up

Landing search and results refinement use one grouped taxonomy in `src/occasions.ts`: Business, Social, Community, and Creative & activities, plus Other occasion and the original unspecified option. These are curated public-marketplace labels, informed by the supplied Peerspace and Tagvenue category examples; they are not measured popularity or booking-volume claims. Stable IDs are stored in session search state and rendered as readable labels in review. Older saved labels are migrated: Meeting or workshop → Business meeting; Birthday or family gathering → Birthday celebration; Dance rehearsal → Rehearsal or performance; Bible study or discussion → Faith or religious gathering; Picnic or outdoor gathering → Community gathering. Bible study remains a supported sample use, and outdoor gatherings retain covered-terrace/food suggestions under community. Occasion choices only suggest opt-in refinements; they never silently restrict amenities, property types, or room eligibility. Editorial landing picks remain explicitly demo selections, not personalized recommendations. No backend occasion contract or occasion URL parameter exists yet.

## Results refinement follow-up

The prominent Instant booking shortcut is replaced by a Noise level selector labeled as permitted event sound: all, conversation only, moderate sound allowed, or amplified music allowed. Local demo matching uses explicit `permittedSound.level` only; ambient noise and amplification prohibitions are never used to infer permissions. Conditions remain visible on cards/details, and unknown policies are included only under all. Instant booking remains in All filters. Step-free access now follows Price. A visible raw keyword input shares `filters.keyword` with full filters and active chips. Existing case-insensitive, single literal substring matching against sample records is retained; commas have no special behavior. The placeholder is illustrative, not a multi-term query language. Backend keyword matching and comma semantics (including any AND/OR interpretation) are undecided and deferred. No API calls, tokenization, multi-term parsing, push, or deployment are added.
