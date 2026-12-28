# Decision log — Mini-shop (Task 3)

## 2026-12-22 — Routing structure

- **Did:** Chose a catalog route and a product-details route, with the cart as a dropdown panel.
- **Options considered:** A single page without routing or multiple routes; weighed navigation needs and setup cost. Read `docs/router.md` and Features 4/9 in `docs/TASK.md`.
- **Decision & justification:** Two routes (catalog and product page), with a dropdown cart — “This better matches user scenarios and navigation.”
- **Concepts explained:** The task does not prescribe a page count or a specific cart UI, but requires the cart summary to persist across navigation.
- **TODO:** None.

## 2026-12-22 — Routing library

- **Did:** Chose React Router for the catalog and product-details routes.
- **Options considered:** React Router or TanStack Router; weighed prior familiarity, setup, and fit with the app stack. Read `docs/router.md`.
- **Decision & justification:** React Router — “I tried TanStack in the previous task, and now I want to practice with React Router.”
- **Concepts explained:** A router maps URLs to page components, enabling the cart UI to remain available across route changes.
- **TODO:** None.

## 2026-12-22 — Router and page scaffolding

- **Did:** Added React Router route definitions for the catalog (`/`), product details (`/product/:productId`), and a not-found page. Added placeholder page components and mounted the cart summary outside the routes so it remains present during navigation.
- **Options considered:** Followed the previously logged choice of React Router and two routes; see the routing decisions above.
- **Decision & justification:** Used the previously logged decision: “I tried TanStack in the previous task, and now I want to practice with React Router.” The catalog and product page structure was chosen to match user scenarios and navigation.
- **Concepts explained:** The cart summary is currently a placeholder, not yet a functional dropdown or cart implementation.
- **TODO:** Implement page content and cart behavior.

## 2026-12-22 — Data router and product API

- **Did:** Changed routing to `createBrowserRouter` and `RouterProvider`. Connected the catalog loader to Fake Store API and rendered its products; added an API method to request a product by ID and a route error page.
- **Options considered:** The existing router setup and React Router's data router.
- **Decision & justification:** Chose the data router to use a loader.
- **Concepts explained:** None in this step.
- **TODO:** Connect the product-details request to its route and page; implement the remaining catalog and cart behavior.

## 2026-12-23 — Catalog card design

- **Did:** Created the catalog card design with product images, titles, prices, and ratings; added card hover styling and a responsive grid layout.
- **Options considered:** Not discussed; this entry records completed work.
- **Decision & justification:** The design implementation is present in the working tree; no separate rationale was provided.
- **Concepts explained:** The catalog grid renders a `ProductCard` for each product, and the rating label visually represents a value on a five-star scale.
- **TODO:** None.

## 2026-12-23 — Product details page

- **Did:** Added product details page content and styling to display the product image, rating, title, description, and price using the product provided by the route loader.
- **Options considered:** Not discussed; this entry records completed work.
- **Decision & justification:** The product information page was added; no separate rationale was provided.
- **Concepts explained:** The page reads its product data with React Router's `useLoaderData`.
- **TODO:** None.

## 2026-12-24 — Cart state and layout

- **Did:** Added a Zustand cart store with item, quantity, and panel visibility actions, plus a cart panel displaying its items and total.
- **Options considered:** Redux Toolkit or Zustand; the student's comparison was not discussed in this session.
- **Decision & justification:** Chose Zustand because it is simpler to implement and does not require wrapping the app in a provider, making it better for a small application. The Task 4 pairing has not yet been compared.
- **Concepts explained:** None in this step.
- **TODO:** Consider the Task 4 query-library pairing; implement cart persistence across reloads.

## 2026-12-24 — Product card navigation

- **Did:** Changed the card to an article with separate image and title buttons for product navigation; removed the unnecessary cart-click propagation handler.
- **Options considered:** A product link separate from cart controls or another separate interactive area; compared keyboard accessibility and click behavior.
- **Decision & justification:** Use an article with navigation on the image and title, “to avoid mixing card click events with clicks on buttons inside it.”
- **Concepts explained:** Stopping event propagation alone does not make nested buttons valid HTML.
- **TODO:** Address selective store subscriptions.

## 2026-12-24 — Full-card product link

- **Did:** Replaced the card navigation handler with a stretched product link, keeping cart controls above it and showing focus around the card.
- **Options considered:** A stretched link or manually handling clicks and keyboard interaction on the card container; considered keyboard accessibility, link semantics, and nested controls.
- **Decision & justification:** Chose the stretched link because it also removes the need to pass an `onClick` handler for navigation.
- **Concepts explained:** Cart controls remain separate interactive elements from the navigation link.
- **TODO:** Address selective store subscriptions.

## 2026-12-24 — Theme visual direction

- **Did:** Recorded the proposed light and dark palettes and visual direction; no theme implementation was added in this step.
- **Options considered:** Light Atomic Age styling and dark terminal styling, with CSS color variables, background gradients, noise texture, and distressed card borders.
- **Decision & justification:** The student supplied the visual direction and palette; a separate justification was not provided.
- **Concepts explained:** None in this step.
- **TODO:** Decide the Context interface and implement the theme in small steps.

## 2026-12-24 — Theme Context interface

