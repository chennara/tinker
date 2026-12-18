# Ellipses and cross-contours

Route: `/ellipses-and-cross-contours`. Study 03 appears on the homepage with a preview of a vertical cylinder crossing eye level. The thumbnail shares the study’s SVG eye icon on its horizon line and shows dashed far arcs. Both drawings align the eye with the horizon and leave a small gap immediately to its right before the dashed line begins. The line extends equally on either side of the cylinder.

This study develops the cylinder portions of the user-supplied lesson “Perspective Study — Ellipses and Cross-Contour Curvature.” It focuses on cross-contour curvature, eye level and foreshortening in perspective projection. Circle construction, ellipse centers and the introduction of openness belong to Study 02. The introduction defines cross-contour lines as lines wrapping around a form to describe its surface. Reader-facing copy uses “cross-contour lines,” “curves” or “circular sections” to distinguish the surface lines from the cylinder itself.

Two named observation objects configure the shared StudyExplore figure, reset visibility, margin notes and navigation. The study keeps its own controls and drawing practice:

1. Fig. 01, “Above and below eye level,” shows a vertical cylinder with nine equally spaced horizontal cross-sections. Eye level stays fixed at the middle ring, with four rings above it and four below it. A moderate camera distance keeps the curvature reversal visible without exaggerating the near arcs. The focal length preserves the cylinder’s width on the page. Near arcs use stronger strokes than the silhouette generators, which remain vertical.
2. Fig. 02, “Into depth,” shows a cylinder extending away from the viewer with nine equally spaced circular sections perpendicular to its length. A direction control changes its foreshortening. Its tangent silhouettes converge, and ring size and spacing compress into depth.

The vertical cylinder has extra height, with camera distance and focal length chosen to preserve its width and gentle end-ring curvature. Scene dimensions, camera presets, control limits and drawing frames live in `settings.ts`. Horizon endpoints are derived symmetrically from the cylinder’s drawing center, the eye width and the gap beside the icon.

Each observation starts with the dashed cylinder-direction line visible. The first observation starts with faint dashed far arcs visible and lets readers hide them. The second observation always shows full rings, with dashed far arcs and no far-arcs toggle. Navigation preserves control values. Reset appears only in the second observation and restores those initial layer settings and control values without changing the observation. Moving between observations focuses the explanatory heading for keyboard and screen-reader users. The SVGs have distinct accessible titles and descriptions, and all controls use native buttons and labelled range inputs. An SVG eye icon labels the horizon in the first observation. The drawings have no legend.

The geometry uses the shared `src/geometry/circleProjection.ts` implementation with one pinhole camera for each drawing. Ellipse analysis is deferred and is not requested by the cylinder renderer. Each circular section projects from its own 3D plane. Cylinder silhouettes and near-arc endpoints come from camera tangency to the circular surface. Far arcs are dashed teaching construction through the surface.

Two reading notes explain curvature reversal, cylinder silhouettes and the compression of ring spacing. A “Drawing practice / 01” box titled “Try it on paper” contains two exercises covering the vertical and foreshortened cylinders. It uses the shared StudyPractice component in `src/components/study/`, which also provides the practice-box layout for Study 02’s quiz. Study 03 has no quiz.

Geometry tests verify the projected circular sections, curvature reversal, edge-on degeneracy, straight tangent silhouettes, foreshortened spacing and drawing bounds at all control extremes.
