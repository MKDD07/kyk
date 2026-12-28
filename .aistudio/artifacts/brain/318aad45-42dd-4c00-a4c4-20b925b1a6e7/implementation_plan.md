# KYK India Homepage

A refined, editorial, production-ready responsive homepage for KYK Corp India Pvt. Ltd. highlighting its flagship Alkaline Water Ionizers and Hydrogen Water Generators, grounded in clinical credibility, clear product comparisons, and a frictionless free-demo booking experience.

## User Review & Critical Decisions

> [!IMPORTANT]
> All Phase 1 choices are locked in and reflected throughout this plan.

- **Confirmed Decision — Comprehensive Warranty Copy**: The announcement top bar will display **5-Year Comprehensive Warranty** alongside **10-Year Plate Warranty** and **Pure Water. Better Health. Happier Life.**
- **Confirmed Decision — Visual Media Strategy**: The official uploaded KYK logo will be featured directly in the header and footer, paired with **6 bespoke studio-generated photographs** (hero flagship unit, both product categories, R&D laboratory video thumbnail, interactive technology showcase, and molecular hydrogen macro band) so every primary visual slot is crisp, cohesive, and guaranteed to load offline or online. Remaining product slider items, client logos, and certification seals will use refined editorial compositions and clean vector wordmarks/emblems with zero broken images.
- **Confirmed Decision — Implementation Stack**: Built in **pure vanilla HTML5, CSS3, and JavaScript** with no build-step complexity required for the page markup, loading **Inter** (400, 500, 600, 700) from Google Fonts and exact pinned CDN releases for **Swiper 11**, **GSAP 3 + ScrollTrigger**, and **Remix Icon 4**.
- **Confirmed Decision — Form & Newsletter Handling**: Both the **Book a Free Demo** modal form and footer **Newsletter** signup will use strict client-side validation (inline accessible error states) paired with immediate confirmation feedback and reset controls.

## 1. Overview & Core Concept

- **What It Does**: Presents KYK India's brand heritage (South Korea since 1980, India since 2013), core product families (Alkaline Ionizers & Hydrogen Generators), interactive water-technology breakdown, 7-model product showcase with real technical specifications, corporate trust marks, Seoul National University Hospital IRB-approved clinical research highlight, FAQ accordion, verified customer stories, certifications, and demo-booking conversion flow.
- **Target Audience / Persona**: Health-conscious Indian households, medical/wellness professionals, and enterprise procurement teams evaluating certified medical-grade water ionization systems.
- **Key Value**: Replaces dated glossy catalog layouts with a spacious, white, health-tech editorial experience where every scientific claim sits directly beside its supporting evidence and every product card leads naturally to an effortless demo request.

## 2. User Experience & Visual Design

### Key User Flows
1. **Orient & Navigate**: Visitors land on the `#333693` assurance strip and sticky white navigation bar with keyboard-accessible dropdowns (`About KYK`, `Products`, `Why KYK`, `Research`), mobile slide-over drawer at narrower viewports, and one prominent `Book a Free Demo` trigger.
2. **Understand the Proposition**: The asymmetric hero frames the headline *"Water, Reimagined. Wellness, Elevated."*, primary `Explore Products` action, and studio flagship appliance on the right, followed by a balanced full-width 4-feature row (*Alkaline Water*, *Hydrogen Rich Water*, *Better Health*, *Longer Life*).
3. **Verify Heritage & Tech**: Editorial stats (`1980`, `2013`, `47+` years R&D, `300+` certifications/patents) accompany an interactive R&D video preview modal. Beneath the two large category cards, users click through the four technology topics to dynamically switch the explanation, measured parameters, and paired visual panel.
4. **Compare Models & Proof**: A smooth Swiper 11 carousel showcases all 7 KYK models (*Generation II*, *33000*, *Hisha*, *RE3*, *Higen1+*, *Higen2+*, *Higen3+*) with real plate, pH/ORP or dissolved-hydrogen (PPB), and filtration specs. Clicking any model opens either a detailed specification dialog or pre-selects that unit in the demo form. Enterprise client wordmarks, the Seoul National University Hospital IRB clinical study (`85.7%` improvement rate with a `View Study` modal), the FAQ accordion, the Molecular Hydrogen band, customer testimonials slider, and certifications slider follow sequentially.
5. **Convert Smoothly**: The flat `#333693` CTA band opens the accessible demo modal (Name, 10-digit Indian phone number, City, optional Model interest) with live validation and an instant confirmation state. The footer mirrors key links, social icons, Privacy Policy / Terms modals, and an inline validated newsletter form.

