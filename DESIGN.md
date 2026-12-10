---
name: Fabricio Reche
description: An engraved star atlas printed in gold on black; the practice charted as a commit graph.
colors:
  sky: "#0a0a0b"
  sky-2: "#121211"
  star: "#ece7d9"
  dim: "#a49d8b"
  hint: "#8e8878"
  graticule: "#27241e"
  rule: "#3a352b"
  gold: "#c9a85a"
  gold-hi: "#e6c77c"
  gold-lo: "#75653f"
  alert: "#e08a6e"
typography:
  display:
    fontFamily: "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(44px, 5vw, 76px)"
    fontWeight: 300
    lineHeight: 1
    letterSpacing: "-0.025em"
    fontVariation: "'wdth' 100"
  headline:
    fontFamily: "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(30px, 3.4vw, 46px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.005em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(24px, 2.2vw, 30px)"
    fontWeight: 300
    lineHeight: 1.25
  body:
    fontFamily: "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
  lead:
    fontFamily: "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "11.5px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.16em"
    fontVariation: "'wdth' 125"
  action:
    fontFamily: "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    letterSpacing: "0.1em"
    fontVariation: "'wdth' 118"
  nav:
    fontFamily: "'Archivo Variable', 'Archivo', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 500
    letterSpacing: "0.14em"
    fontVariation: "'wdth' 118"
rounded:
  none: "0px"
  star: "9999px"
spacing:
  gutter-sm: "20px"
  gutter-md: "40px"
  gutter-xl: "64px"
  plate: "24px"
  section-sm: "112px"
  section-md: "160px"
components:
  button-primary:
    backgroundColor: "{colors.gold-hi}"
    textColor: "{colors.sky}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.star}"
    textColor: "{colors.sky}"
  button-outline:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.gold}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "48px"
  button-outline-hover:
    textColor: "{colors.gold-hi}"
  button-quiet:
    backgroundColor: "{colors.sky}"
    textColor: "{colors.star}"
    typography: "{typography.action}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "48px"
  button-quiet-hover:
    textColor: "{colors.gold-hi}"
  field:
    backgroundColor: "{colors.sky-2}"
    textColor: "{colors.star}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "48px"
  plate:
    backgroundColor: "{colors.sky}"
    rounded: "{rounded.none}"
    padding: "{spacing.plate}"
  nav-link:
    textColor: "{colors.dim}"
    typography: "{typography.nav}"
    height: "44px"
  nav-link-hover:
    textColor: "{colors.gold-hi}"
  link-action:
    textColor: "{colors.gold}"
    typography: "{typography.action}"
    height: "44px"
---

# Design System: Fabricio Reche

## Overview

**Creative North Star: "The Engraved Star Atlas"**

The site is one continuous chart sheet, engraved in gold on a black sky. Commits are stars, branches are constellation lines, time runs along an ecliptic from 2008 to now. Every surface is drawn with a handful of locked inks and one stroke weight: hairline frames, coordinate ticks, star dots sized by magnitude. Nothing is lit, blurred or lifted; depth comes from line weight and from which star is brightest.

Density is low and deliberate. One constellation per viewport carries the drawing; everything else is lettering set on the sky with generous air between sections. Hierarchy is carried by type size and width inside a single face, never by pills, tiles, icons or colour fills. Gold is the ink of the chart itself (lines, stars, labels, actions); bright gold marks the single thing that matters now.

The world refuses the consultant split hero (headline, portrait, three service cards) and the developer dark mode with neon and monospace.

**Key Characteristics:**
- Eleven locked inks on a near-black sky; no opacity tints, glows, shading gradients or drop shadows.
- One face, Archivo variable, whose width axis carries role: wide tracked caps for coordinates, normal width light for display.
- Square-cornered plates with gold corner ticks; only stars are round.
- Hairline rules (1px) everywhere, at three strengths: graticule, rule, gold-lo.
- Motion is drawing: lines trace once on load, stars fix in place; reduced motion shows the finished chart.

## Colors

A warm black sky, parchment-white type and a three-step gold, with a single coral reserved for errors.

### Primary
- **Chart Gold** (gold): the ink of the chart. Constellation main line, ordinary stars, section labels on lists, outline buttons, action links, numerals in plates, the corner ticks of every plate.
- **Bright Gold** (gold-hi): the brightest star. The "now" star and the active star on the career chart, the primary button fill, the last station of a sequence, focus outlines, caret, the selected radio and checkbox, current-page indicators, and every hover destination.

### Secondary
- **Faint Gold** (gold-lo): engraving underlay. Inactive branch lines, constellation lines in concept diagrams, field stars, link underlines at rest, checkbox and field hover borders, the process timeline rule. A line colour, not a text colour (3.5:1 on sky).

### Tertiary
- **Coral Alert** (alert): form errors only, as a 1px frame and text. It appears nowhere else.

