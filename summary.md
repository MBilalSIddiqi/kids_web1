# KiddoCreative — Website Summary

## Overview
**KiddoCreative Play Factory** is a small, self-contained **static demo website** for a fictional kids' creative play / workshop business. It is built with plain **HTML, CSS, and vanilla JavaScript** — no frameworks, build tools, or backend. The site uses the **Poppins** font (loaded from Google Fonts) and a bright, playful visual style.

The footer of every page notes: *"This is a demo website created for example purposes only."*

## File Breakdown
| File | Role |
|------|------|
| `index.html` | Home page |
| `about.html` | "Our Story" / team page |
| `activities.html` | "What We Do" / activities listing |
| `contact.html` | Contact info + contact form |
| `styles.css` | Shared global stylesheet for all pages |
| `script.js` | Shared JavaScript for all pages |

All 4 HTML pages share the same sticky **header navigation** (Home, About, Activities, Contact) and the same 4-column **footer** (Play Links, Fun Stuff, Parents). Each page also includes a small page-specific `<style>` block in its `<head>`.

## Pages

### `index.html` — Home
- **Hero**: "Where every day is a new adventure!" with two CTAs — *Jump into Fun!* (→ activities) and *Meet the Team* (→ about).
- **Feature cards** ("Join the Playroom!"): 🎨 Creative Arts, 🎈 Party Time, 🌈 Daily Discovery.
- **CTA section**: "Ready for some magic?" with a *Book a Visit!* button (→ contact) and a placeholder illustration block.

### `about.html` — Our Story
- **Page header**: "Our Fun Mission!"
- **Story**: Founded by "Coach Joy" — started in a backyard with crayons and a dream.
- **Stats**: 5,000+ Happy Kids, 200+ Parties Hosted.
- **Team grid** ("Meet the Playmakers!"): Coach Joy (Founder & Fun Lead), Artist Andy (Creative Director), Party Pat (Events Wizard), Story Sue (Magic Teller).

### `activities.html` — What We Do
- **Page header**: "Fun Activities!"
- **4 activity cards** with category tags and age ranges:
  - 🎨 **Little Picassos** — Workshop, Ages 4–8 (messy art session).
  - 🎈 **Magical Birthdays** — Event, All Ages (party packages).
  - 🚀 **Space Explorers** — Creative Play, Ages 3–6 (storytelling/play).
  - 🎭 **Puppet Theater** — Workshop, Ages 5–10 (make & perform puppet shows).
- **Closing CTA**: "Want a custom fun day?" → contact.

### `contact.html` — Contact
- **Page header**: "Say Hello!"
- **Contact info**: Address (123 Rainbow Road, Adventure City), phone ((555) PLAY-FUN, Mon–Sat 9am–5pm), emails (hello@ / parties@kiddocreative.com).
- **Contact form** (`#playfulContactForm`): Your Name, Child's Name, Email, reason dropdown (Party / Workshop / Visit / Other), and a message textarea.

## Design System (`styles.css`)
- **Color palette** (CSS variables):
  - `--accent` `#FF6B6B` (coral red), `--secondary` `#4ECDC4` (teal), `--highlight` `#FFE66D` (yellow), `--background` `#F7FFF7` (off-white), `--text` `#1A535C` (dark teal).
- **Typography**: Poppins (weights 400–900), large clamped headings.
- **Components**: rounded **cards** with colored borders and hover lift/rotate; three **button** styles (`.btn-accent`, `.btn-secondary`, `.btn-highlight`) with bounce/press animations; sticky white header; dark footer with dashed divider.
- **Responsive**: `@media (max-width: 768px)` collapses the nav into a hamburger toggle; grids use `auto-fit` / `minmax` so they reflow on smaller screens.

## Interactivity (`script.js`)
Runs on `DOMContentLoaded`:
1. **Mobile nav toggle** — hamburger button toggles the `.active` class on the nav links.
2. **Playful button hover** — buttons scale up and rotate a random small angle on hover, reset on mouse-out.
3. **Contact form** — intercepts submit (`preventDefault`), shows a "Sending Magic…" state, then a success `alert` and resets the form. **No real backend** — nothing is actually sent.

## Notes & Limitations
- Pure demo site — **no server/backend**; the contact form only simulates submission via a JS `alert`.
- Several footer links are placeholders pointing to `#`: Gallery, Birthday Packages, Creative Blog, Safety Policy, FAQs.
- No images are used; visuals rely on emoji and CSS color blocks (illustrations are placeholder boxes).
- Copyright reads "© 2026 KiddoCreative Play Factory."
