# HULKY AUTOMOTIVE — Local Concept Website

A responsive, single-page marketing website concept built for **HULKY AUTOMOTIVE** (Nooranad, Alappuzha, Kerala) using plain HTML, CSS, and vanilla JavaScript — no frameworks, no build step.

## File Structure

- `index.html` — Semantic page markup, service cards, enquiry form, SEO meta tags, Open Graph tags, and `LocalBusiness` (`AutoRepair`) JSON-LD schema.
- `style.css` — Performance-garage dark & neon lime-green theme (`#0a0a0a` / `#7CFF00`), CSS custom properties, diagonal section dividers, and responsive mobile-first layouts (`360px`, `768px`, `1440px+`).
- `script.js` — Mobile hamburger drawer, sticky header & active section highlight, scroll-reveal animations, service-to-form prefill, and WhatsApp enquiry builder.
- `assets/` — Brand logo (`assets/hulky-logo.png`) plus local placeholder images for the hero background and gallery grid.

## Preview Locally

Open `index.html` directly in any modern browser (double-click `index.html`, or drag it into Chrome/Edge/Firefox).

## How to Replace Placeholder Images

All placeholder images live in the `/assets/` folder and are marked with `<!-- GALLERY PHOTO ... PLACEHOLDER -->` or `<!-- HERO PLACEHOLDER -->` comments in `index.html`.

1. Add your real shop photos to the `assets/` folder (recommended: `hero-bg.jpg` at 16:9 widescreen, and gallery photos at 4:3 or 16:10, compressed under ~400–600 KB for fast loading).
2. Either overwrite the existing filenames in `assets/`:
   - `assets/hulky-logo.png` (official circular emblem used in navbar, hero, footer, and favicon)
   - `assets/hero-bg.jpg`
   - `assets/gallery-detailing.jpg`
   - `assets/gallery-custom.svg`
   - `assets/gallery-exhaust.jpg`
   - `assets/gallery-wash.jpg`
   - `assets/gallery-rc.jpg`
3. **Or** update the `src="./assets/..."` attributes and `alt="..."` descriptions in `index.html` (and remove the `<span class="gallery-tag">Placeholder Photo ...</span>` badge if desired).

## How to Edit Contact Details & Credit Line

- **Phone & WhatsApp (`+91 95392 56336`):**
  - Search for `919539256336` in `index.html` (`tel:` and `https://wa.me/...` links) and update `WHATSAPP_NUMBER` at the top of `script.js`.
  - Update the JSON-LD `"telephone"` field in the `<head>` of `index.html`.
- **Opening Hours:**
  - In the `#contact` section of `index.html`, replace `Hours to be confirmed` with the confirmed shop hours.
- **Address, Email, Instagram & Map:**
  - Edit the `#contact` section and the JSON-LD `"address"` / `"email"` / `"sameAs"` fields in `index.html`.
- **Footer Credit:**
  - In `index.html` inside `<footer class="site-footer">`, replace `[My Name]` in `Website concept by [My Name]` with your name.
- **Theme Colors & Fonts:**
  - Adjust `--neon`, `--bg-primary`, `--font-display`, and `--font-body` inside `:root` at the top of `style.css`.
- **Animation & Parallax Controls:**
  - Tweak `--intro-duration`, `--reveal-duration`, `--stagger-step`, `--parallax-bg-strength`, `--parallax-streaks-strength`, `--marquee-intensity`, `--gallery-parallax-range`, `--tilt-max-deg`, and `--cursor-glow-opacity` inside `:root` in `style.css`.

## Manual Phone & Tablet Test Checklist

Open `index.html` on your phone/tablet (or via local file/LAN) and verify:

1. **Layout & Orientation (Portrait + Landscape)**
   - Check at `320px`–`414px` (small/large phones) and `768px`–`1024px` (tablets): verify zero horizontal scrolling (`page does not wobble left/right`).
   - Rotate phone to landscape: verify the hero logo, headline, and `"Book a Service"` / `"WhatsApp Us"` buttons remain readable without clipping.
2. **Navigation & Safe Areas**
   - Tap the hamburger icon to open the mobile menu, tap any link (`Services`, `Contact`), and confirm the menu closes and scrolls smoothly.
   - On notched phones (iPhone / Android), verify the top navbar and bottom floating `Call` & `WhatsApp` buttons stay clear of the notch and home indicator bar.
3. **Touch & Form Behaviour**
   - Tap into **Name**, **Phone**, and **Service** on iOS Safari and Chrome Android: confirm the page does **not** auto-zoom on input focus and the numeric/phone keypad appears for **Phone**.
   - Fill out the enquiry form and tap **Send Enquiry on WhatsApp**: confirm the WhatsApp app opens with your formatted message pre-filled.
4. **Links & Embedded Map**
   - Tap **Call Now** / floating **Call** (`+91 95392 56336`), email (`hulkyautomotive9605@gmail.com`), and Instagram (`@hulkyautomotive`).
   - Scroll past the Google Map without getting stuck; tap **Tap map to pan & zoom** to interact with the map, then tap outside the map to resume normal page scrolling.
5. **Accessibility & Zoom**
   - Increase browser zoom to `200%` or enable **Reduce Motion** in system settings: verify all text, buttons, and cards remain visible and readable with no hidden content.
