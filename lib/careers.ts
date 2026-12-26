/** Talent pool roles and software (owner 2026-12-26). One list for the page cards, the form dropdown and the API check. */
export const TALENT_ROLES = [
  { role: "2D animators", detail: "Character animation and motion graphics." },
  { role: "Rigged character animators", detail: "Moho, Toon Boom Harmony or Adobe Animate." },
  { role: "Character riggers", detail: "Moho or Toon Boom Harmony." },
  { role: "Anime and frame-by-frame animators", detail: "Hand-drawn, frame-by-frame work." },
  { role: "Illustrators and storyboard artists", detail: "Characters, scenes and boards." },
  { role: "Scriptwriters for explainer videos", detail: "Clear, short scripts that explain a product." },
  { role: "AI video artists", detail: "AI scenes, characters and edits." },
  { role: "Voice-over artists", detail: "Clear, natural reads." },
  { role: "Sound designers", detail: "Sound effects, mixing and music edits." },
] as const;

export const TALENT_SOFTWARE = ["After Effects", "Moho", "Toon Boom Harmony", "Adobe Animate", "Blender", "Other"] as const;

export const TALENT_NOTE_MAX = 500;
export const TALENT_SUCCESS = "Thanks! We review every application and will reach out when a project fits.";