- **Did:** Created a theme context and provider exposing the current theme and `toggleTheme`, and added a theme switch.
- **Options considered:** Exposing the current theme with `toggleTheme` or with `setTheme`; considered what actions consumers need. See `docs/context-api.md` → Understanding Context API.
- **Decision & justification:** Chose `toggleTheme` because there are only two themes and consumers cannot accidentally pass an incorrect value.
- **Concepts explained:** The selected theme must be connected to the `data-theme` CSS selectors for the styles to change.
- **TODO:** Connect the theme state to the CSS selectors and apply the chosen visual direction.

## 2026-12-24 — Applying the theme

- **Did:** Set `data-theme` on the document root in an effect synchronized with the current theme.
- **Options considered:** A root `data-theme` attribute set by `useEffect` or a class on a React container; compared application-wide coverage and compatibility with existing CSS selectors.
- **Decision & justification:** Chose `data-theme` in `useEffect` because there is no need to adapt the classes.
- **Concepts explained:** The effect keeps the document attribute in sync with the current context value.
- **TODO:** Apply the chosen visual direction.

**2026-12-24 — Note:** The student requested applying the theme and polishing the markup throughout the app at once; continued with a smaller, student-directed step instead.

## 2026-12-24 — Page background

- **Did:** Applied the chosen light and dark background colors with theme-specific radial gradients.
- **Options considered:** Background, product cards, or cart panel; considered visibility across pages and readability, using `src/shared/styles/themes.css`.
- **Decision & justification:** Start with the page background because it conveys the theme's main message.
- **Concepts explained:** Theme-specific CSS variables allow the same background rule to respond to the document's `data-theme`.
- **TODO:** Add the proposed noise texture and continue with other themed surfaces.

## 2026-12-24 — Header theme and title

- **Did:** Added the "Mini-shop" heading and styled the header, cart button, and theme switch using theme variables.
- **Options considered:** Follow the existing light and dark theme variables when styling the header and its controls.
- **Decision & justification:** Use "Mini-shop" as the heading; the student expects it to address the existing failing test.
- **Concepts explained:** A heading in the shared header can appear on both catalog and product routes.
- **TODO:** The existing test still fails because jsdom does not provide `window.matchMedia`; revisit the test setup.

## 2026-12-24 — Product card theme

- **Did:** Applied theme colors to product cards and added a green image glow in the dark theme that strengthens on hover.
- **Options considered:** Leave images on a dark surface or place them on a light backing; considered image readability and visual consistency.
- **Decision & justification:** Keep the dark backing with a subtle green shadow that becomes stronger on hover; a separate reason was not stated.
- **Concepts explained:** CSS theme variables can adapt card surfaces, borders, and image shadows to the selected theme.
- **TODO:** Check the result with representative product images.

## 2026-12-24 — Cart control styling

- **Did:** Styled add-to-cart and quantity buttons with theme-specific colors, hover and keyboard-focus states, and a disabled state for quantity controls.
- **Options considered:** Outlined or accent-filled buttons; considered visibility, readability in both themes, and disabled states.
- **Decision & justification:** Use outlines in the dark theme because they match the Fallout aesthetic, filling them green on hover; use filled buttons in the light theme that lighten on hover.
- **Concepts explained:** Theme variables can define different button states while keeping control styles consistent.
- **TODO:** Check the controls visually in both themes.

## 2026-12-24 — Cart item layout

- **Did:** Chose a vertical layout for cart item records.
- **Options considered:** Table columns or vertically stacked item records; weighed small-screen fit and the need to align values across records. Read `docs/TASK.md` → Features 3–4 and inspected `CartPanel.tsx` / `CartItem.tsx`.
- **Decision & justification:** Vertical item records — “they’ll look good on a small screen and don’t need alignment between records.”
- **Concepts explained:** Layout choice affects how product, quantity, price, and removal controls group together.
- **TODO:** Apply the layout and title treatment in the cart styling step.

## 2026-12-24 — Cart title length

- **Did:** Chose to show product titles across multiple lines with a height limit.
- **Options considered:** One-line ellipsis or a multi-line height limit; weighed panel compactness against how much of each title remains visible.
- **Decision & justification:** Multi-line title with a height limit — “to show more information.”
- **Concepts explained:** A visual clamp can preserve more of a title while keeping rows bounded.
- **TODO:** Apply the title treatment in the cart styling step.

## 2026-12-24 — Cart panel visual direction

- **Did:** Chose to carry the product card styling into cart labels and buttons, and add `VAULT TERMINAL // 2077` to the panel.
- **Options considered:** Basic theme variable styling or adding details from the card concepts; weighed visual continuity and whether decorative details fit the cart. Reviewed the supplied card concept and existing product card CSS.
- **Decision & justification:** Reuse the card button and label styling, with the technical caption on the panel, to carry the same atmosphere into the cart.
- **Concepts explained:** Shared theme variables keep interactive controls consistent while component CSS handles layout and decorative details.
- **TODO:** Review the panel in both themes.

## 2026-12-24 — Cart panel styling

- **Did:** Styled CartPanel and CartItem with theme variables, a terminal caption, stacked item records, three-line title clamping, and card-consistent buttons.
- **Options considered:** Followed the logged choices for vertical records, multi-line title display, and card styling continuity.
- **Decision & justification:** Applied the previously chosen layout and visual direction.
- **Concepts explained:** CSS line clamping bounds long titles while retaining multiple visible lines; theme variables keep the panel adaptable to light and dark modes.
- **TODO:** Review the panel visually in both themes.

