# Copilot Instructions — Cristhian Portfolio

## Project Overview

Personal portfolio website for Cristhian Apolo. Single-page HTML portfolio with blog pages, dark-themed UI, GSAP scroll animations, and a runtime color theme system. No build framework — static HTML with SCSS compiled to CSS.

## Tech Stack

- **HTML5** — Static pages, no templating engine
- **SCSS** → compiled to `assets/css/styles.css` via Dart Sass
- **Bootstrap 5** — Grid system, offcanvas, collapse, tabs (CSS + JS)
- **jQuery** — Core JS dependency for plugins and DOM manipulation
- **GSAP 3** — ScrollTrigger, ScrollToPlugin, SplitText (premium), ScrollSmoother (premium)
- **Swiper.js** — Touch-friendly carousels (features, testimonials, process)
- **Slick.js** — Synced fade + vertical thumbnail slider (selected works)
- **Odometer.js** — Animated number counters
- **jQuery Nice Select** — Custom styled select dropdowns
- **infiniteslide v2** — CSS animation-based infinite marquees

## File Structure

```
├── index.html                  # Main single-page portfolio
├── 404.html                    # Error page
├── blog-standard.html          # Blog listing (1 column)
├── blog-two-columns.html       # Blog listing (2 columns)
├── blog-three-columns.html     # Blog listing (3 columns)
├── blog-single.html            # Single blog post
└── assets/
    ├── css/styles.css          # Compiled output — DO NOT edit directly
    ├── scss/
    │   ├── app.scss            # Entry point
    │   ├── abstracts/          # _variable.scss, _mixin.scss
    │   ├── core/               # _reset.scss, _typography.scss, _classes.scss
    │   └── component/          # header/, footer/, layout/, blog/, elements/
    ├── js/
    │   ├── main.js             # Core behaviors (scroll-to-top, cursor trail, clock, theme, mobile menu)
    │   ├── gsapAnimation.js    # All GSAP scroll animations + preloader
    │   ├── carousel.js         # Swiper + Slick initialization
    │   ├── ScrollSmooth.js     # Custom smooth scroll polyfill
    │   └── infinityslide.js    # Infinite marquee plugin
    ├── fonts/                  # Figtree web font
    ├── icon/icomoon/           # Icon font
    └── images/                 # All images and video assets
```

## SCSS Conventions

### Architecture

Modular 7-1-inspired pattern. All partials imported through barrel `_index.scss` files. Entry point: `app.scss`.

### Naming Conventions

- **`tf-` prefix** for reusable components: `tf-btn`, `tf-header`, `tf-footer`, `tf-grid-layout`, `tf-swiper`, `tf-list`, `tf-field`, `tf-link-icon`, `tf-mouse`, `tf-pag-nav`
- **`section-` prefix** for page sections: `section-hero-v1`, `section-selected-work`, `section-service-2`, `section-process`, `section-about-me`, `section-tech-stack`, `section-award`, `section-testimonial`, `section-pricing`, `section-faq`, `section-cta`, `section-404`
- **`wg-` prefix** for content widgets: `wg-feature-v01`, `wg-process`, `wg-service-2`, `wg-indicator`, `wg-plan`, `wg-tech`, `wg-counter`
- **State classes:** `active`, `show`, `hover`, `counted`, `loading`
- **Animation classes:** `effectFade`, `fadeUp`, `fadeDown`, `fadeLeft`, `fadeRight`, `fadeZoom`, `fadeRotateX`, `view-visible`, `no-div`

### Responsive Breakpoints

Use the `res()` mixin from `_mixin.scss`:

```scss
@include res(xl);              // @media (max-width: 1199px)
@include res(xl, min);         // @media (min-width: 1200px)
@include res(sm, between, lg); // @media (min-width: 576px) and (max-width: 991px)
```

Available breakpoints: `ssm` (425px), `sm` (575px), `md` (767px), `lg` (991px), `llg` (1024px), `xl` (1199px), `xxl` (1439px), `xxxl` (1599px), `full` (1920px).

### Typography

All headings and display sizes use `clamp()` for fluid scaling. Font: **Figtree** (300–900 weight). Do not use fixed `font-size` on responsive text — always use `clamp(min, preferred, max)`.

### Color System

All colors must use CSS custom properties defined in `_variable.scss`:

```scss
var(--primary)      // Active theme color
var(--white)        // #ffffff
var(--black)        // #000000
var(--white-64)     // rgba white 64% opacity
var(--white-50)     // rgba white 50% opacity
var(--white-32)     // rgba white 32% opacity
var(--white-16)     // rgba white 16% opacity
```

