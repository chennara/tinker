# Visual design

Tinker should feel like a calm, printed study guide. Use a clear editorial hierarchy, generous whitespace, readable paragraphs and drawings that sit naturally beside their explanations. Each exercise can arrange its workspace to suit the idea it teaches while sharing the same visual language.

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

Shared values live in `src/styles/global.css`. Components should use the tokens rather than repeat palette values. Add local tokens only when an exercise needs a visual distinction the shared palette cannot express.

## Type and page structure

Use Averia Serif Libre for display headings and Georgia for prose, captions and emphasis. Keep the type system small and consistent. Use numbered figures and short labels when they help readers connect text to a drawing.

Place explanations close to the drawing they describe. A narrow note column can sit beside a large workspace on wide screens. On small screens, keep the same relationship by placing notes near the relevant drawing. Let the workspace remain prominent and keep controls close to the interaction they change.

Use whitespace to separate ideas. Keep related paragraphs together and use larger gaps for a new subject or figure. Align notes consistently with their drawing instead of positioning each one by eye.

## Drawings and controls

Place technical drawings on a distinct, quiet surface so their edges remain easy to read. Keep construction lines visually secondary to the main form. Highlighting, focus states and control states should be clear without adding decorative interface elements. Controls should use the shared type, ink and focus styles.

Each exercise may choose its own diagram scale, workspace arrangement and useful controls. Keep the shared page shell, typography, palette roles and calm editorial rhythm consistent across exercises.

## Homepage

Present the available exercises as an open catalogue. Use a thumbnail drawn from the actual exercise where practical, with a descriptive title and concise explanation. Let the catalogue grow only as exercises are added. Keep the page clear and intentional at any collection size.
