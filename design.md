# Ferrari Cinematic Editorial Design System

This document outlines the design tokens, rules, typography, and spacing principles governing the portfolio layout. The visual signature is modeled after Ferrari's marketing surfaces — high-contrast luxury editorial spacing, photographic depth, sharp geometry, and a single accent color.

---

## 🎨 1. Colors & Theme Systems

The design utilizes a **near-black page floor** paired with **white catalog editorial bands** to segment content like an editorial spread. Saturated brand colors (other than Rosso Corsa) are strictly prohibited.

### Brand & Accents
*   **Rosso Corsa (`#da291c`)**: The iconic Ferrari racing red. Used scarcely for primary CTA fills, status indicators, and driver-card telemetry highlights.
*   **Rosso Corsa Active (`#b01e0a`)**: Active/press state for primary buttons.

### Surface Canvas
*   **Canvas Dark (`#181818`)**: Slighly warm, near-black base canvas. Never pure black.
*   **Canvas Elevated (`#303030`)**: Surface backgrounds for driver-cards, forms, and secondary panels.
*   **Canvas Light (`#ffffff`)**: Pure white catalog bands used to hold lists, grids, and timeline details.
*   **Surface Soft Light (`#f7f7f7`)**: Secondary alternating light band surfaces.

### Hairline Dividers
*   **Hairline Dark (`#303030`)**: 1px dividers on dark canvas.
*   **Hairline Light (`#d2d2d2`)**: 1px dividers on light editorial bands.

### Text Hierarchy
*   **Ink (`#ffffff`)**: Main display titles and heavy text emphasis on dark canvas.
*   **Body Dark (`#969696`)**: Default running text on dark canvas.
*   **Body Light (`#181818`)**: Default body and display text on white catalog bands.
*   **Muted (`#666666`)**: Captions, tags, and small metadata.

---

## ✍️ 2. Typography

The design features a single sans-serif family (**Inter** at weight 500 for display, 400 for body) to keep the text footprint lightweight. Display elements stay at weight 500 (never bold) to allow the full-bleed photography to do the visual heavy-lifting.

| Token | Size | Weight | Line Height | Letter Spacing | Context / Use Case |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `display-mega` | 80px | 500 | 1.05 | -1.6px | Homepage hero primary title |
| `display-xl` | 56px | 500 | 1.1 | -1.12px | Auxiliary hero sections |
| `display-lg` | 36px | 500 | 1.2 | -0.36px | Section headings, livery text |
| `display-md` | 26px | 500 | 1.5 | 0.195px | Subsection headers, about greeting |
| `title-md` | 18px | 700 | 1.2 | 0px | Card titles, project names |
| `body-md` | 14px | 400 | 1.5 | 0px | Default body copy |
| `body-sm` | 13px | 400 | 1.5 | 0px | Small footer links, metadata |
| `caption-uppercase` | 11px | 600 | 1.4 | 1.1px | Section labels, telemetry pills |
| `button` | 14px | 700 | 1.0 | 1.4px | Uppercase button label tracking |
| `nav-link` | 13px | 600 | 1.4 | 0.65px | Uppercase navigation link tracking |

---

## 📐 3. Layout & Shapes

### Spacing Token Ladder
All padding, margin, and gaps strictly adhere to the 8px named scale:
*   `xxxs`: 4px
*   `xxs`: 8px
*   `xs`: 16px (Grid gutters, small gaps)
*   `sm`: 24px (Card padding, mobile margins)
*   `md`: 32px (Desktop card padding, minor blocks)
*   `lg`: 48px (Footer padding, livery band padding)
*   `xl`: 64px (Major content divisions)
*   `xxl`: 96px (Standard section padding)
*   `super`: 128px (Hero padding depth)

### Sharp Corners (Precision Shapes)
*   All cards, buttons, frames, images, and text inputs utilize a **strict `border-radius: 0px` (sharp corners)**.
*   **Exception (Pills)**: Compact metadata labels or active status points may use a circular `border-radius: 9999px` to stand out.

### Alternating Contrasts
Major segments cycle between dark and light themes to create a magazine-like layout:
*   **Hero (Dark Cinema)** -> **About (Dark Cinema)** -> **Education (Light Catalog)** -> **Livery (Rosso Corsa Accent)** -> **Skills (Dark Cinema)** -> **Projects (Light Catalog)** -> **Internships (Dark Cinema)** -> **Contact (Dark Cinema)**

---

## 💎 4. Depth & Decoration
*   **Full-Bleed Photography**: Primary source of visual depth. Background assets use dark grids and atmospheric volumetric lighting rather than solid gradients.
*   **No Drop Shadows**: Saturated, multi-tiered drop shadows are avoided. Hairline dividers (1px) and solid contrast borders are used to separate modules. A single subtle shadow (`0 4px 8px rgba(0,0,0,0.1)`) is permitted on card hover.

---

## ❌ 5. Do's and Don'ts

### DO:
*   Keep display headings at weight 500 to maintain editorial elegance.
*   Make all primary CTAs flat Rosso Corsa (`#da291c`) with uppercase text and 1.4px tracking.
*   Align timeline details inside high-contrast white-canvas bands.
*   Ensure that all input boundaries and button tracks have perfectly sharp 0px corners.

### DON'T:
*   Never use rounded buttons, pill contours, or cards.
*   Do not inject tertiary colors (e.g., cyan, blue, green) into telemetry elements or node graphics.
*   Do not use bold weights on large display titles.
*   Do not place heavy drop shadows on cards to emulate elevation.
