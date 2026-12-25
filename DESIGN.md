---
name: Axiora website
description: The app's own look, opened up for people who have not used it yet.
colors:
  ultramarine: "#1918FA"
  ultramarine-deep: "#0F0ECB"
  surface: "#FFFFFF"
  panel: "#F4F5FF"
  tint: "#E6E7FF"
  ink: "#0B0A3D"
  muted: "#4E4F80"
  line: "#D9DBF3"
  field: "#7F81BE"
  negative: "#FF6A3D"
  error: "#B3142B"
  success: "#0B6B5F"
typography:
  display:
    fontFamily: "Readex Pro Variable"
    fontSize: "clamp(38px, 5.4vw, 72px)"
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Readex Pro Variable"
    fontSize: "clamp(29px, 3.5vw, 46px)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.022em"
  title:
    fontFamily: "Readex Pro Variable"
    fontSize: "21px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Readex Pro Variable"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.65
  control:
    fontFamily: "Readex Pro Variable"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.25
  label:
    fontFamily: "Readex Pro Variable"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
rounded:
  square: "4px"
  control: "4px 20px 4px 4px"
  card: "4px 36px 4px 4px"
  dialog: "6px 56px 6px 6px"
  sheet: "6px 72px 6px 6px"
spacing:
  gutter: "clamp(20px, 5vw, 72px)"
  section: "clamp(72px, 9vw, 136px)"
components:
  button-filled:
    backgroundColor: "{colors.ultramarine}"
    textColor: "{colors.surface}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "11px 22px"
  button-filled-hover:
    backgroundColor: "{colors.ultramarine-deep}"
  button-outline:
    textColor: "{colors.ultramarine}"
    rounded: "{rounded.control}"
    padding: "11px 22px"
  button-white:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ultramarine}"
    rounded: "{rounded.control}"
    padding: "11px 22px"
  input:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.square}"
    padding: "11px 13px"
---

# Design System: Axiora website

## Overview
**Creative North Star: "The Open Report"**

The site looks like the desktop app because visitors start using the report before they read about it. The homepage opens on a working piece of a dashboard, and one sample file runs through the whole page.

Color is bold in a few large areas and quiet elsewhere. Text is plain and short, for shop owners and managers with no data background.

**Key Characteristics:**
- One typeface, one blue, white space
- Square blocks with one round corner, top right, taken from the logo
- A fluted blue field where the page opens and where it closes
- Real figures from a named sample file

## Colors
One ultramarine on white, with blue-black ink and pale blue areas.

### Primary
- **Ultramarine** (#1918FA): main buttons, links, chart bars, the fluted field.
- **Ultramarine Deep** (#0F0ECB): main button on hover.

### Neutral
- **Surface** (#FFFFFF): the page. **Panel** (#F4F5FF): alternate sections, the footer. **Tint** (#E6E7FF): hover, selection and the export section.
- **Ink** (#0B0A3D): text. **Muted** (#4E4F80): supporting text. **Line** (#D9DBF3): dividers. **Field** (#7F81BE): borders of controls.
- **Negative** (#FF6A3D): chart values below zero only. **Error** (#B3142B) and **Success** (#0B6B5F): form messages.

### Dark theme
Set by the `dark` class on the page, chosen with the header button. Blue areas become #3B4CB8, links #A8B4F4, the page #13141C, text #E4E6F0. All values are in `src/styles/global.css`.

### Named Rules
**The Two Fields Rule.** The fluted blue is for the opening, the closing and one key block, such as the figures or a plan. Everything else stays white or pale.

## Typography
**Display and Body Font:** Readex Pro Variable, with system-ui as the fallback. It is served from the site.

### Hierarchy
- **Display** (600, clamp(38px, 5.4vw, 72px), 1.06): one per page.
- **Headline** (600, clamp(29px, 3.5vw, 46px), 1.12): section headings.
- **Title** (600, 21px, 1.3): headings inside a section.
- **Body** (400, 17px, 1.65): text, at most 70 characters wide.
- **Control** (500, 16px, 1.25): buttons.
- **Label** (400, 14px, 1.55): captions and notes.

## Layout
Content is at most 1240px wide with fluid side margins. Sections are separated by 72 to 136px of space or by a change of background. Uneven two-column grids (2:3 or 4:8) fold to one column between 760 and 1020px. On phones, app pictures are cropped to the part worth reading.

## Elevation & Depth
Flat. Depth comes from pale areas, and one shadow is used for things that lie on top.

### Shadow Vocabulary
- **Sheet** (`0 24px 60px -20px rgb(11 10 61 / 0.35)`): the demo, app pictures, dialogs.

## Shapes
Corners are 4 to 6px, except the top right, which is a quarter circle that grows with the block: 20px on buttons, 36px on cards, 72px and more on sheets. Pictures bleeding off the right edge have no round corner.

## Components
### Buttons
Compact and square, with one round corner. Filled for the main action, outline for the second, white or clear on blue. Focus is a 2px outline, 3px away. Disabled is pale with muted text.

### Navigation
A sticky white bar, 72px high. The current page is blue. Download is the filled button and leads to the coming-soon page until the app is public. Links move into a menu below 1020px, and so does Download on phones; Escape closes it.

### Inputs
Label above, 1.5px border, at least 48px high. The border turns blue on focus. Errors appear as a sentence above the button.

### Chart cards
Title, one-line finding, plot, and a button that swaps the plot for its numbers. The numbers are always available to screen readers.

### The working report (signature)
Questions with checkboxes on the left, the chart each one makes on the right. An unticked question leaves a pale slot that can be clicked to fill it.

### Loading mark (signature)
The logo fills in piece by piece.

## Do's and Don'ts
### Do:
- **Do** use figures that can be recomputed from the sample file, and name the file.
- **Do** give every section a heading that names the thing ("Export to PDF and PowerPoint") and one plain line under it. A visitor who reads only headings must understand the product.
- **Do** label sample content as an example.
- **Do** say what is sent to the AI wherever privacy comes up.
- **Do** list new icons in `astro.config.mjs`, or the build leaves them out.

### Don't:
- **Don't** round more than one corner of a block.
- **Don't** use #FF6A3D for anything but values below zero.
- **Don't** add a form or button for something that does not exist yet. Download is the one exception.
- **Don't** put a number at the far end of a wide row from its name.
