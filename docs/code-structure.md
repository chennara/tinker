# Code structure

## Study registration

`src/studies/registry.ts` is the catalogue and route registry. Each entry supplies its page component, preview component, canonical route, route aliases and homepage copy. `App` creates the study routes and redirects from those entries. `StudyCard` renders the thumbnail and title links while leaving the description selectable.

To add a study, implement its page and preview, add one registry entry, and document it in `docs/studies/`. The homepage and router do not need study-specific conditions.

## Shared study components

`src/components/study/Study.tsx` provides the page shell and introduction. `StudyExplore` provides the numbered figure, optional reset button, explanatory margin, control slot and observation navigation. Each study retains its own controls and interaction state.

Observations use named fields for a stable ID, drawing mode, figure title, explanation, drawing task and reset visibility. Study-specific settings extend that type, such as Study 02’s default construction layers and Study 03’s optional far arcs. Drawing choices depend on the observation’s mode rather than its position in the sequence.

`StudyExplore` preserves each study’s navigation conventions. Study 02 omits Next on its final observation and focuses Back when that observation opens. Study 03 keeps a disabled Next button and focuses the explanatory heading after navigation. Their shared responsive layout lives in `StudyExplore.module.css`.

`StudyPractice` supplies the common practice box. Study 02’s `StudyQuiz` and Study 03’s paper exercises provide different contents inside that same wrapper.

`StudyNavigation` follows the page's final section and uses registry order for the next destination. The final study links back to the catalogue. It stays right-aligned inside the content column at every screen size. Accessible labels name the next study. Following a link starts the destination at the top, and `Study` focuses its heading when it opens. The route wrapper supplies the bottom page spacing after this navigation.

## Circle projection

`src/geometry/circleProjection.ts` projects a circular plane from its center and two radius vectors. Coordinates are relative to a camera looking along positive Z, with positive world Y pointing upward. A camera specifies focal length and the drawing origin.

The returned projection maps local circle coordinates to points on the page and locates the projected circle center. Its ellipse center and perpendicular axes are calculated and cached only if a caller reads `ellipse`. A circular plane passing through the camera returns `null` for that analysis and still projects to a line.

Study 02 adapts its downward local V direction and exposes its existing flat projection API. Study 03 uses the same shared projection for its cylinder sections but does not request ellipse analysis while drawing. Its cylinder tangency and arc construction remain local to the study.

## Drawing settings

Each circle study has a `settings.ts` module for camera presets, figure dimensions, preview framing, control limits and scene dimensions. Study 03 derives both horizon endpoints from the same center, eye width and icon gap, keeping the visible line balanced around the cylinder. Its thumbnail and main figure reuse the same horizon and cylinder rendering.

## Verification

Run `npm run check` for geometry tests, TypeScript checking and a production build. Geometry tests cover circle axes, edge-on projection, tangency, cylinder curvature, spacing and viewport bounds. Browser checks cover observation navigation, reset and layer defaults, route aliases, catalogue links, text selection and responsive layout.
