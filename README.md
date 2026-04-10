# CFE Ritual Cafe Website

A premium multi-page cafe website built with HTML, CSS, and Vanilla JavaScript, featuring cinematic motion, interactive sections, and a custom brew configurator.

## Project Overview

This project is a judges-ready landing and experience website for CFE Ritual Cafe.

Core goals:
- Premium visual identity
- Smooth and meaningful motion
- Functional multi-page navigation
- Real-photo content for menu and experience sections
- Reservation and customization interactions

## Pages

- index.html: Main cinematic homepage
- menu.html: Signature food + brew menu
- atmosphere.html: Brand atmosphere and space story
- events.html: DJ, karaoke, and live event highlights
- visit.html: Reservation journey, carousel, timeline, and reservation form

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- GSAP 3
- ScrollTrigger
- MotionPathPlugin
- SplitText (CDN)
- ScrollSmoother (CDN)
- Lenis smooth scrolling
- Swiper (for reservation carousel)

## Key Features

- Sticky transparent-to-frosted navbar
- Hero and section-level animation choreography
- Cafe-themed motion path traveler in brand section
- Real-photo media cards
- "Build Your Own Brew" modal customizer with live INR total
- Reservation form with instant feedback message
- Coverflow-style reservation carousel on Visit page
- Timeline animation for reservation flow
- Mobile menu overlay and responsive layouts
- Reduced-motion friendly behavior

## Project Structure

- assets/css/styles.css: Global styles
- assets/js/main.js: Global interaction and animation logic
- index.html
- menu.html
- atmosphere.html
- events.html
- visit.html

## Run Locally

Because this is a static site, no build tool is required.

Option 1:
- Open index.html directly in a browser.

Option 2 (recommended):
- Use a local static server (for best browser behavior).
- Example using VS Code Live Server extension.

## Customization Notes

- Brand name and hero copy: update in each HTML page.
- Colors and typography: update CSS variables in assets/css/styles.css.
- Animations: adjust timings/easings in assets/js/main.js.
- Images: replace Unsplash URLs with your own production assets.
- Brew customizer pricing/options: edit modal option buttons in index.html.

## Accessibility Notes

- Includes focus-visible states and keyboard-friendly interactions.
- Modal can be closed via close button, backdrop click, and Escape key.
- Uses semantic sectioning and alt text for image content.

## Deployment

Deploy as a static site on any host, such as:
- GitHub Pages
- Netlify
- Vercel (static)
- Azure Static Web Apps

## License

This project is currently for internal/presentation use. Add your preferred license before public distribution.