## 2026-12-24 — Cart scrollbar colors

- **Did:** Colored the item list scrollbar with theme surface and accent variables, including a hover state.
- **Options considered:** Theme-aware thumb and track colors or leaving the browser default; considered consistency with the cart panel in both themes.
- **Decision & justification:** Use theme colors so the scrollbar matches the active theme.
- **Concepts explained:** `scrollbar-color` covers browsers that support the standard property; WebKit pseudo-elements style Chromium and Safari scrollbars.
- **TODO:** Review the panel and scrollbar in both themes.

## 2026-12-24 — Centralized mock palette

- **Did:** Chose to update the shared light and dark theme colors from the supplied card concept and keep card-only surfaces in shared theme variables.
- **Options considered:** Replace shared palette values together or isolate card colors locally; weighed cross-app consistency against component-specific colors. Read `themes.css` and `ProductCard.module.css` and reviewed the supplied mock.
- **Decision & justification:** Update common colors and add any card-specific variables centrally “so the whole color palette is managed in one place.”
- **Concepts explained:** Shared CSS custom properties let components inherit theme changes; component-specific tokens can still live in the same theme definitions.
- **TODO:** Adapt the card typography, labels, and SVG artwork to the mock.

## 2026-12-24 — Applying the mock palette

- **Did:** Updated shared light and dark colors in `themes.css`, added centrally managed card surface, border, price, and technical font tokens, and connected the product card surface to its card tokens.
- **Options considered:** Applied the previously chosen shared palette and card-specific token approach.
- **Decision & justification:** Followed the supplied mock values and kept card-only colors in the shared theme file.
- **Concepts explained:** The same token names can hold different values under each `data-theme`, while card tokens allow targeted surfaces.
- **TODO:** Adapt the product card to the supplied labels and theme-specific icons.

## 2026-12-24 — Product card mock details

- **Did:** Chose the mock's shop names and theme-specific header icons for the product cards.
- **Options considered:** Use the supplied light/dark labels and icons, or keep one shared shop label and icon; weighed fidelity to the mock and the theme atmosphere.
- **Decision & justification:** Use `WASTELAND` / `ATOMIC SHOP` as the shop name and place the matching theme icon at the right of the card header “for atmosphere.”
- **Concepts explained:** Theme context can select decorative artwork while CSS variables handle theme-specific color.
- **TODO:** Review the adapted product cards in both themes.

## 2026-12-24 — Product card mock styling

- **Did:** Added theme-specific shop names and SVG marks, technical taglines, product ID labels, inset product image surfaces, prices, purchase controls, ratings, and catalog status labels to the product cards.
- **Options considered:** Followed the supplied mock while preserving existing product navigation, rating, and cart quantity behavior.
- **Decision & justification:** Applied the provided light/dark mock direction and its theme-specific names and icons.
- **Concepts explained:** Theme context selects the decorative name and SVG; CSS variables provide colors and card-specific surfaces.
- **TODO:** Review the adapted product cards in both themes.

## 2026-12-24 — Store header and card refinements

- **Did:** Moved the store name, tagline, and theme icon into the app header; replaced the light icon with a no-fill atomic mark; centered cart controls; adjusted light image shadows and dark button/star colors; set theme-specific status copy; fixed the full-card link stacking so controls remain clickable.
- **Options considered:** Store branding in product cards or the shared header; a filled or line-based light icon; reviewed the header and card stacking styles and the available product data.
- **Decision & justification:** Put `WASTELAND` / `ATOMIC SHOP` and the corresponding symbol in the store header. Use `AVAILABLE` in dark and `IN STOCK` in light as requested for the mock atmosphere.
- **Concepts explained:** The card-wide anchor overlay must sit below cart controls; SVG stroke-only paths avoid unintended fills.
- **TODO:** Visually review the header and cards in both themes.

## 2026-12-24 — Product card labels and alignment

- **Did:** Set theme-specific purchase labels and product ID prefixes, and made the product record stretch so card actions align across each catalog row.
- **Options considered:** Followed the requested light/dark copy and compared natural content height with a flexible record area for row alignment.
- **Decision & justification:** Use `PURCHASE` / `ITEM` in dark and `BUY NOW` / `PRODUCT` in light, with equal-height records so row actions line up.
- **Concepts explained:** A flex-growing inner record lets its action area settle at the same bottom position when grid cards share a row height.
- **TODO:** Visually review button alignment across a row in both themes.

## 2026-12-24 — Product card purchase row

- **Did:** Moved the price next to the purchase button or quantity counter at the bottom of each card.
- **Options considered:** Keep the price near the title or group it with the purchase controls; considered scan order and the bottom alignment across cards.
- **Decision & justification:** Group price and action at the bottom as requested.
- **Concepts explained:** A full-width flex row keeps price and action on opposite sides while the inner record pushes the row to its bottom edge.
- **TODO:** Visually review the purchase row in both themes.

## 2026-12-24 — Theme content in context

