import { boxCorners, boxEdges, boxFaces, edges, faces, vertices } from './geometry';
import { camera, projectRequired } from './projection';
import { add, dot, faceNormal, orient, scale, subtract } from './transforms';
import type { Edge, Face, Vec2, Vec3 } from './geometry';

export interface ProjectedFace extends Face { points: Vec2[]; depth: number; visible: boolean }
export interface View { vertices: Vec3[]; points: Vec2[]; faces: ProjectedFace[]; edges: Edge[] }

function viewDirection(center: Vec3): Vec3 { return subtract([0, 0, camera.distance], center); }

export function makeView(x: number, y: number, offset: Vec3 = [0, 0, 0]): View {
  const transformed = vertices.map(vertex => add(orient(vertex, x, y), offset));
  const points = transformed.map(projectRequired);
  const projectedFaces = faces.map(face => {
    const normal = faceNormal(face.indices, transformed);
    const center = scale(face.indices.reduce((sum, i) => add(sum, transformed[i]), [0, 0, 0] as Vec3), 1 / face.indices.length);
    return { ...face, points: face.indices.map(i => points[i]), depth: center[2], visible: dot(normal, viewDirection(center)) > 1e-8 };
  });
  return { vertices: transformed, points, faces: projectedFaces, edges };
}

export function projectedBox(x: number, y: number, offset: Vec3 = [0, 0, 0]): Vec2[] {
  return boxCorners.map(corner => projectRequired(add(orient(corner, x, y), offset)));
}

export function visibleBoxEdges(x: number, y: number, offset: Vec3 = [0, 0, 0]): (readonly [number, number])[] {
  const transformed = boxCorners.map(corner => add(orient(corner, x, y), offset));
  const visibleFaces = boxFaces.filter(face => {
    const normal = faceNormal(face, transformed);
    const center = scale(face.reduce((sum, i) => add(sum, transformed[i]), [0, 0, 0] as Vec3), 1 / face.length);
    return dot(normal, viewDirection(center)) > 1e-8;
  });
  return boxEdges.filter(([a, b]) => visibleFaces.some(face => face.includes(a) && face.includes(b)));
}
