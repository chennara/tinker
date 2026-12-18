import { projectCirclePlane, type Point } from '../../geometry/circleProjection';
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

/** Positive Y rotation brings the right side nearer. Horizontal position
 * shifts X without changing height. This study's local V points down the page.
 */
export function projectCircle(rotationY: number, distance: number, horizontalPosition: number, end = 0): Projection {
  const radians = rotationY * Math.PI / 180;
  const c = Math.cos(radians), s = Math.sin(radians);
  const plane = projectCirclePlane([horizontalPosition + end * s, 0, distance + end * c],
    [c, 0, -s], [0, -1, 0], ellipseCamera);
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