- **Did:** Moved theme-dependent shop copy and brand asset selection into ThemeContext, added text/asset getters, and moved both theme marks into `src/shared/assets`.
- **Options considered:** Let each component branch on the active theme or expose semantic content getters from the context; considered keeping theme selection logic in one place. Read the existing theme context/provider and inspected its consumers.
- **Decision & justification:** Keep theme-dependent copy and asset selection inside the context so consumers request semantic values instead of checking the active theme.
- **Concepts explained:** A context can expose semantic getter methods while the provider owns the mapping from current state to display content.
- **TODO:** Review theme-dependent content and icon in both themes.

## 2026-12-24 — Mobile header and cart icon

- **Did:** Reflowed the header on narrow screens and replaced the Cart Summary text button with a theme-specific SVG icon and item-count badge.
- **Options considered:** Keep the text button or use the supplied icon concept; compared header width and the space needed for the theme toggle and navigation.
- **Decision & justification:** Use the icon and count badge and place mobile header content in two rows so the controls fit.
- **Concepts explained:** The theme context maps the cart icon asset; grid areas assign the brand, navigation, and controls to stable mobile positions.
- **TODO:** Review the mobile header and cart icon at phone width in both themes.

## 2026-12-24 — Detail page and cart controls

- **Did:** Matched the detail page to the product card visual system while keeping its image-left and information-right order; added purchase/quantity control, styled the catalog link like the buttons, aligned cart item price with removal, replaced removal text with the supplied trash icon, and set CartPanel padding to 10px.
- **Options considered:** Followed the requested enlarged-card layout and current element order; kept the trash mark as a separate SVG asset with CSS theme coloring.
- **Decision & justification:** Apply the supplied structure and control placement so detail, catalog, and cart share the same visual language.
- **Concepts explained:** Flex layout keeps price and remove control on one bottom row; a mask lets the external SVG icon take its color from theme CSS.
- **TODO:** Review detail and cart layouts at desktop and mobile widths.

## 2026-12-24 — Show cart removal icon

- **Did:** Made the masked SVG span a block element so its width and height render.
- **Options considered:** Keep the SVG mask or use a direct image; inspected the button markup and found the masked span was still inline.
- **Decision & justification:** Keep the theme-colored mask and give it a box so the icon can appear.
- **Concepts explained:** Inline spans ignore explicit width and height; block or inline-block elements honor them.
- **TODO:** Review icon visibility in both themes.

## 2026-12-24 — Current-color removal icon

- **Did:** Replaced the CSS-masked removal mark with a shared inline SVG component whose path uses `currentColor`.
- **Options considered:** Keep the mask or render the SVG inline; considered whether the icon should inherit the button's theme color directly.
- **Decision & justification:** Use `currentColor` so the icon follows the remove button color without a mask.
- **Concepts explained:** Inline SVG paths inherit the computed text color through `currentColor`.
- **TODO:** Review removal icon color in both themes.

## 2026-12-24 — SVG asset for removal icon

- **Did:** Replaced the React SVG component with a plain SVG symbol asset and referenced it through `<use>`; set the host SVG `color` in CSS.
- **Options considered:** Keep the SVG in a TSX component or store it as a plain asset and use an external SVG symbol; considered keeping the icon color controlled by CSS `currentColor`.
- **Decision & justification:** Use a plain SVG asset so the icon markup lives in the assets folder and the CSS supplies its color.
- **Concepts explained:** The host SVG element provides inherited `currentColor` to the referenced symbol.
- **TODO:** Review the removal icon in both themes.

## 2026-12-24 — Emit removal SVG as a file

- **Did:** Forced Vite to emit `remove-item.svg` as a separate asset instead of inlining it as a data URL.
- **Options considered:** Keep Vite's inline URL or opt out of inlining; inspected the asset size and external `<use>` reference.
- **Decision & justification:** Keep the icon as an external SVG file so the `<use>` fragment can resolve its symbol.
- **Concepts explained:** Vite inlines small assets by default; external SVG symbol references need a file URL with a fragment.
- **TODO:** Verify the trash icon is visible in both themes.

## 2026-12-24 — Global color transitions

- **Did:** Added shared color, surface, border, shadow, and SVG fill/stroke transitions at 300ms ease and aligned existing component transitions.
- **Options considered:** Set a shared transition baseline and preserve explicit motion effects, or tune each component separately; considered consistent theme switching across the app.
- **Decision & justification:** Apply a uniform 300ms ease color transition throughout the app as requested.
- **Concepts explained:** Component-level `transition` declarations replace the global shorthand, so existing declarations need the color properties added explicitly.
- **TODO:** Review theme changes across components.

## 2026-12-24 — Theme loading animations

- **Did:** Added an animated Atomic Reactor for light mode and staggered Pip-Boy segments with a blinking cursor for dark mode; RootLayout now renders either the loading indicator or the route outlet.
- **Options considered:** Used the supplied orbit visual and motion descriptions; compared spinner-style light motion with sequential terminal segments in dark mode. Included a reduced-motion fallback.
- **Decision & justification:** Follow the requested theme-specific loading copy and animations, and keep route content hidden while navigation is loading.
- **Concepts explained:** `useNavigation().state` reports router loading activity; CSS theme selectors choose visual motion while context getters provide the text.
- **TODO:** Review both loading states and reduced-motion behavior.

