# Visual system

- Editorial hero: 34% introduction, 40% portrait, 26% professional summary. Mirror the layout for Persian, never the photograph. The knot is a missing-file fallback only.
- Use the authorized seated photo with natural colors. The 1980×2464 transparent WebP keeps the full MacBook, backrest and both chair arms. Use `contain` in the 45:56 hero slot. Keep the blue gradient behind the subject, tiles away from the face, and the lower 8% fade below the laptop. No facial retouching, tint, generation or circular clipping. Preserve responsive sources, eager loading and reserved space.
- Tokens in `src/styles/site.css`: ink `#0c162c`, action `#1d57ee`, muted `#516079`, line `#dfe7f4`. White surfaces, a faint grid and diffused blue light. Restrict translucent effects to the icon tiles.
- Local variable Inter and Vazirmatn, 1.75 body leading. Tight English headline tracking; normal Persian shaping. Use logical margins. Keep heading order semantic.
- Desktop width 88% up to 1360px. At 920px the summary wraps and navigation collapses; at 620px the layout stacks and centers. Use 4px spacing increments, 12–22px radii and visible keyboard focus.
- Primary controls are blue, header contact is ink, secondary links use accessible blue. Preserve large touch areas. Motion is decorative, brief and disabled under reduced motion.
