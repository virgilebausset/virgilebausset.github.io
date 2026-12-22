# Virgile Bausset — Portfolio

Minimalist, high-performance static engineering portfolio built for **GitHub Pages**.

## Structure

- `index.html` — Semantic HTML5 layout with EN/FR support and project case-study modals
- `styles.css` — Carbon dark-mode design system (`#0A0A0C` / `#111114` / `#38BDF8`)
- `script.js` — Bilingual EN/FR toggle, interactive hydrofoil AoA schematic, modal dossiers, copy-to-clipboard
- `assets/` — Project visuals and CV PDF
- `.nojekyll` — Disables Jekyll processing on GitHub Pages for fast static serving

## Swapping in Your Photos & Renders

Search `index.html` for `<!-- REPLACE WITH YOUR` to drop in your own assets:
1. `assets/profile.jpg` — Square profile photo
2. `assets/catia-spring-vehicle.png` — CATIA V5 3D render of the spiral-spring vehicle (16:9)
3. `assets/sailing-wingfoil.jpg` — Wingfoil or Nacra 15 action photo (16:9)
4. `assets/endurance-marathon.jpg` — Marathon or triathlon photo (16:9)
5. Update the LinkedIn `href` placeholder in `index.html`

## Local Preview

```bash
python3 -m http.server 8080
```
Open `http://localhost:8080`.