## 2026-12-24 — Theme completion and Features 1–5 review

- **Did:** Recorded the student's confirmation that both themes match the expected design. Audited Task 3 Features 1–5: Feature 1 setup is present but formatting check fails; Feature 2 Zustand integration is present; Features 3–4 product/cart interactions and shared cart summary are implemented; Feature 5 theme Context and app-wide switch are implemented and visually reviewed by the student.
- **Options considered:** Compared the task requirements with the current project configuration, store, shared layout, theme provider, and available checks.
- **Decision & justification:** Mark the visual theme review complete based on the student's confirmation; report implementation readiness separately from format and test results.
- **Concepts explained:** Typecheck, lint, and production build passing do not replace formatting or behavior-test checks.
- **TODO:** Resolve Oxfmt findings in `src/app/App.tsx`, `src/features/theme/index.ts`, `src/features/theme/useTheme.ts`, `src/shared/index.ts`, and `src/shared/styles/index.ts`. Fix the App smoke test's missing `window.matchMedia` setup and its stale Mini-shop heading expectation. The Catalog `NavLink` remains in the shared header and is hidden on its active catalog route by `a.active { display: none; }` in `src/shared/styles/globals.css`.

## 2026-12-24 — Full texture treatment

- **Did:** Chose to preview all three texture layers together: background grain and fading, worn frame edges, and light surface scratches/dust.
- **Options considered:** Start with background only, add textures to surfaces, or include worn borders too; weighed the complete visual impression against text and control legibility. Use the supplied SVG `feTurbulence` technique for grain rather than raster textures.
- **Decision & justification:** Apply all layers at once “to understand the overall picture and decide whether it is worth adding.”
- **Concepts explained:** The SVG noise asset generates texture; theme variables control blend modes and opacity, while masked pseudo-elements add edge wear.
- **TODO:** Review the full texture treatment in both themes and decide whether to keep it.

## 2026-12-24 — Applying texture layers

- **Did:** Added a tiled `feTurbulence` noise SVG, theme-specific background grain and blend modes, subtle surface wear on cards/details/cart surfaces, and masked worn borders.
- **Options considered:** Applied the previously chosen full treatment with separate theme variables for paper fading and terminal phosphor wear.
- **Decision & justification:** Kept texture opacity and blend values centralized in `themes.css` so the two material styles can be tuned independently.
- **Concepts explained:** `background-blend-mode` layers grain over a surface; a masked pseudo-element creates gaps in frame lines without hiding content or intercepting pointer events.
- **TODO:** Review both themes visually and decide whether the texture intensity is worth keeping.

## 2026-12-24 — Texture intensity adjustment

- **Did:** Made the background grain coarser and more visible; reduced scratch, surface-noise, and worn-border contrast on cards and other surfaces.
- **Options considered:** Increase overall texture or tune background and surfaces independently; weighed visible background grain against card readability.
- **Decision & justification:** Use separate coarse background noise and fine low-opacity surface noise based on the student's feedback.
- **Concepts explained:** Separate SVG noise assets let background scale and card intensity change independently.
- **TODO:** Review the adjusted texture balance in both themes.

## 2026-12-24 — Cart panel surface and quantity alignment

- **Did:** Matched the cart panel's base background to the header surface and centered quantity controls inside each cart item.
- **Options considered:** Keep the textured cart panel background or use the header's plain surface; considered visual consistency. Centered the controls within their own full-width row.
- **Decision & justification:** Match the panel base to the header and center quantities as requested.
- **Concepts explained:** The quantity wrapper provides a full-width alignment area without changing the shared counter component.
- **TODO:** Review the cart panel in both themes.

## 2026-12-24 — Texture review confirmation

- **Did:** Recorded the student's visual review of the theme textures and cart panel.
- **Options considered:** None; this records the student's review of the implemented palette, texture intensity, and cart layout.
- **Decision & justification:** The student confirmed that everything looks good.
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-24 — Feature 6 rationale location

- **Did:** Added the context-versus-store rationale to the English README.
- **Options considered:** Add it to `README.md` or keep it among the chronological notes in `CHANGELOG.md`; considered reviewer visibility and readability.
- **Decision & justification:** Use `README.md` so the explanation is easy to find and does not get lost among log entries.
- **Concepts explained:** Context consumers update when the provided value changes; Zustand selectors let components subscribe to selected state.
- **TODO:** None.

## 2026-12-24 — Features 1–6 readiness check

- **Did:** Rechecked Task 3 Features 1–6 and the project commands. The implementation for all six features is present; Features 1–5 were reviewed against setup, store/cart, shared summary, and theme requirements; Feature 6 rationale is in the English README.
- **Options considered:** Compared the current implementation with `docs/TASK.md` and ran typecheck, lint, format, unit tests, build, and harness verification.
- **Decision & justification:** Mark Features 1–6 implemented, with the unit smoke test still blocking a clean test result.
- **Concepts explained:** A feature can be implemented while its current test harness still fails before reaching the assertion.
- **TODO:** Fix the unit smoke test setup for `window.matchMedia` and update the stale `Mini-shop` heading expectation; the Playwright smoke spec also still expects `Mini-shop` and needs a later update.

## 2026-12-24 — Initial route loading fallback

