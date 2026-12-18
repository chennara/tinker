import { camera } from './projection';
import { orient } from './transforms';
import type { Vec2, Vec3 } from './geometry';

export type VanishingPoint = { kind: 'finite'; point: Vec2 } | { kind: 'infinite'; direction: Vec2 };

export function vanishingPoint(localDirection: Vec3, x: number, y: number): VanishingPoint {
  // Apply rotations to a direction without translation, then take the projective limit.
  const [dx, dy, dz] = orient(localDirection, x, y);
  if (Math.abs(dz) < 1e-8) return { kind: 'infinite', direction: [dx, -dy] };
  return { kind: 'finite', point: [camera.center[0] - camera.focalLength * dx / dz, camera.center[1] + camera.focalLength * dy / dz] };
}