**Never hardcode colors.** The site supports 8 runtime-switchable primary color themes via `data-color-primary` attribute on `<body>`, persisted in `localStorage`.

## HTML Conventions

### General Rules

- All pages share: cursor trail canvas, scroll-to-top button, preloader, clock display, mobile offcanvas menu, color settings panel
- Use `loading="lazy"` on all content images
- Always provide `width`, `height`, and `alt` attributes on `<img>` tags
- Use Bootstrap's responsive grid (`col-md-*`, `col-lg-*`) for layout
- Use semantic HTML elements where appropriate

### Animation System (Declarative)

Add CSS classes to elements for automatic GSAP scroll-triggered animations:

```html
<div class="effectFade fadeUp">...</div>       <!-- Fade in from below -->
<div class="effectFade fadeDown">...</div>      <!-- Fade in from above -->
<div class="effectFade fadeLeft">...</div>      <!-- Fade in from left -->
<div class="effectFade fadeRight">...</div>     <!-- Fade in from right -->
<div class="effectFade fadeZoom">...</div>      <!-- Fade in with scale -->
<div class="effectFade fadeRotateX">...</div>   <!-- 3D flip reveal -->
```

GSAP's `gsapAnimation.js` automatically wraps these in overflow-hidden containers and triggers them on scroll. Use `view-visible` class for elements that should animate when visible in viewport.

### Swiper Configuration (Data-Attribute Driven)

Swiper instances are configured declaratively via `data-*` attributes on `.tf-swiper` elements:

```html
<div class="tf-swiper" data-preview="3" data-tablet="2" data-mobile="1" data-space="30" data-loop="true">
    <div class="swiper-wrapper">
        <div class="swiper-slide">...</div>
    </div>
</div>
```

Available attributes: `data-preview`, `data-tablet`, `data-mobile`, `data-space`, `data-loop`, `data-effect`, `data-auto-play`, `data-play-delay`, `data-direction`, `data-grid-rows`, `data-centered`.

### Slick Slider (Selected Works)

Uses dual synced Slick instances: `.slick-for` (fade main) + `.slick-nav` (vertical thumbnail). Clone slides manually in HTML with `<!-- Clone -->` comments for seamless looping.

## JavaScript Conventions

### File Organization

- `main.js` — Core site behaviors, UI interactions, theme management
- `gsapAnimation.js` — All GSAP-powered animations, preloader sequence, service scroll pinning
- `carousel.js` — All slider/carousel initialization (Swiper + Slick)
- Vendor files are minified (`*.min.js`) — do not modify

### Patterns

- jQuery is the primary DOM library — use `$()` selector pattern
- GSAP animations use `ScrollTrigger` for scroll-based triggers
- The preloader runs first, then calls `runAnimations()` to start all page animations
- Swiper init is data-attribute driven — avoid per-instance JS config
- Use `window.matchMedia` or breakpoint checks for responsive JS behavior
- Mobile menu uses body overflow toggle (`.overflow-hidden`)

### Theme Switcher

Color theme is stored in `localStorage` key `selectedColorIndex`. The `data-color-primary` attribute on `<body>` switches CSS custom properties at runtime.

## Best Practices

### Responsiveness

- Always test across all breakpoints (425px → 1920px+)
- Use the `res()` SCSS mixin — never write raw `@media` queries
- Use Bootstrap grid for layout; use `tf-grid-layout` for custom component grids
- Use `clamp()` for fluid typography and spacing
- Hide/show elements responsively with Bootstrap's `d-none d-{breakpoint}-block` utilities

### Performance

- Use native `loading="lazy"` on all images
- Provide `width` and `height` on images to prevent layout shift
- Keep GSAP animations GPU-friendly (transform/opacity only when possible)
- Minimize DOM manipulation in scroll handlers

### Accessibility

- Include meaningful `alt` text on all images
- Maintain keyboard navigability for interactive elements
- Use semantic HTML (`<header>`, `<main>`, `<footer>`, `<nav>`, `<section>`)
- Ensure sufficient color contrast for text content

### Code Style

- SCSS: Use existing mixins and variables — do not duplicate
- HTML: Follow the existing indentation (4 spaces) and class ordering conventions
- JS: Wrap functionality in appropriate scope, use descriptive function names
- Keep vendor files unchanged — customizations go in project-specific files
- New sections should follow the `section-{name}` class convention
- New components should use the `tf-` prefix
- New widgets should use the `wg-` prefix