- **Did:** Added the shared `LoadingIndicator` as the root route's `HydrateFallback` so it appears during initial loader work.
- **Options considered:** Add a route-level fallback or investigate hydration configuration; checked whether `future.v7_partialHydration` or `hydrationData` is configured. See `docs/router.md` and the React Router route API.
- **Decision & justification:** Use the same neutral loader for the initial fallback because it was planned for use everywhere.
- **Concepts explained:** `RootLayout`'s navigation state covers route transitions, while `HydrateFallback` provides UI during initial route loading.
- **TODO:** None.

## 2026-12-24 — Shared error page widget

- **Did:** Extracted the common illustration, content layout, return link, and card-like surface into `ErrorWidget`; both error pages now pass their own text and image through props.
- **Options considered:** Extract the full shared presentation into a prop-driven widget or extract only its visual shell and keep content markup in each page; considered duplicate markup and page-specific copy/assets.
- **Decision & justification:** Use a prop-driven `ErrorWidget` because both pages share the layout but use different text and illustrations, which the student has adjusted.
- **Concepts explained:** Shared widget owns common presentation; route pages provide route-specific data.
- **TODO:** Review both error pages at desktop and mobile widths.

## 2026-12-24 — Store testing strategy

- **Did:** Defined the first Feature 8 test scope around `useCartStore`: initialization and persistence, `addItem`, `toggleCartOpen`, `removeItem`, `decreaseItemQuantity`, `clearCart`, and storage updates after actions.
- **Options considered:** Start with the store, component behavior, or ThemeContext; considered which layer provides the core behavior the other UI depends on. Read `docs/README.md` → Vitest / React Testing Library and `docs/state-management.md` → Zustand Testing.
- **Decision & justification:** Start with the store because it is the core functionality; if it does not work, the rest matters less.
- **Concepts explained:** Store behavior can be tested in isolation from rendered components; the existing `App.test.tsx` is only a smoke test.
- **TODO:** Resolve formatting and Oxlint file/function length warnings, then check coverage.

## 2026-12-24 — Cart store tests reviewed

