# Design system

SentinelAI uses editorial alignment, restrained contrast and a consistent four-point spacing base. The observation mark consists of two offset corner frames and a diagonal sight line. It is original and does not use shields or AI motifs. The favicon has a dark backing for browser-tab contrast; the two logo SVG variants support neutral light and dark contexts.

Color provenance: IBM Design Language directly lists Gray 100 #161616, Gray 90 #262626, Gray 80 #393939, Gray 70 #525252, Gray 10 #F4F4F4, Gray 30 #C6C6C6, Gray 40 #A8A8A8, Blue 30 #A6C8FF and Blue 20 #D0E2FF. Those values form the Obsidian canvas, surfaces, boundaries, text and sparse interaction accent. IBM's source is https://www.ibm.com/design/language/color/. This is a palette adaptation, not IBM branding or endorsement.

Porcelain values come from the project brief: #F7F3F2 canvas, #FFFFFF surface, #E5E0DF raised surface, #171414 text, #565151 supporting text and #002D9C accent. The border is darkened from #CAC5C4 to #8E8988 and muted text from #726E6E to #666262 for clearer controls and small metadata. Semantic values in tokens.css are SentinelAI adaptations. Critical is red, High copper, Medium amber, Low blue, Healthy green and Unknown neutral. Every severity also has a textual name. Color never establishes that an attack occurred.

Read colors in context, consistent with Albers's emphasis on relationships: https://www.albersfoundation.org/alberses/teaching/interaction-of-color. Grid alignment draws conceptual inspiration from Josef Muller-Brockmann's book, verified through its publisher: https://niggli.ch/en/products/rastersysteme-fur-die-visuelle-gestaltung. Neither book is the source of custom hex values. Pentagram's portfolio at https://www.pentagram.com/ informed attention to identity and composition, not copied assets.

IBM Plex Sans 400/500/600 supports UI hierarchy; IBM Plex Mono 400 is reserved for identifiers. Fontsource packages bundle fonts locally. Font licenses are preserved in THIRD_PARTY_NOTICES.md and docs/licenses. Use 4, 8, 12, 16, 24, 32 and 48px spacing; 4-6px radii; thin dividers; minimal shadow. The overview's large plot and narrow severity distribution create intentional asymmetry. Investigation separates evidence from chronology.

Change themes in frontend/src/styles/tokens.css, not individual components. Tailwind maps canvas, surface, content and accent to the same variables. index.css owns responsive layout and component classes. Chart strokes and tooltip surfaces read CSS variables. To add a semantic category, update token values, Badge mapping, fixture enums, API schemas and DB constraints together. Verify text contrast against every actual surface and test keyboard focus. The contrast report records measured token pairs; it is not a complete WCAG conformance audit.

Avoid promotional copy, real-world detection claims, default framework logos, gradients, glowing decoration and fabricated metrics. All monitoring fixtures have a persistent Demo data label. Privacy and Terms are draft pages, not claims of legal compliance.

