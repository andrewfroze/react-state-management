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
