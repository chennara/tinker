import type { Vec3 } from './geometry';

export function add(a: Vec3, b: Vec3): Vec3 { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
export function subtract(a: Vec3, b: Vec3): Vec3 { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
export function scale(a: Vec3, amount: number): Vec3 { return [a[0] * amount, a[1] * amount, a[2] * amount]; }
export function dot(a: Vec3, b: Vec3): number { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
export function cross(a: Vec3, b: Vec3): Vec3 { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
export function length(a: Vec3): number { return Math.hypot(...a); }

// Newell's method uses the whole polygon. The arrow profile is concave, so
// its first three vertices alone can give the opposite normal.
export function faceNormal(indices: readonly number[], points: readonly Vec3[]): Vec3 {
  let nx = 0, ny = 0, nz = 0;
  indices.forEach((index, i) => {
    const [x0, y0, z0] = points[index];
    const [x1, y1, z1] = points[indices[(i + 1) % indices.length]];
    nx += (y0 - y1) * (z0 + z1);
    ny += (z0 - z1) * (x0 + x1);
    nz += (x0 - x1) * (y0 + y1);
  });
  return [nx, ny, nz];
}

export function rotateX([x, y, z]: Vec3, degrees: number): Vec3 {
  const a = degrees * Math.PI / 180;
  return [x, y * Math.cos(a) - z * Math.sin(a), y * Math.sin(a) + z * Math.cos(a)];
}
export function rotateY([x, y, z]: Vec3, degrees: number): Vec3 {
  const a = degrees * Math.PI / 180;
  return [x * Math.cos(a) + z * Math.sin(a), y, -x * Math.sin(a) + z * Math.cos(a)];
}

// Apply Y first, then X, about fixed world axes.
export function orient(point: Vec3, x: number, y: number): Vec3 {
  return rotateY(rotateX(point, -y), x);
}
