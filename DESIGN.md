---
name: Diet Calculator
description: A bilingual day-of-eating planner weighed like spices on an attari's counter.
colors:
  walnut: "#2b211c"
  walnut-2: "#3a2e27"
  walnut-3: "#4c3e35"
  on-walnut: "#f3f1ec"
  on-walnut-muted: "#c4b8ad"
  ground: "#edefea"
  panel: "#ffffff"
  panel-2: "#f6f7f3"
  rule: "#dcddd5"
  rule-soft: "#eceee8"
  ink: "#231b17"
  ink-2: "#4a413b"
  muted: "#6b625b"
  faint: "#77706a"
  line-strong: "#a9a39c"
  energy: "#e39b1b"
  protein: "#c8323c"
  carbohydrate: "#7a5bc0"
  sugar: "#e2788f"
  fiber: "#6e9a3e"
  energy-ink: "#8f5300"
  protein-ink: "#a6252f"
  carbohydrate-ink: "#5d40a3"
  sugar-ink: "#a83a55"
  fiber-ink: "#46701f"
  action-hover: "#46372f"
  accent-hover: "#f0ad33"
  focus: "#b86e00"
  danger-bg: "#fbecec"
  status-under: "#f2c46d"
  status-on: "#b9d98f"
  status-over: "#f19aa0"
  banner-bg: "#f6ecd6"
  banner-rule: "#e8d3a6"
typography:
  hero:
    fontFamily: "SansPro, IranSans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  headline:
    fontFamily: "SansPro, IranSans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    letterSpacing: "-0.02em"
  title-lg:
    fontFamily: "SansPro, IranSans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 700
  title:
    fontFamily: "SansPro, IranSans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
  body:
    fontFamily: "SansPro, IranSans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "SansPro, IranSans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
  caption:
    fontFamily: "SansPro, IranSans, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
rounded:
  sm: "6px"
  md: "10px"
  lg: "14px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.walnut}"
    textColor: "{colors.on-walnut}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
  button-accent:
    backgroundColor: "{colors.energy}"
    textColor: "{colors.walnut}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-accent-hover:
    backgroundColor: "{colors.accent-hover}"
  button-quiet:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-quiet-hover:
    backgroundColor: "{colors.panel-2}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    padding: "0 10px"
    height: "40px"
  button-on-walnut:
    backgroundColor: "{colors.walnut-2}"
    textColor: "{colors.on-walnut}"
    rounded: "{rounded.sm}"
    padding: "0 16px"
    height: "40px"
  button-on-walnut-hover:
    backgroundColor: "{colors.walnut-3}"
  button-sm:
    typography: "{typography.label}"
    padding: "0 10px"
    height: "32px"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.sm}"
    size: "36px"
  icon-button-danger-hover:
    backgroundColor: "{colors.danger-bg}"
    textColor: "{colors.protein-ink}"
  input:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "40px"
  input-disabled:
    backgroundColor: "{colors.panel-2}"
    textColor: "{colors.faint}"
  segmented-checked:
    backgroundColor: "{colors.walnut}"
    textColor: "{colors.on-walnut}"
    rounded: "4px"
    height: "34px"
  lang-switch:
    backgroundColor: "{colors.walnut-2}"
    textColor: "{colors.on-walnut-muted}"
    rounded: "{rounded.sm}"
    height: "28px"
  lang-switch-on:
    backgroundColor: "{colors.on-walnut}"
    textColor: "{colors.walnut}"
  app-header:
    backgroundColor: "{colors.walnut}"
    textColor: "{colors.on-walnut}"
    height: "56px"
  work-panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  day-panel:
    backgroundColor: "{colors.walnut}"
    textColor: "{colors.on-walnut}"
    rounded: "{rounded.lg}"
    padding: "20px 20px 18px"
  mobile-day-bar:
    backgroundColor: "{colors.walnut}"
    textColor: "{colors.on-walnut}"
    rounded: "{rounded.lg}"
    padding: "12px 16px 10px"
  food-row:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    padding: "8px 12px 10px"
  food-picker-panel:
    backgroundColor: "{colors.panel}"
    rounded: "{rounded.md}"
    width: "340px"
  share-dialog:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    width: "460px"
  toast:
    backgroundColor: "{colors.walnut}"
    textColor: "{colors.on-walnut}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "10px 8px 10px 14px"
  plan-banner:
    backgroundColor: "{colors.banner-bg}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "14px 10px 14px 16px"
  spice-scale-track:
    backgroundColor: "{colors.walnut-3}"
    rounded: "3px"
  swatch:
    rounded: "2px"
    size: "8px"
