# Visual design

Tinker should feel like a calm, printed study guide. Use a clear editorial hierarchy, generous whitespace, readable paragraphs and drawings that sit naturally beside their explanations. Each study can arrange its workspace to suit the idea it teaches while sharing the same visual language.

Rotated arrows is the visual baseline for every study. Reuse its heading scale, numbered paper figures, notebook margin rules, small margin notes, sliders and inline text controls. Follow its open reading layout for explanations and practice instead of introducing bordered panels or a separate interface style.

## Shared palette

Use warm near-white page paper, pale grey drawing surfaces, charcoal text and neutral diagram shading. A thin notebook-red rule can connect a drawing to nearby notes. Keep other dividers sparse and let spacing organize the page. Use color to clarify a drawing, not as decoration.

| Role | Token | Value |
| --- | --- | --- |
| Page paper | `--paper` | `#faf9f6` |
| Drawing surface | `--sheet` | `#f0f0ec` |
| Notebook margin rule | `--notebook-margin` | `#c98d88` |
| Main ink | `--ink` | `#292929` |
| Secondary text | `--ink-soft` | `#626262` |
| Rules | `--faint` | `#d8d8d5` |
| Soft surface | `--wash` | `#efefec` |
| Interactive ink | `--accent` | `#484848` |
| Drawing outlines | `--drawing-ink` | `#626262` |
| Construction lines | `--guide-ink` | `#9a9a9a` |
| Receding guides | `--guide-faint` | `#bcbcbc` |
| Light face | `--face-light` | `#e9e9e9` |
| Front face | `--face-front` | `#dedede` |
| Mid-tone face | `--face-mid` | `#cacaca` |
| Darker face | `--face-back` | `#bcbcbc` |
| Side face | `--face-side` | `#b7b7b7` |
| Dark face | `--face-dark` | `#a2a2a2` |

Shared values live in `src/styles/global.css`. Components should use the tokens rather than repeat palette values. Add local tokens only when a study needs a visual distinction the shared palette cannot express.

Dark mode uses charcoal paper, softer light ink and retuned diagram shading through the same shared tokens. An unboxed 16px sun/moon button sits in the right gutter beside the header, mirroring the back control's 24px offset from the content column. At widths of 1360px and below, bring it inside the header beside About, just as the back control returns inside the page. Keep a clear keyboard focus indicator. Start with the system preference and remember an explicit choice. Ease theme colors over 180ms, without movement or overlays. Skip the fade for reduced motion and on initial load.

## Type and page structure

Use Averia Serif Libre for display headings and Georgia for prose, captions and emphasis. Keep the type system small and consistent. Use numbered figures and short labels when they help readers connect text to a drawing.

Browlines use the display font in sentence case with natural letter spacing. Use the shared `--browline-type` token for page labels, study kickers and numbered notice labels.

Place explanations close to the drawing they describe. A narrow note column can sit beside a large workspace on wide screens. On small screens, keep the same relationship by placing notes near the relevant drawing. Let the workspace remain prominent and keep controls close to the interaction they change.

Use whitespace to separate ideas. Keep related paragraphs together and use larger gaps for a new subject or figure. Align notes consistently with their drawing instead of positioning each one by eye.

Keep the Tinker mark and navigation together in the page's content column, on the same paper background without a separator. The mark is a single unfilled tilted plane, shared by the header and favicon. Header and page content share a 1280px maximum width and the `--page-gutter` spacing. All pages use `--page-bottom` for generous space after the last content. Navigation uses a quiet underline for the current page, hover and keyboard focus.

## Drawings and controls

Place technical drawings on a distinct, quiet surface so their edges remain easy to read. Keep construction lines visually secondary to the main form. Highlighting, focus states and control states should be clear without adding decorative interface elements. Controls should use the shared type, ink and focus styles.

Drawing exercises and quizzes share the quiet practice box in `src/components/study/StudyPractice.tsx` and its CSS module. Reuse its wash background, spacing, heading scale and numbered label.

Guided observations share `src/components/study/StudyExplore.tsx` and its CSS module for figure headings, reset placement, margin notes and responsive navigation. Studies provide their own diagrams and controls through its slots.

Numbered drawing surfaces use `StudyFigure`. Sliders, layer toggles and inline buttons use the shared controls in `src/components/controls/`, with component styles kept alongside their owners. Use CSS Modules for study-specific styling and avoid drawing IDs as CSS selectors.

Each study may choose its own diagram scale, workspace arrangement and useful controls. Keep the shared page shell, typography, palette roles and calm editorial rhythm consistent across studies.

## Homepage

Present the available studies as an open catalogue. Use a thumbnail drawn from the actual study where practical, with a descriptive title and concise explanation. Link both the thumbnail and title, and keep the description as selectable text. Hovering or focusing the thumbnail underlines its study title. Thumbnail links have an accessible name and a visible keyboard focus indicator. Let the catalogue grow only as studies are added. Keep the page clear and intentional at any collection size.
