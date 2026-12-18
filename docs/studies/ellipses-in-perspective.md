# Ellipses in perspective

Route: `/ellipses-in-perspective`. The homepage lists this study with three projected circle previews. Each Explore observation has its own figure number and action title: Fig. 01 “Rotate a circle,” Fig. 02 “Move the circle” and Fig. 03 “Construct a cylinder.”

The page uses the shared Study shell and reading columns. StudyExplore provides its numbered figure, reset button, margin notes and navigation. Study-specific CSS covers the projected geometry and responsive control arrangement. The perspective center uses an open marker; the ellipse center uses a filled marker, with its axes shown as dashed lines.

Readers explore how the perspective center of an original circle differs from the geometric center of its ellipse. Three guided observations cover the two centers, how the ellipse changes as the circle rotates and moves horizontally, and a right circular cylinder. Separate rotation and horizontal-position sliders let readers explore those changes independently. Six questions check the same visible relationships and give a session score.

The circle and its square use one pinhole projection. The shared `src/geometry/circleProjection.ts` implementation maps the unit circle plane to the drawing. The projected conic determines the exact geometric center and perpendicular axes. Positive Y rotation brings the right side nearer. Horizontal movement shifts the circle along X while keeping its Y position fixed. The drawing fits all allowed control settings inside its viewport.

The cylinder uses two parallel circular planes joined along their common perpendicular. Its side generators are computed from camera tangency. Rear edges are shown through the form for study. The dashed longitudinal axis connects the perspective centers, which can differ from ellipse centers.

Named observation objects define each drawing mode and its default layers. Camera, framing and control settings live in `settings.ts`. The study keeps separate rotation and horizontal-position sliders, both initialized at zero, with a fixed viewing distance and camera. Rotation turns the circle about Y. Inline show/hide buttons match Rotated arrows. The final observation introduces the cylinder without an extra mode control. Guided navigation chooses the relevant drawing layers while preserving both slider settings. Reset restores the initial positions and layers for the current observation. Four short notices cover shape and symmetry, the two centers, construction from tangent points and cylinder form. The drawing has no legend. The last observation has only back navigation.

Source material: the user supplied lesson “Ellipses in perspective: from circles to cylinders.” Its optional demonstration ideas inform the study design.

The introduction frames the circle, ellipse, square and cylinder. The guided observations then focus on the center markers and how the ellipse changes as the circle rotates and moves horizontally. Explore 2, “Move the circle across,” introduces openness through the horizontal-position interaction. Readers set rotation to 45° and move the circle from left to right, watching the ellipse become rounder and more open. The explanation also notes that at 0° rotation horizontal movement keeps the circle round. Notice 01 covers axes and symmetry without a separate openness definition.