### Visual Identity & Theme
- **Aesthetic Direction**: Spacious, clinical-editorial health-tech — crisp white gallery surfaces, calm hairline dividers, single-level soft shadows, sharp typographic authority, and zero glossy gradients or decorative clutter.
- **Color Palette & Tokens**: Strictly governed by CSS custom properties in `:root` with zero hard-coded colors inside component rules:
  - Primary anchor: `--color-primary: #333693` (sampled directly from the uploaded KYK logo)
  - Canvas background: `--color-bg: #FFFFFF`
  - All derived shades (hover, deep ink, soft tint surface, hairline borders, muted copy, focus ring) computed dynamically via `color-mix()` from `--color-primary` and `#FFFFFF`.
  - No secondary accent hues anywhere in the UI; only studio product photography and natural brand assets introduce subtle tonal warmth or cool glass reflections.
  - Solid flat `#333693` sections strictly limited to **Top Bar**, **Bottom Demo CTA Band**, and **Footer**.
- **Typography & Hierarchy**:
  - Font family: `Inter` (Google Fonts, weights `400`, `500`, `600`, `700`).
  - Responsive `clamp()` scale covering display hero, section headings, card titles, readable body copy (`65–75ch` measure), and quiet unboxed metadata labels separated by typographic middots (`·`) rather than pill badges.
  - `text-wrap: balance` on major headlines to prevent orphan trailing words; `font-variant-numeric: tabular-nums` on all stats, plate counts, pH/ORP ranges, and PPB readings.
- **Spatial Rhythm & Grid**:
  - Built on an `8px` spacing scale (`--space-1` through `--space-16`), centered max container width tailored for clean desktop presence (`1440px` baseline) and graceful stacking across `1024px`, `768px`, and `360px`.
  - Single-line nav controls (`white-space: nowrap`), minimum `44px` touch targets on mobile, consistent outer-padding ≥ inner-gap rhythm, and hairline borders instead of nested boxes-in-boxes or thick left stripe bars.

### Interactive Feedback & Motion
- **GSAP 3 + ScrollTrigger**: Subtle compositor-only (`transform`, `opacity`) vertical reveals on sections and stat counters — completely skipped when `prefers-reduced-motion: reduce` is active, ensuring instant content visibility with zero layout shift.
- **Swiper 11 Sliders**: Smooth touch/drag and keyboard-friendly carousels for Products, Client Logos, Customer Reviews, and Certifications with accessible previous/next controls and pagination indicators.
- **Micro-Interactions**: Crisp `180ms` cubic-bezier transitions on links, dropdowns, accordion height expansion, interactive technology tabs, and modal focus-trapped transitions.

## 3. Key Product Decisions & Trade-Offs

- **Pure Vanilla Architecture Alongside Existing Build Config**:
  - *Chosen Approach*: Deliver clean, standalone semantic HTML, CSS, and JavaScript using the exact pinned CDN versions requested while ensuring the workspace preview server serves and builds cleanly without errors.
  - *Why*: Meets the user's explicit zero-build-step requirement so the delivered files can also be deployed directly on any static host.
  - *Alternatives Considered*: Rebuilding in React + TypeScript was passed over after the user explicitly confirmed pure vanilla HTML, CSS, and JS in Phase 1.
- **Strict Monochromatic Indigo Derivation (`color-mix()`)**:
  - *Chosen Approach*: Derive hover states, faint background tints, hairline borders, and charcoal-indigo ink strictly from `#333693` mixed with white/black equivalents via `color-mix()`.
  - *Why*: Creates unmistakably cohesive visual harmony with the uploaded KYK logo and honors the user's ban on secondary accent hues.
- **Factual Grounding for Product & Clinical Content**:
  - *Chosen Approach*: Populate the 7 product cards and SNU Hospital study modal with verified KYK specifications (7 to 11 Titanium-Platinum plates, DuPont Nafion™ PEM hydrogen separation, 1,570–1,800+ PPB dissolved hydrogen, APEC automatic cleaning, and the IRB-approved randomized double-blind pilot study reporting an 85.7% improvement rate).
  - *Why*: Ensures every specification, FAQ answer, and clinical modal reads authentically for KYK India rather than generic filler prose.
- **Accessibility-First Modals, Dropdowns & Accordions**:
  - *Chosen Approach*: Implement full `aria-expanded`, `aria-controls`, `aria-modal`, Escape-key dismissal, focus trapping, and return-focus-on-close across the mobile drawer, 4 header dropdowns, FAQ accordion, Video modal, Clinical Study modal, Product Spec modal, Legal modals, and Demo Booking modal.
  - *Why*: Satisfies strict WCAG AA contrast, keyboard operability, and visible focus-ring requirements across all breakpoints.

## 4. Technical Architecture & Data Strategy

