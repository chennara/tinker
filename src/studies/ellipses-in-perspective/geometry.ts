export interface Point {
  x: number;
  y: number;
}
export interface Projection {
  project: (u: number, v: number) => Point;
  center: Point;
  perspectiveCenter: Point;
  major: number;
  minor: number;
  angle: number;
}

/** Project a unit circle and its square with one pinhole camera.
 * Positive Y rotation brings the circle's right side nearer.
 * Horizontal position shifts the circle along X without changing its height.
 */
export function projectCircle(rotationY: number, distance: number, horizontalPosition: number, end = 0): Projection {
  const radians = (rotationY * Math.PI) / 180;
  const c = Math.cos(radians);
  const s = Math.sin(radians);
  const f = 580;
  const depth = distance + end * c;
  // Homography from the rotated and horizontally shifted circle plane to screen coordinates.
  const h = [f * c, 0, f * (horizontalPosition + end * s), 0, f, 0, -s, 0, depth];
  const [a = 0, b = 0, c0 = 0, d = 0, e = 0, f0 = 0, g = 0, j = 0, k = 0] = h;
  // Adjugate suffices: homogeneous scale cancels in the conic.
  const inv = [
    e * k - f0 * j,
    c0 * j - b * k,
    b * f0 - c0 * e,
    f0 * g - d * k,
    a * k - c0 * g,
    c0 * d - a * f0,
    d * j - e * g,
    b * g - a * j,
    a * e - b * d,
  ];
  const q = (i: number, n: number): number => inv[i]! * inv[n]! + inv[i + 3]! * inv[n + 3]! - inv[i + 6]! * inv[n + 6]!;
  const A = q(0, 0),
    B = q(0, 1),
    C = q(1, 1),
    D = q(0, 2),
    E = q(1, 2),
    F = q(2, 2);
  const det = A * C - B * B;
  const x = (B * E - C * D) / det;
  const y = (B * D - A * E) / det;
  const level = -(A * x * x + 2 * B * x * y + C * y * y + 2 * D * x + 2 * E * y + F);
  const root = Math.hypot(A - C, 2 * B);
  const low = (A + C - root) / 2;
  const high = (A + C + root) / 2;
  const angle = Math.abs(A - C) + Math.abs(B) < 1e-8 ? 0 : Math.atan2(2 * B, A - C) / 2 + Math.PI / 2;
  const project = (u: number, v: number): Point => ({
    x: 450 + (f * (c * u + horizontalPosition + end * s)) / (depth - s * u),
    y: 270 + (f * v) / (depth - s * u),
  });
  return {
    project,
    center: { x: 450 + x, y: 270 + y },
    perspectiveCenter: project(0, 0),
    major: Math.sqrt(level / low),
    minor: Math.sqrt(level / high),
    angle,
  };
}
