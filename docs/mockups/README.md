# Approved mockups (design reference)

These are the source files of the owner's design canvas. Treat them as the visual spec. Rebuild them as real
Next.js components; do not ship these files.

- **`Main.dc.html` is the approved direction (v4, light).** Match its structure, spacing, colors and interactions.
- `AnimePage`, `Pricing`, `CaseStudy`, `Mobile`, `QuoteForm` are still in the older dark style. Use them for
  **section content and order only**, and restyle them to the light v4 palette in `docs/DESIGN.md`.
- Image references like `/_blob/<id>` map to `images/`:
  - `7c925923…` → `anime-fight.jpg`
  - `dcb06ac9…` → `anime-warrior.jpg`
  - `3f25d96c…` → `anime-driving.jpg`
  - `34459e4a…` → `explainer-bitzer.jpg`
  - `98e27ebf…` → `explainer-education.jpg`
  - `d81e431e…` → `logo-white.png`
  - `089a0968…` → `logo-ink.png`
- These images are low-resolution screen grabs, used only for layout. **Use the full-quality originals** from `wp-export/uploads/`
  or `~/Desktop/port1–3`, and video loops for hero tiles.
- Bracketed text (`[CLIENT]`, `[0]`, `[price]`, `[US phone]`) is a placeholder. Ask the owner for real values; never invent them.
