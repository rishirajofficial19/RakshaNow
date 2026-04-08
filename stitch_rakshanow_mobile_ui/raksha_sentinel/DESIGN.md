# Design System Document: Tactical Reliability & High-End Editorial

## 1. Overview & Creative North Star: "The Vigilant Guardian"
This design system moves away from the generic "utility app" aesthetic. The Creative North Star is **"The Vigilant Guardian"**—an interface that feels like a premium, high-tech command center. It balances the high-stakes urgency of emergency response with the calm, steady hand of an elite concierge service.

By utilizing intentional asymmetry, deep tonal layering, and sophisticated typography, we move beyond "standard UI." We reject the "boxed-in" look of early mobile apps in favor of a fluid, editorial experience where information is prioritized through depth and contrast rather than lines and boxes.

---

## 2. Colors: Depth and Meaning
Our palette is rooted in the "Trust Navy" (`#0D1B2A`), but it is never flat. We use a sophisticated scale of dark surfaces to create a sense of infinite space and authoritative calm.

### The "No-Line" Rule
**Prohibit 1px solid borders for sectioning.** To achieve a premium feel, boundaries must be defined solely through background color shifts. For instance, a `surface-container-low` section sitting on a `surface` background creates a natural edge that feels integrated, not "drawn."

### Surface Hierarchy & Nesting
Treat the UI as physical layers of tech-grade glass.
- **Base Layer:** `surface` (`#061423`) – The foundation of the screen.
- **Secondary Layer:** `surface-container` (`#132030`) – Use for primary content sections.
- **Active Layer:** `surface-container-high` (`#1e2b3b`) – Use for interactive elements like cards.

### The "Glass & Gradient" Rule
To elevate the "Urgent" nature of the brand:
- Use **Glassmorphism** for floating action buttons or emergency overlays. Apply a semi-transparent `surface-variant` with a 20px backdrop blur.
- **Signature Textures:** Main CTAs should not be flat. Apply a subtle linear gradient from `primary` (`#ffb3ac`) to `primary-container` (`#d32f2f`) at a 135-degree angle to provide a "glow" that feels alive and ready for action.

---

## 3. Typography: Authority in Every Script
We pair **Plus Jakarta Sans** (English) and **Noto Sans Devanagari** (Hindi) to create a high-contrast, editorial hierarchy. The bold geometry of Jakarta Sans provides the "Professional" tone, while the clarity of Noto Sans ensures "Trust" across languages.

*   **Display (3.5rem - 2.25rem):** Reserved for critical status updates or hero numbers. Use `-0.02em` letter spacing for a tighter, premium "headline" feel.
*   **Headline (2rem - 1.5rem):** Used for primary section titles. Bold weights only.
*   **Title (1.375rem - 1rem):** For card headers. This is the "at-a-glance" layer.
*   **Body (1rem - 0.75rem):** High readability. Increase line-height to 1.6 for Noto Sans Devanagari to accommodate complex characters without crowding.
*   **Label (0.75rem - 0.6875rem):** All-caps for English labels to provide a tactical, "instrument panel" aesthetic.

---

## 4. Elevation & Depth: Tonal Layering
Traditional drop shadows are forbidden. We use light, not darkness, to define space.

*   **The Layering Principle:** Stacking tiers creates organic lift. Place a `surface-container-highest` card on a `surface-container-low` background to create a "tactile" pop without a single shadow.
*   **Ambient Shadows:** For critical floating elements (e.g., an SOS button), use an extra-diffused shadow: `offset: (0, 12), blur: 30, color: rgba(13, 27, 42, 0.4)`. This mimics soft ambient light.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline-variant` (`#5b403d`) at **15% opacity**. It should be felt, not seen.

---

## 5. Components: Precision Instruments
Every component must adhere to the **52px height standard** for touch-target reliability in high-stress situations.

### Buttons (52px)
*   **Primary (SOS/Action):** Gradient-filled (`primary` to `primary-container`), 16px radius. No border. White text for maximum contrast.
*   **Secondary (Trust):** `surface-container-highest` background with a `primary` Ghost Border (20% opacity).
*   **Tertiary:** Transparent background, `primary` text, bold weight.

### Input Fields (52px)
*   **Default:** `surface-container-lowest` (`#020f1e`) background, 12px radius. 
*   **Focus:** Transition background to `surface-container-high` and add a 1px Ghost Border using `primary`.
*   **Hindi Support:** Ensure the 52px height allows for 4px extra vertical padding to prevent Noto Sans descenders from clipping.

### Cards & Lists
*   **Rule:** Forbid divider lines.
*   **Implementation:** Use 24px vertical white space to separate groups. For list items, use a subtle background shift on press (`surface-bright`) rather than a permanent line.

### Critical Alert Component (New)
A "Pulse" component for emergencies. A `primary` color container with a 16px radius, utilizing a subtle "breathing" animation (opacity 0.8 to 1.0) to signify urgency without causing panic.

---

## 6. Do’s and Don’ts

### Do
*   **Do** use asymmetrical margins (e.g., 24px left, 16px right) for certain editorial layouts to break the "template" feel.
*   **Do** prioritize the Hindi Noto Sans rendering; ensure line heights are never "default."
*   **Do** use `Safe Green` (#1B8A5A) for "All Clear" states to provide an immediate psychological sense of relief.

### Don't
*   **Don't** use 100% black. The "Trust Navy" (`#0D1B2A`) and `surface` (`#061423`) provide much richer depth.
*   **Don't** use 1px solid white or high-contrast borders. This shatters the premium glass aesthetic.
*   **Don't** use standard Material Design ripples. Use a soft "fade-to-bright" transition for interactions to maintain the "Editorial" elegance.