### Architecture & Component Diagram

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                           Static Presentation                           │
│   Design Tokens (:root + color-mix())  ·  Inter Font  ·  Remix Icon 4   │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│                       13-Section Editorial Page                         │
│  [1] Top Assurance Bar (flat #333693)                                   │
│  [2] Sticky Header (Logo + 8 Nav Links w/ Dropdowns + Mobile Drawer)    │
│  [3] Hero Split + 4-Feature Full-Width Strip                            │
│  [4] About KYK + 4 Tabular Stats + Video Thumbnail Modal                │
│  [5] Categories (Alkaline Ionizers & Hydrogen Generators)               │
│  [6] Interactive Technology Switcher (4 Topics <-> Copy/Image State)    │
│  [7] Product Carousel (Swiper 11: 7 Models + Spec Quick-View Modal)     │
│  [8] Client Logo Marquee/Slider (Swiper 11: 7 Enterprise Wordmarks)     │
│  [9] 2-Col: Clinical Trials Modal  |  Accessible FAQ Accordion          │
│ [10] Molecular Hydrogen Feature Band                                    │
│ [11] 2-Col: Customer Reviews Slider | Certifications Emblem Slider      │
│ [12] Demo CTA Band (flat #333693)                                       │
│ [13] Footer (flat #333693: Links, Socials, Newsletter, Legal Modals)    │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
┌────────────────────────────────────▼────────────────────────────────────┐
│                     Interactive Client Controller                       │
│  • Header Dropdowns & Mobile Drawer (Keyboard + Outside-Click Close)    │
│  • Technology Content Switcher (Active State + Smooth Crossfade)        │
│  • Swiper 11 Instances (Products, Logos, Reviews, Certifications)       │
│  • GSAP 3 + ScrollTrigger Reveals (Guarded by prefers-reduced-motion)   │
│  • Accessible Modal Manager (Demo, Video, Study, Specs, H2 Info, Legal) │
│  • Form Validators (Demo: Name/Phone/City  ·  Newsletter: Email)        │
└─────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State
- **Technology Topics Catalog**: 4 structured records (`Molecular Hydrogen Benefits`, `Alkaline & Hydrogen Rich Water`, `Better Hydration`, `Enhanced Wellness`) each mapping heading, concise explanation, 3 quantified takeaways, and paired studio image asset.
- **Product Range Catalog**: 7 KYK models grouped into Alkaline Water Ionizers (`Generation II`, `33000`, `Hisha`, `RE3`) and Hydrogen Water Generators (`Higen1+`, `Higen2+`, `Higen3+`), storing category, plate/membrane tech, key output metric (pH/ORP or PPB), filter capacity, dimensions, and short summary.
- **Trust & Research Content**: 4 FAQ entries, SNU Hospital IRB clinical trial breakdown, 4 attributable Indian customer reviews (name, role/city, product used, outcome), 7 enterprise client wordmarks (Tata, Reliance, HCL, Airtel, Infosys, Mahindra, Wipro), and 6 certification seals (US FDA, ISO 13485, GMP, MFDS/KFDA, CE, RoHS).
- **UI State**: Active dropdown menu, mobile drawer open state, selected technology tab index, expanded FAQ panel index, active modal identifier (plus pre-selected product model for Demo requests), and form validation/confirmation states.

### Interactive Component & State Mapping
- **Navigation Dropdowns & Drawer**: Clicking or pressing `Enter`/`Space` toggles `aria-expanded`; `ArrowDown`/`Escape` moves focus or closes menus; selecting any category anchor smoothly scrolls and closes overlays.
- **Technology Switcher**: Clicking any of the 4 topic buttons updates `aria-selected`, swaps text and key specs with a crisp opacity/transform transition, and keeps active height stable on desktop.
- **Product Slider & Spec Dialog**: Each card supports horizontal swipe/arrow paging and opens a clean specification dialog; clicking *"Book Demo for [Model]"* transitions directly into the Demo Modal with that model pre-filled.
- **FAQ Accordion**: Single-open accessible disclosure panels updating `aria-expanded`, icon rotation, and smooth expand/collapse transitions.
- **Demo Modal & Newsletter Validation**: Live validation checks non-empty full name (min 2 chars), valid 10-digit Indian mobile number, city name, and valid email format for the newsletter. Errors announce via `aria-live="polite"`; valid submission clears errors and displays a clear instant confirmation card with a close/reset button.

### Media Asset Inventory (Generated in One Batch)
1. **Hero Flagship Ionizer** (`1:1` / `4:3`): Minimalist studio photograph of a sleek white and brushed-silver countertop alkaline water ionizer dispensing clear water into a tall glass inside a calm architectural white kitchen.
2. **Category — Alkaline Ionizers** (`4:3`): Editorial modern white kitchen countertop shot with a refined water ionizer beside fresh glass tumblers and cool daylight shadows.
3. **Category — Hydrogen Generators** (`4:3`): Studio shot of a compact premium hydrogen water generator producing fine rising micro-bubbles inside a borosilicate carafe on white stone.
4. **About — R&D Laboratory Thumbnail** (`16:9`): Bright, clean Korean-standard medical water research laboratory showing a scientist examining pure water clarity in glass labware under natural light.
5. **Technology — Pouring Pure Water** (`4:3`): High-speed crisp studio photograph of crystal-clear water pouring into a minimalist glass revealing fine micro-bubbles on a clean white marble surface.
6. **Molecular Hydrogen Feature Band** (`16:9`): Macro scientific editorial photograph of shimmering pure water droplets and dissolved fine hydrogen micro-bubbles illuminated softly in white and subtle cool indigo tones.
