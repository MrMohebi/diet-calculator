# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two groups, both confirmed:

- **Self-planners:** people (often gym-goers) building their own day of eating, mostly on a phone, Persian-speaking first. They enter body data once, then add foods meal by meal and watch how close the day gets to their calorie and protein targets.
- **Coaches and friends:** people who build a plan for someone else and send it as a link. The recipient opens the link and sees the loaded plan with its title, author and notes.

## Product Purpose

Diet Calculator turns a person's body data into daily targets (calories and a protein range) and lets them compose a day of meals from real food data, showing the nutrients of every food, every meal and the whole day against those targets. Success: someone can build a day that hits their targets in a few minutes, and pass it on as a link or plain text.

## Positioning

Free, no account, bilingual Persian/English, with food names translated to Persian over USDA FoodData Central nutrient data. A plan is a shareable link, not a profile in an app.

## Operating Context

- Used on phones (the old UI had a dedicated mobile layout) and on desktop.
- Plans are shared through messengers (Telegram, WhatsApp) and X.
- The plain-text export page is copied into chats and notes.

## Capabilities and Constraints

- Nuxt 3, client-rendered (`ssr: false`), Pinia stores, `@nuxtjs/i18n` with `fa` (default, RTL) and `en`.
- BMR: Harris–Benedict revised (server `/api/tdee`); daily calories = BMR + user's average workout calories. Protein target: 1.2–2.2 g per kg body weight. These formulas must stay.
- Foods: a curated list (fdc_id, name_en, name_fa) fetched from GitHub; nutrients per food fetched from FoodData Central through `/api/food/[id]` with an on-disk cache. Nutrients tracked: energy, protein, carbohydrate, sugar, fiber. Portions come from FDC (grams plus food-specific units).
- Custom foods: a free-text name with manually entered nutrients per 100 g.
- State is saved in localStorage; shared plans live in Supabase (`plans` table), opened with `?planId=`.
- `/export-text` renders the plan as selectable plain text.
- The owner allows new features and changed flows ("nothing is sacred") as long as formulas, data and both languages stay.

## Brand Commitments

- Name: Diet Calculator.
- Persian is the default language; IRANSans (Farsi numerals) is the Persian face.

## Evidence on Hand

- No testimonials, user counts or press. Do not invent any.
- Screenshots of the previous UI in `public/screenshot/`.

## Product Principles

- The day's totals against the targets are the answer; everything else is input.
- Bilingual is native, not a toggle bolted on: RTL and LTR are equal citizens.
- Fast to compose: picking a food and an amount should be the shortest path in the app.
- A plan is a thing you hand to someone: share and export are first-class.

## Accessibility & Inclusion

- Must work fully in RTL and LTR, with Farsi numerals in Persian.
- No specific standard confirmed; aim for WCAG AA contrast and keyboard access.
