# Ellipses in perspective

Route: `/ellipses-in-perspective`. The homepage lists this study with three projected circle previews. Its two Explore observations are Fig. 01 “Rotate a circle” and Fig. 02 “Move the circle.” The study focuses on a single projected circle, its axes, centers and construction square. Cylinders are covered in Study 03.

The page uses the shared Study shell and reading columns. StudyExplore provides its numbered figure, reset button, margin notes and navigation. Study-specific CSS covers the projected geometry and responsive control arrangement. The perspective center uses an open marker; the ellipse center uses a filled marker. The dashed major axis is teal and the minor axis is rust, with matching colored words in the side notes. Dark mode uses lighter versions of those colors. There is no separate legend. Colors follow the longest and shortest ellipse axes as the circle rotates. Equal projected diameters and their side-note labels use neutral ink. Equality is checked from the projected lengths with a relative tolerance of one millionth, rather than from rotation settings alone.

Explore 1 offers separate X and Y rotation controls and keeps the circle centered. Explore 2 introduces the horizontal-position slider to compare the ellipse’s openness as the rotated circle moves left and right. Five questions check the same visible relationships and give a session score.

The circle and its square use one pinhole projection. The shared `src/geometry/circleProjection.ts` implementation maps the unit circle plane to the drawing. The projected conic determines the exact geometric center and perpendicular axes. Positive X rotation brings the lower edge nearer. Positive Y rotation brings the right side nearer. Combined rotations apply X first, then fixed-world Y. Horizontal movement shifts the circle along X while keeping its Y position fixed. The drawing fits the circle and its square inside the viewport.

Named observation objects define each observation’s default layers and the availability of horizontal positioning. Camera, framing and control settings live in `settings.ts`. Both rotations and horizontal position initialize at zero, with a fixed viewing distance and camera. Inline show/hide buttons match Rotated arrows. Guided navigation chooses the relevant drawing layers while preserving all slider settings. Returning to Explore 1 centers the drawing while retaining the horizontal-position value for Explore 2. Reset restores both rotations, horizontal position and the initial layers for the current observation. The last observation has only back navigation.

Three reading notices cover symmetry and foreshortening, the two centers, and construction from tangent points. Axis definitions stay in the first side note rather than being repeated in Notice 01.

Source material: the user-supplied lesson on ellipses in perspective.

Explore 2 introduces openness through the horizontal-position interaction. Readers set X rotation to 0° and Y rotation to 45°, then move the circle from left to right, watching the ellipse become rounder and more open. With both rotations at 0°, horizontal movement keeps the circle round.
