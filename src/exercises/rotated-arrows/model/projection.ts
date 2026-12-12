import type { Vec2, Vec3 } from './geometry';

export const camera = { distance: 3, focalLength: 180, center: [180, 130] as Vec2 };

export function project([x, y, z]: Vec3): Vec2 | null {
  const depth = camera.distance - z;
  if (depth <= 0.01) return null;
  return [camera.center[0] + camera.focalLength * x / depth, camera.center[1] - camera.focalLength * y / depth];
}
export function projectRequired(point: Vec3): Vec2 {
  const result = project(point);
  if (!result) throw new Error('Geometry crossed the camera plane');
  return result;
}
