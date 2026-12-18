export interface Point { x: number; y: number }
export type Vec3 = readonly [number, number, number];
export interface PerspectiveCamera { focalLength: number; center: Point }
export interface Ellipse { center: Point; major: number; minor: number; angle: number }
export interface CircleProjection {
  project: (u: number, v: number) => Point;
  perspectiveCenter: Point;
  readonly ellipse: Ellipse | null;
}
type Homography = readonly [number, number, number, number, number, number, number, number, number];

// The inverse plane transform maps the unit circle to a quadratic conic.
// A singular transform is an edge-on circle, which has no ellipse axes.
function ellipseFromHomography(h: Homography, origin: Point): Ellipse | null {
  const [a, b, c, d, e, f, g, j, k] = h;
  const inv = [
    e * k - f * j, c * j - b * k, b * f - c * e,
    f * g - d * k, a * k - c * g, c * d - a * f,
    d * j - e * g, b * g - a * j, a * e - b * d,
  ];
  if (Math.abs(a * inv[0] + b * inv[3] + c * inv[6]) < 1e-8) return null;
  const q = (i: number, n: number) => inv[i] * inv[n] + inv[i + 3] * inv[n + 3] - inv[i + 6] * inv[n + 6];
  const A = q(0, 0), B = q(0, 1), C = q(1, 1), D = q(0, 2), E = q(1, 2), F = q(2, 2);
  const det = A * C - B * B;
  const x = (B * E - C * D) / det, y = (B * D - A * E) / det;
  const level = -(A * x * x + 2 * B * x * y + C * y * y + 2 * D * x + 2 * E * y + F);
  const root = Math.hypot(A - C, 2 * B);
  return {
    center: { x: origin.x + x, y: origin.y + y },
    major: Math.sqrt(level / ((A + C - root) / 2)),
    minor: Math.sqrt(level / ((A + C + root) / 2)),
    angle: Math.abs(A - C) + Math.abs(B) < 1e-8 ? 0 : Math.atan2(2 * B, A - C) / 2 + Math.PI / 2,
  };
}

/** Project a circle whose center and two radius vectors are expressed relative
 * to a camera looking along +Z, with positive world Y pointing upward.
 * Ellipse analysis is deferred until a caller needs its center or axes.
 */
export function projectCirclePlane(center: Vec3, u: Vec3, v: Vec3, camera: PerspectiveCamera): CircleProjection {
  const focal = camera.focalLength;
  const h: Homography = [focal * u[0], focal * v[0], focal * center[0],
    -focal * u[1], -focal * v[1], -focal * center[1], u[2], v[2], center[2]];
  const [a, b, c, d, e, f, g, j, k] = h;
  const project = (u: number, v: number): Point => ({
    x: camera.center.x + (a * u + b * v + c) / (g * u + j * v + k),
    y: camera.center.y + (d * u + e * v + f) / (g * u + j * v + k),
  });
  let ellipse: Ellipse | null | undefined;
  return {
    project,
    perspectiveCenter: project(0, 0),
    get ellipse() {
      if (ellipse === undefined) ellipse = ellipseFromHomography(h, camera.center);
      return ellipse;
    },
  };
}