- **Did:** Reviewed the student-authored `cartStore.test.ts`; all 27 tests pass, and the fixture now covers the full `Product` type. The initialization test creates a fresh store after seeding `localStorage`.
- **Options considered:** Keep the scenarios together or split them into smaller test files/groups; considered Oxlint's file and function length limits and how easy each action group is to review.
- **Decision & justification:** Unresolved (not student's call) — no choice has been made yet about test file organization.
- **Concepts explained:** Dynamic import after `vi.resetModules()` allows the persistence middleware to initialize a fresh store from the seeded storage; each test needs reliable setup and cleanup.
- **TODO:** Format `cartStore.test.ts`, resolve its Oxlint max-lines warnings, and run coverage.

## 2026-12-24 — Product card hover effect

- **Did:** Changed the product card hover effect so the image enlarges and lifts slightly.
- **Options considered:** Keep the image static or animate it on hover; considered how the product image should relate visually to the card surface.
- **Decision & justification:** Enlarge and lift the image to create the effect that it comes out of the card.
- **Concepts explained:** None.
- **TODO:** None.

## 2026-12-24 — Unit test coverage in progress

- **Did:** Added and reviewed tests for the cart store, theme provider/context, and shared UI components. The student ran coverage and reports it is still below the required threshold.
- **Options considered:** Continue expanding unit tests across uncovered behavior or stop with current coverage; considered the Feature 8 coverage threshold.
- **Decision & justification:** Continue adding tests because current coverage is too low.
- **Concepts explained:** Passing targeted suites does not establish that the project-wide coverage threshold is met.
- **TODO:** Continue tests for uncovered components and behavior; rerun full coverage and resolve outstanding Oxfmt/Oxlint findings.

## 2026-12-24 — Coverage still below target

- **Did:** Added tests for cart components and split cart store tests into smaller files. Targeted store and cart test suites pass (39 tests), but the student reports overall coverage is still low; no exact percentage was recorded.
- **Options considered:** Continue adding tests for uncovered behavior or consider Feature 8 complete; considered the required project-wide coverage threshold.
- **Decision & justification:** Continue adding tests because coverage remains below the target.
- **Concepts explained:** Passing a targeted test group does not confirm the overall coverage threshold.
- **TODO:** Keep adding tests, rerun project-wide coverage, and format `CartPanel.test.tsx`.

## 2026-12-24 — E2E work prioritized

- **Did:** Paused remaining component-test work and switched focus to Feature 9 (Playwright E2E). The student reports statement coverage is sufficient by the criteria; overall coverage was previously reported below target, so Feature 8 remains open pending full coverage confirmation and component tests if time allows.
- **Options considered:** Continue component tests now or prioritize E2E journeys; considered the reported statement coverage and the separate Feature 9 requirement.
- **Decision & justification:** Defer remaining component tests and move to E2E because statement coverage is currently sufficient by the student's assessment; return to component coverage if time remains.
- **Concepts explained:** Feature 9 requires the key user journeys to run against the built app; the existing smoke spec still expects the obsolete `Mini-shop` heading.
- **TODO:** Decide E2E journey structure, network strategy, and locator organization before writing specs.

## 2026-12-24 — E2E API stubbing

- **Did:** Chose to stub the products API for Playwright E2E runs.
- **Options considered:** Stub the response with `page.route` or call the live API; considered CI reliability and what the E2E test should prove. See `docs/README.md` → Playwright / Mock APIs.
- **Decision & justification:** Stub the API because it returns one page of products and is easy to mock.
- **Concepts explained:** A deterministic API stub keeps end-to-end tests focused on user-visible app behavior.
- **TODO:** None; journey grouping and locator organization are recorded in later entries.

## 2026-12-24 — Independent E2E journeys

- **Did:** Chose separate Playwright tests for the required user journeys.
- **Options considered:** One sequential end-to-end flow or separate tests per journey; considered failure isolation and how clearly each test identifies a broken behavior. See `docs/README.md` → Playwright.
- **Decision & justification:** Use separate tests so checks stay isolated.
- **Concepts explained:** Independent tests make a failure easier to attribute to one user journey.
- **TODO:** Choose inline locators or a shared page-object/helper structure.

## 2026-12-24 — E2E Page Object structure

- **Did:** Chose a Page Object structure for Playwright locators and reusable actions.
- **Options considered:** Keep role-based locators inline or extract repeated locators/actions into a page object; considered readability, update cost, and expected suite growth. See `docs/README.md` → Playwright.
- **Decision & justification:** Use a Page Object because it is structurally organized and easy to update and extend.
- **Concepts explained:** Page objects centralize page-facing locators and actions while tests describe user journeys.
- **TODO:** None; methods, fixture data, and journey coverage are recorded in later entries.

## 2026-12-24 — E2E actions and product fixture

- **Did:** Defined Page Object actions for the catalog and cart, and chose a local JSON fixture containing the real API response.
- **Options considered:** Use locally stored API-shaped data or depend on the live API; considered realistic conditions and avoiding an external network dependency. For the Page Object, catalog actions include opening a product, adding it, and increasing quantity; cart actions include opening/closing, removing, clearing, and changing quantity.
- **Decision & justification:** Store the real API response in a local array so test conditions stay realistic without depending on the external API.
- **Concepts explained:** A local fixture keeps the response shape representative while making the test network deterministic.
- **TODO:** None; locator choice and journey mapping are recorded in later entries.

## 2026-12-24 — Semantic E2E locators

- **Did:** Chose Playwright locators based on accessible roles and names.
- **Options considered:** Use semantic role/name locators or `data-testid`; considered checking user-facing semantics versus coupling tests to implementation details. See `docs/README.md` → Playwright.
- **Decision & justification:** Prefer accessible roles to verify the interface semantics.
- **Concepts explained:** Role-based locators find controls by the semantics exposed to users and assistive technology.
- **TODO:** None; the journeys and Page Object implementation have been added.

## 2026-12-24 — Feature 9 E2E readiness review

- **Did:** Reviewed the four independent Playwright journeys and ran them against the production build with the local API stub; all four passed.
- **Options considered:** Compared the implemented scenarios with Feature 9's required add-to-cart, quantity change, cart retention across navigation, and theme toggle journeys.
- **Decision & justification:** Mark the required E2E coverage ready because all four required journeys pass headlessly against the built app.
- **Concepts explained:** Each test uses a fresh Playwright page context, while cart persistence is checked within its navigation journey.
- **TODO:** None for Feature 9's stated journeys; cart persistence across a full reload is extra coverage beyond the listed E2E requirement.

## 2026-12-24 — GitHub Pages SPA fallback

- **Did:** Updated `.github/workflows/pages.yml` on the `pages-deploy-404` branch to copy the currently published module's `index.html` to the shared root `site/404.html` after each module build is saved.
- **Options considered:** Keep the existing routing-only fallback or copy the currently published module's index; considered deployment simplicity and the fact that each application is maintained in a separate repository.
- **Decision & justification:** Copy the currently published module's index because each application is in a separate repository, so the shared fallback matching the latest module is acceptable.
- **Concepts explained:** GitHub Pages serves the root `404.html` for missing paths; SPA fallback content must boot the app whose client-side route should handle the URL.
- **TODO:** Merge the Pages workflow PR and validate the deployment.

## 2026-12-24 — Custom fetch errors

- **Did:** Added custom error messages when `getAllProducts` or `getProductById` fetch promises reject.
- **Options considered:** Not discussed in this logging request.
- **Decision & justification:** Unresolved (not student's call) — the reason for choosing custom messages was not discussed.
- **Concepts explained:** The current `catch` handles rejected fetch promises; HTTP responses with an error status are not rejected automatically and are not checked via `response.ok` here.
- **TODO:** None.

## 2026-12-24 — Empty catalog message

- **Did:** Added an empty-catalog state in `CatalogCards` with the heading `No products available` and a message asking the user to check back later.
- **Options considered:** Show a clear empty state or leave the catalog area without product feedback; considered what the user should see when there are no products.
- **Decision & justification:** Treat a successful empty array as an empty-catalog case because the student assumes the API may return HTTP 200 with no products.
- **Concepts explained:** Empty data is different from a request failure; the current `productsLoader` still throws when the product array is empty, so the page test's custom loader does not exercise production behavior.
- **TODO:** Resolved in the following product-loader entry; format the new loader and catalog tests.

## 2026-12-24 — Empty product response handling

- **Did:** Updated `productsLoader` to pass through a successful empty product array and added tests for product results, an empty result, and propagated API errors.
- **Options considered:** Treat an empty successful response as an empty catalog or throw a loader error; the choice and rationale are recorded in the empty-catalog entry above.
- **Decision & justification:** Pass through an empty array because the student assumes the API may return HTTP 200 with no products and wants the catalog empty-state shown.
- **Concepts explained:** API rejection still propagates to the route error boundary, while a successful empty array renders the catalog's empty-state message.
- **TODO:** Format `productsLoader.test.ts` and `CatalogCards.test.tsx`.

## 2026-12-24 — Flatten nested component CSS

- **Did:** Rewrote nested rules in `ProductCard.module.css` and `CartItem.module.css` as flat selectors to avoid jsdom CSS parser warnings.
- **Options considered:** Flatten the CSS nesting or keep it and adjust test-environment style processing; considered warning noise and stylesheet readability.
- **Decision & justification:** Flatten the rules to remove jsdom warnings without changing the test environment.
- **Concepts explained:** Vite handles CSS nesting in the production build, while jsdom's CSS parser does not accept the nested rules in these stylesheets.
- **TODO:** None.

## 2026-12-28 — TanStack Query integration direction

- **Did:** Chose to keep React Router loaders as the owners of product loading while adding TanStack Query caching.
- **Options considered:** Keep loaders as the loading boundary and use the query cache from them, or move remote-data ownership into page components with `useQuery`; considered preserving loading state, loading ownership, and error handling. See `docs/router.md` and the official TanStack Query guides for [query options](https://tanstack.com/query/latest/docs/framework/react/guides/query-options) and [router integration](https://tanstack.com/query/latest/docs/framework/react/guides/prefetching).
- **Decision & justification:** Keep the current structure because it is important to preserve the loading state, loaders as the loading owners, and the existing error handlers.
- **Concepts explained:** Query options can share query keys and functions; loaders can prime/read the query cache while pages continue consuming loader data.
- **TODO:** Decide where shared product query options and the QueryClient access belong, then connect both loaders to the cache.

## 2026-12-28 — Shared product query options

- **Did:** Chose to keep product query options in one shared module.
- **Options considered:** Define options centrally in a product query module or locally beside each loader; considered central management and reuse. See the official TanStack Query guide for [query options](https://tanstack.com/query/latest/docs/framework/react/guides/query-options).
- **Decision & justification:** Put them in a shared module “чтобы менеджить все в одном месте.”
- **Concepts explained:** A shared query-options factory can keep a query key and its fetch function together for reuse.
- **TODO:** Decide how loaders receive the shared QueryClient, then connect both loaders to the cache.

## 2026-12-28 — Query ownership moved to pages

- **Did:** Replaced the earlier loader-owned fetching direction with component-owned queries using TanStack Query; the shared product query-options module remains the chosen place for query definitions.
- **Options considered:** Keep React Router loaders as the loading boundary or move product queries into page components; considered architecture complexity and ownership of loading and errors. See the official TanStack Query guides for [queries](https://tanstack.com/query/latest/docs/framework/react/guides/queries) and [query options](https://tanstack.com/query/latest/docs/framework/react/guides/query-options).
- **Decision & justification:** Call queries in components “чтобы упростить архитектуру.”
- **Concepts explained:** With component queries, `useLoaderData` and loader-driven navigation loading no longer provide product data/status; each query consumer must render query loading and error states, or route query errors into an error boundary.
- **TODO:** Decide whether query errors should be rendered by the pages or sent to the existing React Router error page; then remove the obsolete loaders and connect both pages to the shared query options.

## 2026-12-28 — Query errors use the error boundary

- **Did:** Chose to send query errors to an error boundary when moving data queries into page components.
- **Options considered:** Render query errors in each page or send them to the existing error page through an error boundary; considered reuse of current error UI and whether `ErrorPage` needs changes. See the [TanStack Query error boundary reference](https://tanstack.com/query/latest/docs/framework/react/reference/functions/QueryErrorResetBoundary).
- **Decision & justification:** Use the error boundary because “это должно предотвратить переделку вызова ErrorPage.”
- **Concepts explained:** Query state is exposed to components, while configured query errors can be thrown during rendering and handled by an error boundary.
- **Skills used:** /debug-coach, /review
- **TODO:** Fix the stale LoadingIndicator call sites and update page tests to provide a QueryClient and control query results; rerun typecheck, tests, and format checks.

## 2026-12-28 — Mock product API in page tests

- **Did:** Chose to mock `productsAPI` for page tests after moving product loading from route loaders to TanStack Query hooks.
- **Options considered:** Mock the API functions below the query hooks or mock the query hooks themselves; considered whether tests should exercise query integration and verify page rendering for specific API responses. See `docs/README.md` → Vitest / RTL.
- **Decision & justification:** Mock `productsAPI` “чтобы проверять страницу при определенных ответах api.”
- **Concepts explained:** With an API-level mock, query hooks still execute and cache behavior remains in the tested path; each test should use a fresh QueryClient or clear its cache to avoid cross-test data reuse.
- **TODO:** Replace page tests’ loader fixtures with per-test API responses and add QueryClientProvider to the test render helper.
