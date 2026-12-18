import { projectCirclePlane, type CircleProjection, type PerspectiveCamera, type Point, type Vec3 } from '../../geometry/circleProjection';
import { contourCamera, verticalCylinderScene, recedingCylinderScene } from './settings';
export type { Point } from '../../geometry/circleProjection';
export type CirclePlane = CircleProjection;

const dot = (a: Vec3, b: Vec3) => a.reduce((sum, value, i) => sum + value * b[i], 0);
const add = (a: Vec3, b: Vec3, scale: number): Vec3 => [a[0] + b[0] * scale, a[1] + b[1] * scale, a[2] + b[2] * scale];
const scale = (v: Vec3, amount: number): Vec3 => [v[0] * amount, v[1] * amount, v[2] * amount];

export interface Cylinder {
  rings: CirclePlane[];
  tangents: readonly (readonly [Point, Point])[];
  nearStart: number;
  nearEnd: number;
}
interface CylinderOptions {
  center: Vec3;
  axis: Vec3;
  u: Vec3;
  v: Vec3;
  radius: number;
  length: number;
  sections: number;
  camera: PerspectiveCamera;
}
function cylinder({ center, axis, u, v, radius, length, sections, camera }: CylinderOptions): Cylinder {
  const toCamera: Vec3 = [-center[0], -center[1], -center[2]];
  const qU = dot(toCamera, u), qV = dot(toCamera, v);
  const direction = Math.atan2(qV, qU);
  const halfArc = Math.acos(radius / Math.hypot(qU, qV));
  const nearStart = direction - halfArc, nearEnd = direction + halfArc;
  const rings = Array.from({ length: sections }, (_, i) => projectCirclePlane(add(center, axis, length * i / (sections - 1)),
    scale(u, radius), scale(v, radius), camera));
  const tangents = [nearStart, nearEnd].map(angle => [
    rings[0].project(Math.cos(angle), Math.sin(angle)),
    rings[sections - 1].project(Math.cos(angle), Math.sin(angle)),
  ] as const);
  return { rings, tangents, nearStart, nearEnd };
}

export function verticalCylinder(): Cylinder {
  const { depth, radius, length, sections, focalLength } = verticalCylinderScene;
  return cylinder({ center: [0, -length / 2, depth], axis: [0, 1, 0], u: [1, 0, 0], v: [0, 0, 1],
    radius, length, sections, camera: { ...contourCamera, focalLength } });
}

export function recedingCylinder(angle: number): Cylinder {
  const radians = angle * Math.PI / 180;
  return cylinder({ ...recedingCylinderScene, axis: [Math.sin(radians), 0, Math.cos(radians)],
    u: [Math.cos(radians), 0, -Math.sin(radians)], v: [0, 1, 0], camera: contourCamera });
}

export function cylinderConstructionBox(model: Cylinder) {
  const ends = [model.rings[0], model.rings[model.rings.length - 1]];
  const caps = ends.map(ring => [
    ring.project(-1, -1), ring.project(1, -1), ring.project(1, 1), ring.project(-1, 1),
  ] as const);
  const [first, last] = caps;
  const rails = first.map((point, index) => [point, last[index]] as const);
  return { caps, rails };
}

export function arcPath(plane: CirclePlane, start = 0, end = Math.PI * 2): string {
  return Array.from({ length: 121 }, (_, i) => {
    const angle = start + (end - start) * i / 120;
    const p = plane.project(Math.cos(angle), Math.sin(angle));
    return `${i ? 'L' : 'M'}${p.x},${p.y}`;
  }).join(' ');
}