---

# Design System: Diet Calculator

## Overview

**Creative North Star: "The Attari's Counter"**

The planner is a Tehran spice seller's counter. A walnut-dark shell holds the scales and the till; the work happens on a cool whitewashed ground in white panels ruled by hairlines; and each nutrient keeps its own spice colour, saffron for energy, barberry for protein, borage for carbohydrate, damask rose for sugar and pistachio for fiber. The day is weighed against its target the way a merchant weighs saffron: one fixed scale, a tick where the target sits, and the figure always in reach.

This world replaced the previous PrimeVue look (the Aura light-green theme with PrimeIcons, Tippy tooltips, animate.css and the Shareon buttons, under a `#36ff00` theme colour). All of that is gone. The app now ships one hand-written stylesheet (`assets/css/main.scss`), scoped component styles, inline SVG icons and a walnut `#2B211C` browser theme colour. It turns away from the usual look of a nutrition app: white cards, a green progress ring and grey tables.

Density is a virtue here. Rows are compact and run on a single line where the screen allows, figures are tabular and aligned to the inline end, and hierarchy comes from scale and weight alone, without decorative type. Persian (RTL) is the default and English (LTR) is its equal. Neither is the mirror of the other.

**Key Characteristics:**
- Walnut shell (header, day panel, phone day bar, toasts) over a whitewash ground with white, hairline-ruled work panels.
- Five flat spice colours, one per nutrient, in a fixed order: energy, protein, carbohydrate, sugar, fiber.
- The spice scale: one fixed scale, the target at 80% of the track, segmented by meal, hatched past the target.
- A single workhorse sans per script (Source Sans Pro, IRANSans with Farsi numerals), tabular figures everywhere.
- Flat at rest. Only floating layers (popover, sheet, dialog, toast, phone day bar) cast a shadow.

## Colors

The palette has two layers: a neutral walnut and whitewash structure, and five flat spice colours. Each spice has a bright fill for bars and swatches and a darker ink for text on white.