### Neutral
- **Night Sky** (sky): page ground and plate ground; also the halo stroke behind diagram labels.
- **Raised Plate** (sky-2): one step above the sky, fill for fields and checkboxes.
- **Star White** (star): headings and primary prose.
- **Dim Parchment** (dim): secondary prose, leads, chart labels at rest, nav links.
- **Hint** (hint): placeholders, year ticks, tertiary metadata, the inactive language.
- **Graticule** (graticule): the faintest hairline: header and footer rules, list dividers, the curved declination arcs, the concept plate grid.
- **Rule** (rule): stronger hairline: plate frames, field and quiet-button borders, section list borders, tick marks.

### Named Rules
**The Locked Inks Rule.** Every tone on screen is one of the eleven inks. No opacity tints, glows, shading gradients or mixed colours; a fainter version of an ink is a different ink (gold-lo), not gold at 40%.

**The One Bright Star Rule.** Bright gold marks what is current, active or the next action. One "now" star per chart, one primary button per view; if two things are bright, neither is.

**The Coral Is Only Trouble Rule.** Alert coral is used for form errors and nothing else.

## Typography

**Display Font:** Archivo Variable (with Archivo, Helvetica Neue, Arial)
**Body Font:** Archivo Variable
**Label Font:** Archivo Variable at width 125

**Character:** One grotesque stretched across its width axis does the work of a whole family: expanded, tracked capitals read as engraved coordinates; normal-width light sets the display like a chart title; regular carries prose. The share image uses static Archivo 300 and 400 to match.

### Hierarchy
- **Display** (300, clamp 44–76px on home, up to 96px on the Concepts index; line-height 0.95–1.02; -0.025em; width 100): page headlines and the closing statement. Light weight only.
- **Headline** (400, clamp 30–46px, 1.08, width 112): section titles in the left margin ("plate titles").
- **Title** (300, 22–34px, tight): concept titles in lists, the process stations, the profile notes, service names at display size (clamp 32–50px, light).
- **Body** (400, 17px, 1.6): prose, capped near 62–78ch.
- **Lead** (400, 18px, 1.65, dim): the paragraph under a headline or section title, capped at 62ch.
- **Label** (500, 11.5px, 0.16em, uppercase, width 125): chart coordinates, list headings, metadata keys, footer line, star labels on the chart (11px in SVG). Years and numerals inside labels use tabular figures.
- **Action** (500, 15px, 0.1em, uppercase, width 118): button text; 14px for action links, 13px for nav links (0.14em) and the header button.

### Named Rules
**The One Face, Many Widths Rule.** Archivo is the only face. Role changes by width and weight: 125 for coordinates, 118 for actions, 112 for plate titles and format names, 100 for prose and display. Never introduce a second family or a monospace.

**The Rank By Size Rule.** Importance is shown by size in the same face. No pills, badges, chips or icon tiles to rank items.

**The Tabular Coordinates Rule.** Years, revision codes, sheet numbers and plate numbers set in tabular numerals.

## Layout

One chart sheet, max 1440px wide, centred, with side gutters of 20px, 40px from md and 64px from xl. Sections are separated by air, not boxes: 112px above each section, 160px from md.

Most sections share one margin system: the title sits in a left margin column and the matter on the right (4:8 at lg and above), stacking below. Lists are ruled rather than carded: hairline top and bottom, hairline between rows, generous row padding (14–40px depending on weight).

The first viewport keeps one constellation band in view: headline top left, the contact plate top right (380–420px), and the full-bleed career chart below on curved declination arcs that run edge to edge of the window. Below md the chart turns vertical, time running down, with labels on leader lines; on tablets the chart moves above the contact plate so the first view keeps it.

Concept diagrams follow the same switch: a horizontal flow above sm, stacked top-to-bottom below. Interactive targets are at least 44px (48px for buttons and fields).

## Elevation & Depth

Flat. The sky is one plane and nothing lifts off it. Depth is conveyed by line strength (graticule, then rule, then gold-lo, then gold) and by star magnitude: radius and the bright-gold ring around the current star. The raised plate (sky-2) is a tonal step for fields only. Sticky header and plates use an opaque sky fill so the chart never shows through.

### Named Rules
**The Flat Sky Rule.** No drop shadows, glows or blur. The only shadow in the build is an inset ring of sky-2 inside a checked checkbox, which draws a gap between frame and fill; it is drawing, not elevation.

## Shapes

Square corners on everything rectangular: buttons, fields, plates, radio chips, checkboxes, error frames, the menu button. The only round forms are stars: status dots, list bullets, process stations, chart stars, the radio indicator, the confirmation star. A plate is a 1px rule frame with two short gold corner ticks (top left and bottom right, 8px). Lines are 1px or 1.25px (chart main line, branches, arrows); an active branch goes to 2px. Dashed lines (1 4 or default dashes) mark things not yet fixed: queued Concepts, chart leaders, the verifying placeholder.

