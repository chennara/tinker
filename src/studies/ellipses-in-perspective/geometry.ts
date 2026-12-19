import { projectCirclePlane, type Point, type Vec3 } from '../../geometry/circleProjection';
import { ellipseCamera } from './settings';
export type { Point } from '../../geometry/circleProjection';

export interface Projection {
  project: (u: number, v: number) => Point;
  center: Point;
  perspectiveCenter: Point;
  major: number;
  minor: number;
  angle: number;
}

export function hasDistinctAxes({ major, minor }: Pick<Projection, 'major' | 'minor'>): boolean {
  return minor > 0 && major - minor > major * 1e-6;
}

interface CirclePose {
  rotationX?: number;
  rotationY: number;
  distance: number;
  horizontalPosition: number;
}

/** Rotate about X first, then the fixed Y axis. Positive X rotation brings
 * the lower edge nearer; positive Y brings the right edge nearer.
 * This study's local V points down the page.
 */
export function projectCircle({ rotationX = 0, rotationY, distance, horizontalPosition }: CirclePose): Projection {
  const x = rotationX * Math.PI / 180, y = rotationY * Math.PI / 180;
  const cx = Math.cos(x), sx = Math.sin(x), cy = Math.cos(y), sy = Math.sin(y);
  const u: Vec3 = [cy, 0, -sy];
  const v: Vec3 = [-sy * sx, -cx, -cy * sx];
  const plane = projectCirclePlane([horizontalPosition, 0, distance], u, v, ellipseCamera);
  const ellipse = plane.ellipse;
  return {
    project: plane.project,
    perspectiveCenter: plane.perspectiveCenter,
    center: ellipse?.center ?? plane.perspectiveCenter,
    major: ellipse?.major ?? 0,
    minor: ellipse?.minor ?? 0,
    angle: ellipse?.angle ?? 0,
  };
}
