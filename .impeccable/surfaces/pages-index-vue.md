---
version: 1
slug: "pages-index-vue"
primary_target: "pages/index.vue"
related_targets: ["pages/export-text.vue"]
---

# Planner (pages/index.vue)

- Scope: the planner screen (targets, meals, day totals, share), plus its siblings: the share dialog and /export-text.
- Mode: Operate.
- Audience and job: see PRODUCT.md. Build a day that hits calorie and protein targets, then share it.
- Constraints: fa (RTL, default) and en; formulas and FDC data unchanged; must work on phones first.

## Direction contract

- THESIS: The day as a Tehran attari's counter: every nutrient has its own spice colour and the day is weighed against its target. It refuses the category default of white cards, a green progress ring and grey tables.
- OWN-WORLD: A walnut-dark shell (#2B211C) for the header, the day panel and the phone day bar; a cool whitewash ground (#EDEFEA) with white work panels ruled by hairlines. Flat spice fields do data jobs only: saffron energy, barberry protein, borage carbs, rose sugar, pistachio fiber. Workhorse sans (IRANSans for Persian, Source Sans for English), tabular figures, compact single-line rows.
- STORY: The visitor enters body data once and sees targets right away. They add foods per meal and every row shows its calories and macros at once, and the day panel fills up towards the target. Then they share a link or copy the text.
- FIRST VIEWPORT: Phone: walnut header (name, language, share), a "Your targets" summary row, then the first meal's food rows, with a walnut day bar pinned at the bottom (kcal of target, saffron scale with a target tick). Desktop: header, meals in the main column, and a sticky aside (targets card plus the walnut day panel holding the big kcal figure and the five spice scales).
- FORM: Grounded candidate 3 of 7 (spice shop), seed:dbb17b3e39af8f88. Signature move: the spice scale, where each nutrient is a flat bar of its colour, split by meal, on one fixed scale with the target as a tick and protein's range as a bracket.
- FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Raises kept from declined challengers: one fixed scale everywhere (star atlas); flat colour fields, no gradients (garden map); hairline-ruled dense rows (dense modules); right-aligned running figures against capacity (mixtape card); hierarchy by scale alone (type specimen); the day's total always in reach on phones (snap feed).
