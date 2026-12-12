# 𝑖𝑙𝑠𝑒𝑚𝑜 — Editorial Portfolio

A responsive bilingual React/Vite portfolio with GSAP + ScrollTrigger, Lenis smooth scrolling, dark/light themes, and AR/EN direction switching.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Project structure
- `src/App.jsx` — page composition, interactions, language/theme state, animation lifecycle
- `src/components/` — reusable project and section components
- `src/data/content.js` — bilingual copy, projects, and stack data
- `src/styles.css` — design tokens, responsive layout, RTL/LTR styling

## Portrait imagery
The two image areas are intentionally rendered as designed editorial artwork rather than broken image placeholders. Replace the `.portrait-placeholder` and `.workspace-art` inner content in `src/App.jsx` with `<img>` elements when approved portrait and workspace photography is available. No personal image was supplied with the brief.

## Notes
- No contact form, phone number, or email address is included.
- Project links open in a new tab with `noopener` protection.
- Footer attribution is rendered exactly as requested: `By : SWE 𝑖𝑙𝑠𝑒𝑚𝑜`.
- Font families are loaded from Google Fonts; self-host them before deployment if your deployment requires fully local assets.