### Named Rules
**The Square Plate, Round Star Rule.** Frames are square; stars are round. Nothing else gets a radius.

## Components

### Buttons
Rectangular, tracked uppercase lettering, 48px tall (56px for the closing and form-submit actions), arrow drawn at the end.
- **Shape:** square corners (0px), 1px border, 20px horizontal padding.
- **Primary:** bright gold fill with sky text; hover turns the fill to star white. One per view.
- **Outline:** transparent with a gold frame and gold text; hover shifts both to bright gold. Used for the header "Book a call" (44px, 13px) and secondary forward actions.
- **Quiet:** transparent with a rule frame and star text; hover frames in gold and lettering in bright gold. Used for "back" and alternative actions.
- **Disabled:** faint gold frame, transparent, dim text, progress cursor.
- **Focus:** 1px bright-gold outline offset 4px (global).

### Action Links
Tracked uppercase gold lettering with a drawn arrow, no underline, 44px tall; hover to bright gold. Prose links are star white with a faint-gold underline offset 5px, turning bright gold on hover.

### Cards / Containers (Plates)
- **Corner Style:** square, with gold corner ticks.
- **Background:** sky.
- **Shadow Strategy:** none (see Elevation).
- **Border:** 1px rule.
- **Internal Padding:** 24px on the contact plate; 56–80px on the closing plate. The concept diagram plate carries a 120px graticule grid behind the drawing and a ruled caption below.

### Inputs / Fields
- **Style:** raised-plate fill, 1px rule frame, square, 48px tall, 16px padding, 17px star text; hint-coloured placeholders; bright-gold caret.
- **Hover / Focus:** frame to faint gold on hover, bright gold on focus.
- **Choice chips (radio):** square 44px chips with a rule frame and a small hollow star; checked frames in gold, text to star, star fills bright gold.
- **Checkbox:** 20px square, faint-gold frame on raised plate; checked fills bright gold with a sky-2 inset gap.
- **Error:** coral 1px frame with coral text, below the fields.

### Navigation
Sticky 68px top bar on the sky with a graticule rule below: mark and name left, tracked uppercase section links (dim, bright gold on hover), the PT / EN switch (hint, current in bright gold with a gold underline), and the outline "Book a call". Below lg it collapses to a square 44px menu button whose two drawn lines cross; the menu opens by height with ruled 54px rows. Inner pages replace section links with a "back" link.

### The Career Chart (signature)
A real commit graph drawn as a constellation: main line 2008 to 2026 in gold, one branch per ranged role leaving and rejoining main on alternating sides in faint gold, one star per entry sized by how long it ran, year coordinates below in hint. Field stars in faint gold fill the sky deterministically. The latest star is bright gold with a ring and a "now" label. Hovering, focusing or tapping a star brightens it and its branch (2px) and writes the entry in a ruled readout under the chart. Lines trace once on load along the timeline (1.8s, expo-out), stars fix in after their year; reduced motion shows the finished chart.

### Constellation Diagrams
Concept diagrams use the same grammar: nodes are gold stars (emphasised node bright gold with a ring), flows are faint-gold lines, flow labels in tracked gold caps, node labels in star white with a sky halo stroke so lines pass behind the lettering. A compact version without labels serves as the list thumbnail.

### The Mark
Three stars of a small constellation joined by a faint-gold line, the brightest last. Used in the header and footer.

## Do's and Don'ts

### Do:
- **Do** take every colour from the eleven inks; make a quieter line by stepping down an ink (gold to gold-lo to rule to graticule), never by opacity.
- **Do** reserve bright gold for the current star, the primary action, focus, and hover destinations.
- **Do** draw with 1px and 1.25px lines; frame plates with a 1px rule and the two gold corner ticks.
- **Do** set coordinates, years and list headings in wide tracked capitals (width 125, 0.16em) with tabular numerals.
- **Do** rank by size within Archivo: light display for headlines, light titles for list items.
- **Do** keep one constellation per viewport and let the rest of the sheet be lettering and air.
- **Do** give diagram labels a sky halo stroke so lines pass behind them.
- **Do** animate by drawing (trace, fix in) with the chart ease, once, and honour reduced motion.

### Don't:
- **Don't** use drop shadows, glows, blur or shading gradients; the graticule's hard-stop 1px lines are drawing and remain allowed.
- **Don't** round rectangles; only stars are circles.
- **Don't** add a second typeface, a monospace, or system display faces.
- **Don't** use pills, badges, icon tiles or glyph icons; arrows are the one drawn icon, at the shared stroke weight.
- **Don't** set small text in faint gold or rule; they are line inks.
- **Don't** use alert coral for anything but form errors.
- **Don't** build the consultant split hero (headline, portrait, three service cards) or the dark-mode-with-neon-and-mono developer look.
