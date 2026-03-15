# Cristhian — Personal Portfolio

A modern, dark-themed personal portfolio website for **Cristhian Apolo** — web designer, blogger, and trend analyst. Built with HTML5, SCSS, Bootstrap 5, GSAP animations, and multiple slider libraries.

## Tech Stack

| Layer         | Technologies                                                              |
| ------------- | ------------------------------------------------------------------------- |
| Markup        | HTML5                                                                     |
| Styling       | SCSS → CSS, Bootstrap 5, animate.css, Swiper CSS, Slick CSS, Odometer CSS |
| Fonts         | Figtree (Google Fonts), icomoon icon font                                 |
| JS Core       | jQuery                                                                    |
| Animation     | GSAP 3, ScrollTrigger, ScrollToPlugin, SplitText, ScrollSmoother          |
| Sliders       | Swiper.js, Slick.js                                                       |
| Smooth Scroll | Custom ScrollSmooth.js polyfill + GSAP ScrollSmoother                     |
| Other JS      | Odometer.js, jQuery Nice Select, infiniteslide v2, unicornStudio UMD      |

## Pages

| Page                      | Description                                                                      |
| ------------------------- | -------------------------------------------------------------------------------- |
| `index.html`              | Main single-page portfolio (hero, works, services, about, pricing, FAQ, contact) |
| `404.html`                | Custom error page                                                                |
| `blog-standard.html`      | Blog listing — single column                                                     |
| `blog-two-columns.html`   | Blog listing — 2-column grid                                                     |
| `blog-three-columns.html` | Blog listing — 3-column grid                                                     |
| `blog-single.html`        | Single blog post detail                                                          |

## Project Structure

```
├── index.html                    # Main portfolio page
├── 404.html                      # Error page
├── blog-*.html                   # Blog pages (standard, 2-col, 3-col, single)
├── assets/
│   ├── css/                      # Compiled CSS + vendor stylesheets
│   ├── fonts/                    # Figtree web font files
│   ├── icon/icomoon/             # Icon font (icomoon)
│   ├── images/                   # All images (blog, brand, item, logo, section, video)
│   ├── js/                       # JavaScript files
│   │   ├── main.js               # Core site behaviors (scroll-to-top, cursor trail, clock, theme switcher, mobile menu)
│   │   ├── gsapAnimation.js      # GSAP scroll animations (fade, text reveal, pinned sections, preloader)
│   │   ├── carousel.js           # Swiper + Slick slider initialization
│   │   ├── ScrollSmooth.js       # Custom smooth scroll polyfill
│   │   ├── infinityslide.js      # Infinite marquee plugin
│   │   └── *.min.js              # Vendor libraries
│   └── scss/                     # SCSS source files
│       ├── app.scss              # Entry point — imports all modules
│       ├── abstracts/            # Variables, mixins
│       ├── core/                 # Reset, typography, utility classes
│       └── component/            # Header, footer, layout, elements, blog

```

## SCSS Architecture

Modular structure based on the 7-1 pattern:

```
app.scss
├── abstracts/
│   ├── _variable.scss      # CSS custom properties, font variables, 8 color themes
│   └── _mixin.scss         # Responsive mixins, flex/grid helpers, transitions
├── core/
│   ├── _reset.scss         # Full CSS reset, scrollbar styling
│   ├── _typography.scss    # Fluid typography with clamp(), display/body/caption scales
│   └── _classes.scss       # Utility classes (spacing, colors, links, border-radius)
└── component/
    ├── header/             # Sticky header, navigation, mobile menu
    ├── footer/             # Footer layout, menu lists, bottom bar
    ├── layout/             # Custom tf-grid-layout responsive grid system
    ├── blog/               # Blog card and article styles
    └── elements/           # Sections, buttons, animations, accordion, carousel, forms, sliders, tabs, testimonials, widgets
```

## Responsive Breakpoints

| Name   | max-width | min-width |
| ------ | --------- | --------- |
| `ssm`  | 425px     | 426px     |
| `sm`   | 575px     | 576px     |
| `md`   | 767px     | 768px     |
| `lg`   | 991px     | 992px     |
| `llg`  | 1024px    | 1025px    |
| `xl`   | 1199px    | 1200px    |
| `xxl`  | 1439px    | 1440px    |
| `xxxl` | 1599px    | 1600px    |
| `full` | 1920px    | 1921px    |

Usage: `@include res(xl)` (max-width), `@include res(xl, min)` (min-width), `@include res(sm, between, lg)` (range).

## Color Theme System

8 switchable primary colors via `data-color-primary` attribute and `localStorage` persistence:

| #   | Color       | Hex       |
| --- | ----------- | --------- |
| 1   | Green       | `#07C42C` |
| 2   | Yellow/Gold | `#f8c736` |
| 3   | Orange      | `#f5772e` |
| 4   | Sky Blue    | `#2ac6f8` |
| 5   | Lime Green  | `#8dca37` |
| 6   | Purple      | `#6c34fa` |
| 7   | Red         | `#f14444` |
| 8   | Pink        | `#e14392` |

## Key Features

- **Preloader** — Animated bar-fill sequence with clip-path reveal (GSAP)
- **Cursor Trail** — Canvas-based gradient line + click ripple (desktop only)
- **Smooth Scroll** — Custom polyfill + GSAP ScrollSmoother
- **Scroll Animations** — Declarative fade system (`effectFade fadeUp`, `fadeZoom`, etc.) powered by GSAP ScrollTrigger
- **Text Reveal** — Per-character color change on scroll (SplitText + ScrollTrigger scrub)
- **Pinned Scroll Sections** — Services section pins and transitions between cards on scroll
- **Video Hero** — `.webm` background with hue-blend overlay
- **Infinite Marquees** — Text and icon infinite scroll in menus and tech stack
- **Animated Counters** — Odometer.js with scroll-triggered activation
- **Live Clock** — Real-time clock in header/footer
- **Pricing Tabs** — Monthly/Annual toggle (Basic $640 / Pro $1280 / Max $2560)
- **Lazy Loading** — Native `loading="lazy"` on all content images

## Development

### Compile SCSS

```bash
sass assets/scss/app.scss assets/css/styles.css --watch
sass --watch assets/scss/app.scss:assets/css/styles.css
```

### Prerequisites

- [Sass](https://sass-lang.com/install) (Dart Sass recommended)
- A local web server or simply open `index.html` in a browser