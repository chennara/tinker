# Ellipses in perspective

Route: `/ellipses-in-perspective`. The homepage lists this study with three projected circle previews. Its three Explore observations share one viewer: Fig. 01 “Turn a circle,” Fig. 02 “One circle, two centers” and Fig. 03 “Move the circle.” The study focuses on a single projected circle, its axes, centers and construction square. Cylinders are covered in Study 03.

The page uses the shared Study shell and reading columns. StudyExplore provides its numbered figure, reset button, margin notes and navigation. Each observation introduces one relationship:

1. Turn a circle with a single “Rotate the circle” slider. Construction, centers and axes are hidden so the change in shape is the focus.
2. Compare the perspective center with the ellipse center. Both X and Y rotations start at 0°, with the circle face-on and the centers together. Its square, diagonals and center markers are visible. Trying each rotation separately shows how the centers separate vertically or horizontally. Axes and tangent guides stay hidden.
3. Move the tilted circle horizontally. The starting view uses X rotation 0°, Y rotation 45° and horizontal position −1.2 units. Moving from left to right makes the ellipse more open. Both rotation controls are available for further exploration. Axes are an optional overlay, with their definitions shown only when enabled.

The perspective center uses an open marker; the ellipse center uses a filled marker. The third observation also shows tangent points and projected diameters when construction is visible. Its optional dashed major axis is teal and the minor axis is rust, with matching colored words in the side note. Dark mode uses lighter versions of those colors. Colors follow the longest and shortest ellipse axes as the circle rotates. Equal projected diameters and their side-note labels use neutral ink. Equality is checked from the projected lengths with a relative tolerance of one millionth, rather than from rotation settings alone.

The circle and its square use one pinhole projection. The shared `src/geometry/circleProjection.ts` implementation maps the unit circle plane to the drawing. The projected conic determines the exact geometric center and perpendicular axes. Positive X rotation brings the lower edge nearer. Positive Y rotation brings the right side nearer. Combined rotations apply X first, then fixed-world Y. Horizontal movement shifts the circle along X while keeping its Y position fixed. The drawing fits the circle and its square inside the viewport.

Named observation objects define each observation’s starting pose, default layers and the availability of horizontal positioning. Camera, framing and control settings live in `settings.ts`. Navigation and Reset view restore the relevant observation’s starting pose and layers. Construction, center markers and axes have independent visibility. The explanatory heading receives focus after navigation. The final observation has only back navigation.

Explore 2 and 3 label their rotation sliders “Rotate around X” and “Rotate around Y.” Explore 3 labels horizontal positioning “Move left or right.”

Three reading notices cover symmetry and foreshortening, the two centers, and construction from tangent points. The perspective center is where the original circle’s real center appears. The ellipse center is the geometric middle of the two-dimensional oval, where its perpendicular axes cross.

Practice uses five text-only questions about the centers, axes, perspective and tangent points. Each answer gives a short explanation. The quiz gives a session score, and retrying resets the questions and score.

Source material: the user-supplied lesson on ellipses in perspective.

With both rotations at 0°, horizontal movement keeps the circle round.