### Primary
- **Walnut** (#2b211c): the shell. App header, day panel, phone day bar and sheet, toasts, the primary button and the checked segment. It is also the browser theme colour.
- **Walnut 2 / Walnut 3** (#3a2e27 / #4c3e35): raised surfaces and borders on walnut, such as the language switch, the "As text" button, the header share button and the sheet grab handle. Walnut 3 is also the spice-scale track and the walnut action hover base (#46372f is the primary button hover).
- **On Walnut** (#f3f1ec) and **On Walnut Muted** (#c4b8ad): text on the shell, with the muted one for secondary figures ("of 2,282 kcal", meal count, units).

### Secondary (the spice series)
- **Saffron** (#e39b1b, ink #8f5300): energy. It is also the only accent. It fills the "Share plan" button (walnut text, hover #f0ad33), the skip link, toast action text and the text selection tint, and its ink marks prompts (the "enter body data" summary, the "Custom food" option, the loaded-plan icon).
- **Barberry** (#c8323c, ink #a6252f): protein. Its ink is also the danger colour (`--danger`) for delete hovers, field errors and invalid borders, over a #fbecec danger ground.
- **Borage** (#7a5bc0, ink #5d40a3): carbohydrate.
- **Damask Rose** (#e2788f, ink #a83a55): sugar.
- **Pistachio** (#6e9a3e, ink #46701f): fiber. Its ink also draws the selected check in the food picker.

### Tertiary (status on walnut)
- **Under** (#f2c46d), **On** (#b9d98f), **Over** (#f19aa0): lightened saffron, pistachio and barberry. They colour the day panel's calorie status line and the protein range note, and the success and error icons in toasts. They are written as literals in the components, not as custom properties.

### Neutral
- **Whitewash Ground** (#edefea): the page.
- **Panel** (#ffffff) and **Panel 2** (#f6f7f3): work panels, and their hover, disabled or segmented-track tint.
- **Rule** (#dcddd5) and **Rule Soft** (#eceee8): panel borders and meal-head dividers, and the dividers between food rows. Hover borders on inputs go to #c3c4bb, and the empty-picker dashed border is #bfc0b6.
- **Ink** (#231b17), **Ink 2** (#4a413b), **Muted** (#6b625b), **Faint** (#77706a), **Line Strong** (#a9a39c): text from primary to placeholder, and the quiet-button hover border.
- **Focus** (#b86e00): a burnt saffron. It is the outline colour, the input focus border, the caret and the 3px focus halo (`rgba(184,110,0,0.18)`).
- **Plan Banner** (#f6ecd6 on #e8d3a6): the parchment note that introduces a shared plan someone opened.

### Named Rules
**The Spice Ledger Rule.** Each nutrient owns exactly one colour, in the order energy, protein, carbohydrate, sugar, fiber, and that order is the column order everywhere. Fills (`--energy` and the rest) are used for bars and 8px swatches. On white, text uses the `-ink` variant.

**The One Accent Rule.** Saffron is the only spice that also does an action job, and that job is sharing: the share button, the skip link and the toast action. Barberry's ink doubles as danger. Pistachio doubles only as "good": the on-target status, the success toast icon and the selected check in the picker. Borage and rose carry nutrient data only.

## Typography

**Body Font (English):** Source Sans Pro (`SansPro`, weights 400/600/700/900), falling back to IRANSans and the system sans.
**Body Font (Persian):** IRANSans with Farsi numerals (`IranSans`, weights 300/400/500/700/900). Under `.rtl` the stack drops Source Sans so that Latin glyphs inside Persian text also come from IRANSans.

There is one face per script and no display face. Hierarchy comes from size and weight. Every figure is tabular (`.num`, `font-variant-numeric: tabular-nums`), and numbers are formatted per locale with `Intl.NumberFormat` (`fa-IR` gives Persian digits and separators, `en-US` gives Latin), with at most one decimal and an em dash for unknown values.

### Hierarchy
- **Hero** (700, 2.75rem/44px, line-height 1, -0.03em): the day's calorie figure in the day panel, used only once.
- **Headline** (700, 1.5rem/24px, -0.02em): the calorie figure in the phone day bar, and the export page heading (at -0.01em).
- **Title Large** (700, 1.25rem/20px): the share dialog title and the target figures in the targets panel.
- **Title** (700, 1.0625rem/17px): meal names, the brand name, and the calorie figure of a food row on phones.
- **Body** (400, 0.9375rem/15px, 1.5): base text, inputs, buttons (at 600) and panel headings (at 700).
- **Label** (600, 0.8125rem/13px): field labels, macro names, the status line, small buttons and toasts.
- **Caption** (400 to 600, 0.75rem/12px): column headers, units, hints, field errors (600, danger) and the data source note.

### Named Rules
**The Scale-Not-Style Rule.** Hierarchy is carried by size and weight steps from one ramp (12/13/15/17/20/24/44). Tracking tightens only on the big figures (-0.01em to -0.03em), and there are no italics, uppercase labels or second families.

**The Script's Own Face Rule.** Each language label in the language switch is set in its own script's face (فا in IRANSans, EN in Source Sans), whatever the current locale.

## Layout

- **Shell:** a sticky walnut header (56px plus the top safe area) with a content width of 1240px and 20px gutters (16px and 12px on phones).
- **Planner (≥900px):** a two-column grid, `minmax(0,1fr)` for the meals and a 360px aside, with a 24px gap and padding of 24px 20px 48px. The aside is sticky at `header + 16px` and scrolls internally. It holds the targets panel on top of the walnut day panel.
- **Planner (<900px):** a single column with the targets panel above the meals, 12px gaps, and bottom padding of 110px plus the safe area to clear the fixed phone day bar. The desktop day panel is hidden. It opens instead as a bottom sheet from the day bar.
- **Food row grid (≥640px):** one line per food, using `--food-cols: minmax(0,1fr) 72px minmax(0,124px) 60px 46px 46px 46px 46px 36px` (food, amount, unit, kcal, protein, carbs, sugar, fiber, remove) with an 8px column gap. Column headers and meal totals share the same grid.
- **Food row grid (<640px):** three lines per food: the picker and remove; then amount, unit and kcal; then four macros with swatch labels.
- **Export page:** a single 720px column.
- **Rhythm:** 4/8/12/16/20/24px steps. Rows are compact (8px vertical padding), and panels pad at 14 to 20px.
- **Breakpoints:** 900px (the aside stacks and the day bar appears) and 640px (rows fold to three lines and the food picker becomes a bottom sheet).

### Direction (RTL and LTR)
- `html[dir]` and a `body.rtl` or `body.ltr` class follow the locale (`fa` is RTL).
- Layout uses logical properties: `inset-inline`, `margin-inline-start`, `padding-inline-end`, and `text-align: start/end`. Where a padding shorthand is asymmetric (meal head, picker trigger, sheet head, dialog head, toast, plan banner, header on phones), a `.rtl` rule mirrors it.
- The select chevron moves from `right 10px` to `left 10px` in RTL. Only directional icons mirror (`.flip-rtl`, which today is just the back arrow). Share, chevron and trash icons do not.
- Spice scales and the food calorie bars fill from the inline start, so in Persian they grow right to left and the target tick sits 80% of the way toward the left.
- The share link field is forced `dir="ltr"`. Number inputs accept Persian, Arabic and Latin digits and both decimal separators.

## Elevation & Depth

The world is flat at rest. Panels separate from the ground by colour and a 1px hairline (`--rule`), and rows separate by `--rule-soft`. Shadows appear only on layers that float above the work.

### Shadow Vocabulary
- **Pop** (`0 12px 32px -8px rgba(43,33,28,0.28), 0 2px 6px rgba(43,33,28,0.12)`): the food picker popover, the share dialog and toasts.
- **Day bar lift** (`0 -8px 24px -12px rgba(43,33,28,0.5)`): the fixed phone day bar, cast upward.
- **Focus halo** (`0 0 0 3px rgba(184,110,0,0.18)`): inputs on focus and the open picker trigger.
- **Active option** (`inset 0 0 0 1px #dcddd5`): the keyboard-active row in the picker.
- **Scrims:** `rgba(35,27,23,0.45)` behind sheets and `rgba(35,27,23,0.5)` behind the dialog.

### Named Rules
**The Flat Counter Rule.** No panel, card, row or button casts a shadow. A shadow means the layer floats and will go away (popover, sheet, dialog, toast, day bar).

## Shapes

- **Radii:** small (6px) for controls (buttons, inputs, selects, icon buttons, the language switch and picker options); medium (10px) for the picker popover and toasts; large (14px) for every panel (meal card, targets, day panel, plan banner, export sheet, dialog) and for the top corners of bottom sheets and the day bar.
- **Inner radii:** 4px on segmented and language-switch buttons inside a 6px shell; 3px on the spice-scale track and the protein bracket; 2px on swatches and the food calorie bar.
- **Borders:** 1px hairlines. Dashed borders mean "empty, waiting for input": the unpicked food trigger (#bfc0b6), the "Add meal" slab (1.5px #b9baae, walnut on hover) and the meal totals divider on phones.
- **Icons:** inline SVG with a 24px viewBox and a 2px round stroke (2.4px on plus), drawn at 14 to 18px. The brand mark is three spice bars (saffron, barberry, pistachio) crossed by an on-walnut target tick.

## Components

### Buttons
Short and solid, 40px tall with 6px corners, weight 600, and an icon gap of 8px.
- **Primary** (walnut on on-walnut, hover #46372f): commit actions such as "Create link", "Copy" and "Copy text".
- **Accent** (saffron with walnut text, hover #f0ad33): "Share plan" only.
- **Quiet** (white with a `--rule` border, hover `--panel-2` with a `--line-strong` border): cancel and the messenger targets (Telegram, WhatsApp, X, More).
- **Ghost** (transparent, ink 2, hover `rgba(43,33,28,0.06)`): "Add food", back, retry, "clear body data".
- **On walnut** (walnut 2 with a walnut 3 border, hover walnut 3): the secondary action inside the day panel ("As text").
- **Small** (32px, 13px, 10px padding). **Icon button** (36px square, muted, hover `rgba(43,33,28,0.07)`; the `danger` variant hovers to barberry ink on #fbecec; disabled at 0.35 opacity).
- **States:** pressing nudges the button down 1px (120ms), disabled buttons sit at 0.5 opacity with a not-allowed cursor, and focus shows a 2px `--focus` outline offset by 2px. While saving, the button holds a 14px spinner and its text changes.

### Inputs
- **Text, number and select** (40px, white, 1px `--rule`, 6px corners, 12px padding): hover border #c3c4bb; focus brings a `--focus` border and the 3px halo; invalid (`aria-invalid="true"`) brings a danger border; disabled brings `--panel-2` and faint text. Placeholders use `--faint`.
- **NumberField** is a text input with `inputmode="decimal"` that parses any digit script and clamps to its min and max on blur. Inside targets it carries a unit suffix (`.with-unit`, 12px muted, at the inline end).
- **Textarea:** 84px minimum, vertical resize. **Select:** custom chevron, `padding-inline-end: 30px`.
- **Field anatomy:** a 13px/600 label, the control, then a 12px muted hint or a 12px/600 danger error, with a 4px gap.

### Segmented control and language switch
- **Sex segmented control:** a `--panel-2` track with a 3px inset. The checked option is solid walnut with on-walnut text. Focus is drawn on the option with `focus-within`.
- **Language switch:** a walnut 2 pill in the header. The active option is on-walnut with walnut text, and the inactive one is muted and lightens on hover.

### Panels
- **Meal card:** a white panel with a 1px rule and 14px corners. The head holds an inline-editable meal name (17px/700, transparent until hover or focus), the meal's kcal and its percent of the day, and a delete icon button that is disabled on the last meal. Then come the column headers with swatches, the food rows, and a footer with "Add food" and the meal totals aligned to the same grid. On phones the totals wrap behind a dashed divider.
- **Targets panel:** a white panel that folds into a one-line summary ("2,282 kcal · Protein 98–180 g") once targets exist and opens to the body-data form. If targets are incomplete, the summary is a saffron-ink prompt. When open, it shows the results (BMR plus workout, protein factor) under a `--rule-soft` divider.
- **Plan banner:** a parchment note (#f6ecd6 on #e8d3a6) with a user icon in saffron ink, the title, "by" the author and the notes, and a dismiss button.

### Food row and food picker
- **Food row:** compact rows divided by `--rule-soft`. Nutrient cells are right-aligned (inline end) at weight 600, with kcal at 700. An unknown value is a faint em dash. While a food loads, each cell shows a 10px shimmer bar. A failed load shows a danger message with a ghost Retry. A custom food swaps its amount and unit for a name field and five small number inputs (34px). An unpicked row shows a faint hint. A 3px saffron **calorie bar** runs along the bottom of each row, drawn on the same scale as the day (see Spice scale).
- **Food picker:** a trigger with two-line clamping, a dashed border when empty, and a halo while open. On desktop it opens a popover at least 340px wide with the pop shadow. It drops upward when there is less than 340px below, and it opens with a 160ms pop. On phones it opens a bottom sheet (78dvh, 220ms rise) with a scrim and a close button. Inside are a 44px (48px on phones) search field and a listbox: "Custom food" comes first in saffron ink, then each food in the current language with its name in the other language below as a 12px muted line, and a pistachio-ink check on the selected food. Arrow keys, Enter, Escape and Tab work, and `aria-activedescendant` follows the keyboard.

### Day panel and phone day bar
- **Day panel:** walnut, 14px corners, padding 20px 20px 18px. From the top: the "Today" heading and meal count; the hero kcal figure with "of {target}"; a status line (on target within ±3%, otherwise kcal left or kcal over, coloured under, on or over); the large energy spice scale; four macro rows, each with a swatch, name and value above a medium spice scale (protein adds a range note); the by-meal legend (a saffron swatch at the meal's shade, name, kcal and share %) under a walnut 3 rule; and a 2-up action grid (Accent "Share plan", On-walnut "As text").
- **Phone day bar (<900px):** fixed to the bottom, walnut with 14px top corners and the upward lift shadow. It shows the 24px kcal figure "/ target kcal", the protein grams with a barberry swatch, a chevron, and a small energy spice scale. Tapping it opens the full day panel as a walnut bottom sheet (88dvh, 260ms slide) with a grab handle and a scrim. Opening the share dialog closes the sheet.

### Spice scale (signature component)
One horizontal bar per nutrient, filled with that nutrient's flat colour and split into one segment per meal. Its rules:
- **One fixed scale.** When there is a reference value, the track's maximum is `max(reference / 0.8, total)`, so the target always sits at 80% of the track until the total passes it, and only then does the scale stretch. The food row calorie bars use the same rule (`scaleMax` in `pages/index.vue`), so a food's bar length is directly comparable with the day's.
- **Reference.** Energy draws a 2px **tick** at its target. Protein draws a **bracket** (a 2px outlined box with 3px corners) from the low end of its range to the high end, and the high end is the reference at 80%. Carbohydrate, sugar and fiber have no target and scale to their own total.
- **Meal shades.** Meals with a value above zero take opacities 1, 0.74, 0.56, 0.42, 0.32 and 0.25 in order (repeating after six), separated by 2px gaps, with a 2px minimum width. Meals with no value are skipped and take no shade. The day panel's by-meal legend uses the same shade sequence, and a meal with no energy shows at 0.15.
- **Past the target.** The stretch of the fill beyond the reference is hatched with 45° stripes (2px stripe, 3px gap; walnut at 55% on the dark tone).
- **Sizes:** sm 4px (phone day bar), md 8px (macros), lg 14px (energy in the day panel). Every track sits on walnut 3, and the tick and bracket are drawn in on-walnut.
- **Motion:** segment widths animate over 260ms with the house ease-out.
- **Access:** each scale is `role="img"` with a spoken label (for example "Energy: 1,550 of 2,282 kcal"), and each segment's `title` names its meal and value.

### Share dialog and toasts
- **Share dialog:** a native `<dialog>`, 460px wide, white with 14px corners and the pop shadow, opening over 200ms with a slight rise and scale. Step one is a form (title and author, each at least 3 characters with inline errors shown after the first submit, plus optional notes) with a Quiet Cancel and a Primary "Create link". Step two shows a read-only LTR link field with a Primary Copy that briefly turns into a check, and Quiet buttons for Telegram, WhatsApp, X and native share. Clicking the scrim or pressing Escape closes it.
- **Toasts:** walnut, 10px corners, 13px/600 text, with the pop shadow. They are centred under the header, at most 440px wide, and enter with a fade and an 8px drop (200ms). A success icon is "on" pistachio and an error icon is "over" barberry. An optional saffron action (Undo on a removed meal, 6s) sits beside a 28px close button.

## Do's and Don'ts

### Do:
- **Do** colour a nutrient only with its own spice: `--energy`, `--protein`, `--carbohydrate`, `--sugar` or `--fiber` for fills and swatches, and the matching `-ink` for text on white.
- **Do** keep the nutrient order energy, protein, carbohydrate, sugar, fiber in every column, legend, total and export line.
- **Do** draw every target-bearing bar on the one fixed scale, with the reference at 80% of the track (`max(reference / 0.8, total)`), and hatch whatever passes it.
- **Do** use the meal shade sequence (1, 0.74, 0.56, 0.42, 0.32, 0.25) wherever meals split a bar or appear in its legend, and keep the legend in step with the scale.
- **Do** set every figure in tabular numerals, aligned to the inline end, formatted with `useFormat().fmt` so Persian shows Persian digits.
- **Do** use logical properties, and add a `.rtl` mirror whenever a padding shorthand is asymmetric. Mirror only directional icons.
- **Do** keep the walnut shell (`#2b211c`) for the header, the day panel, the phone day bar and its sheet, and toasts. Do the work on white panels over the `#edefea` ground.
- **Do** keep panels flat with 1px hairlines and 14px corners, and keep shadows for layers that float.

### Don't:
- **Don't** use borage or rose for anything except their nutrient, and don't give any spice an action or decorative job beyond the ones already in place: saffron for sharing, barberry ink for danger, pistachio for "good".
- **Don't** use gradients on surfaces or data fills. The spice fills are flat. The only gradients are the over-target hatch and the loading shimmer.
- **Don't** give each nutrient its own scale maximum when it has a target, and don't replace the tick or bracket with a ring, gauge or percentage badge.
- **Don't** bring back the PrimeVue Aura theme, PrimeIcons, Tippy tooltips, animate.css or the green `#36ff00` theme colour.
- **Don't** add a display face, italics or uppercase eyebrow labels. Hierarchy uses the 12/13/15/17/20/24/44 ramp and weight.
- **Don't** put shadows on cards, rows or buttons.
- **Don't** treat English as the primary layout and Persian as a flip. Check both directions, both digit scripts and both faces.
