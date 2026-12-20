# Code structure

## Study registration

`src/studies/registry.ts` is the catalogue and route registry. Each entry supplies its page component, preview component, canonical route, route aliases and homepage copy. `App` creates the study routes and redirects from those entries. `StudyCard` renders the thumbnail and title links while leaving the description selectable.

To add a study, implement its page and preview, add one registry entry, and document it in `docs/studies/`. The homepage and router do not need study-specific conditions.

## Shared study components

`src/components/study/Study.tsx` provides the page shell and introduction. `StudyExplore` provides the numbered figure, optional reset button, explanatory margin, control slot and observation navigation. Each study retains its own controls and interaction state.

Observations use named fields for a stable ID, drawing mode, figure title, explanation, drawing task and reset visibility. Study-specific settings extend that type, such as Study 02’s default construction layers and Study 03’s optional far arcs. Drawing choices depend on the observation’s mode rather than its position in the sequence.

`StudyExplore` preserves each study’s navigation conventions. Study 02 omits Next on its final observation and focuses Back when that observation opens. Study 03 keeps a disabled Next button and focuses the explanatory heading after navigation. Their shared responsive layout lives in `StudyExplore.module.css`.

`StudyPractice` supplies the common practice box. Study 02’s `StudyQuiz` and Study 03’s paper exercises provide different contents inside that same wrapper.

`StudyFigure` owns the numbered paper surface, heading and optional reset action. Both guided observations and the arrow study compose it with their own drawings. Its styles live alongside the component rather than in the page shell stylesheet.

Shared controls live in `src/components/controls/`. `RangeControl` provides a unique input ID, an associated label and output, numeric change events and a formatter used for both the displayed value and `aria-valuetext`. `VisibilityToggle` uses `aria-pressed` to indicate that its layer is visible. `TextButton` owns the common inline button appearance, and `ControlGroup.module.css` supplies slider grouping and compact visibility text.

Each study keeps its own observation and reset state. The arrow study’s local `useArrowVisibility` hook shares the grid and playground rule that at least one of the arrow and its construction box must remain visible. Those two views have independent hook instances.

Study-specific styles use CSS Modules. The ellipse module supplies its axis colors to the prose and drawing, with a scoped dark-mode override; shared palette tokens remain in `global.css`.

`StudyNavigation` follows the page's final section and uses registry order for the next destination. The final study links back to the catalogue. It stays right-aligned inside the content column at every screen size. Accessible labels name the next study. Following a link starts the destination at the top, and `Study` focuses its heading when it opens. The route wrapper supplies the bottom page spacing after this navigation.

`BackButton` uses BrowserRouter’s history index to return to a previous in-app entry. On a direct visit, including a replaced route alias, index zero falls back to the catalogue instead of leaving the app or doing nothing.

## Circle projection

`src/geometry/circleProjection.ts` projects a circular plane from its center and two radius vectors. Coordinates are relative to a camera looking along positive Z, with positive world Y pointing upward. A camera specifies focal length and the drawing origin.

The returned projection maps local circle coordinates to points on the page and locates the projected circle center. Its ellipse center and perpendicular axes are calculated and cached only if a caller reads `ellipse`. A circular plane passing through the camera returns `null` for that analysis and still projects to a line.

Study 02 adapts its downward local V direction and exposes its existing flat projection API. Study 03 uses the same shared projection for its cylinder sections but does not request ellipse analysis while drawing. Its cylinder tangency and arc construction remain local to the study.

## Drawing settings

Each circle study has a `settings.ts` module for camera presets, figure dimensions, preview framing, control limits and scene dimensions. Study 03 derives both horizon endpoints from the same center, eye width and icon gap, keeping the visible line balanced around the cylinder. Its thumbnail and main figure reuse the same horizon and cylinder rendering.

## Verification

Run `npm run check` for geometry and interaction tests, TypeScript checking and a production build. Geometry tests cover circle axes, edge-on projection, tangency, cylinder curvature, spacing and viewport bounds. React Testing Library tests run in jsdom and cover observation navigation and focus, reset and layer defaults, arrow visibility, quiz scoring and retry, theme preferences, route aliases, catalogue links and direct-entry Back behavior. Visual browser checks remain necessary for text selection, theme colors and responsive layout.
