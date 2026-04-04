# Design System Document: The Editorial Minimalist

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Atelier"**

This design system moves beyond the "generic e-commerce grid" to embrace an editorial, high-fashion sensibility. It is designed to feel like a curated gallery rather than a warehouse. We achieve this through **Intentional Asymmetry** and **Tonal Depth**. By rejecting rigid borders and standard containment, we allow the products to breathe. The goal is to create a "liquid" layout where elements feel layered in a physical space, using white space as a structural component rather than a void.

---

## 2. Colors & Surface Architecture

The palette is anchored by deep charcoals and soft, luminous whites, punctuated by a high-voltage `primary` (#003ec7) that acts as a precision tool for conversion.

### The "No-Line" Rule
**Explicit Instruction:** 1px solid borders are strictly prohibited for sectioning or containment. 
Boundaries must be defined solely through background color shifts or subtle tonal transitions. For example, a product details section using `surface-container-low` should sit directly against a `surface` background. The change in hex value provides all the definition needed for a premium, "borderless" look.

### Surface Hierarchy & Nesting
Treat the UI as a series of stacked, fine-paper layers. Use the surface tiers to guide the eye:
*   **Base Layer:** `surface` (#f9f9fc) for the main canvas.
*   **Secondary Content:** `surface-container-low` (#f3f3f6) for sidebar or background sections.
*   **Interactive Cards:** `surface-container-lowest` (#ffffff) to make product cards "pop" against the darker background.
*   **Elevated Overlays:** `surface-container-high` (#e8e8ea) for utility bars or secondary navigation.

### The "Glass & Gradient" Rule
To escape the "flat" look, utilize **Glassmorphism** for floating elements (like persistent navigation bars or mobile menus). Use semi-transparent versions of `surface` with a 20px-30px backdrop-blur. 
*   **Signature Textures:** Apply a subtle linear gradient to main CTAs transitioning from `primary` (#003ec7) to `primary-container` (#0052ff). This provides a "glow" that flat hex codes cannot replicate.

---

## 3. Typography: The Editorial Voice

We pair the geometric precision of **Manrope** for displays with the utilitarian clarity of **Inter** for commerce-heavy data.

*   **Display & Headlines (Manrope):** These should be bold and oversized. Use `display-lg` (3.5rem) for hero sections to create an immediate "editorial" impact. The tight tracking and heavy weight convey authority and luxury.
*   **Body & Labels (Inter):** High readability is paramount. `body-lg` (1rem) is the standard for product descriptions. 
*   **The Hierarchy Strategy:** Use extreme scale contrast. A `display-sm` heading paired with a `label-md` sub-header creates a sophisticated, asymmetrical tension that feels modern and bespoke.

---

## 4. Elevation & Depth: Tonal Layering

We do not use shadows to create "pop"; we use them to create "atmosphere."

*   **The Layering Principle:** Avoid shadows on standard cards. Instead, place a `surface-container-lowest` (#ffffff) card on top of a `surface-container-low` (#f3f3f6) background. The delta in luminance creates a soft, natural lift.
*   **Ambient Shadows:** For "floating" elements like Modals or Floating Action Buttons, use an ultra-diffused shadow:
    *   *Y: 20px, Blur: 40px, Spread: 0, Color: rgba(26, 28, 30, 0.06)*.
    *   The shadow color must be a tinted version of `on-surface` rather than pure black.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility in input fields, use `outline-variant` (#c3c5d9) at **20% opacity**. Never use a 100% opaque stroke.

---

## 5. Components

### Buttons
*   **Primary:** High-gloss gradient (`primary` to `primary-container`), `md` (0.75rem) rounded corners, white text. No border.
*   **Secondary:** `surface-container-highest` background with `on-surface` text. This feels integrated into the UI.
*   **Tertiary:** Text-only with a 2px underline that expands on hover.

### High-Quality Cards
*   **Construction:** Zero borders. Background: `surface-container-lowest`. 
*   **Spacing:** Use `spacing.5` (1.7rem) for internal padding to ensure the product image has "room to breathe."
*   **Interaction:** On hover, the card should not lift with a shadow; instead, slightly shift the background color to `surface-bright`.

### Sleek Navigation
*   **Style:** Fixed position, `surface` background at 80% opacity with a `backdrop-blur`. 
*   **Layout:** Asymmetrical. Logo on the far left, navigation links centered, and utility icons (Cart/Profile) grouped on the right with generous `spacing.8` between them.

### Input Fields
*   **State:** Default state is a subtle `surface-container-high` fill. On focus, the field transitions to `surface-container-lowest` with a "Ghost Border" of `primary` at 30% opacity.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use `spacing.16` or `spacing.20` between major sections. Modern luxury is defined by the space you *don't* fill.
*   **Do** use `rounded-md` (0.75rem) for most components, but use `rounded-full` for chips and pills to create a visual counterpoint.
*   **Do** use `tertiary` (#952200) sparingly for sale items or urgent notifications to maintain the "calm" of the charcoal/white palette.

### Don't
*   **Don't** use 1px dividers to separate list items. Use vertical `spacing.4` and background color shifts.
*   **Don't** use pure black (#000000) for text. Use `on-surface` (#1a1c1e) to keep the contrast high but the "vibe" soft.
*   **Don't** crowd the "Add to Cart" button. It should be surrounded by at least `spacing.6` of clear space on all sides.

---

## 7. Signature Interaction Note
All transitions (hover, state changes, page loads) should use a custom Cubic Bezier: `bezier(0.22, 1, 0.36, 1)`. This "Apple-esque" easing feels intentional and smooth, reinforcing the premium nature of this design system.