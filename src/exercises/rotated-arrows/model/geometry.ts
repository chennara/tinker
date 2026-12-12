export type Vec2 = readonly [number, number];
export type Vec3 = readonly [number, number, number];
export type FaceId = 'front' | 'back' | `side-${number}`;
export interface Face { id: FaceId; indices: readonly number[] }
export interface Edge { a: number; b: number; faces: FaceId[] }

export const profile: readonly Vec2[] = [
  [0.525, -1.05], [0.525, 0], [1.05, 0], [0, 1.05],
  [-1.05, 0], [-0.525, 0], [-0.525, -1.05],
];
export const thickness = 0.5;
export const vertices: readonly Vec3[] = [
  ...profile.map(([x, y]): Vec3 => [x, y, thickness / 2]),
  ...profile.map(([x, y]): Vec3 => [x, y, -thickness / 2]),
];
const count = profile.length;
export const faces: readonly Face[] = [
  { id: 'front', indices: [...Array(count).keys()] },
  { id: 'back', indices: [...Array(count).keys()].reverse().map(i => i + count) },
  ...profile.map((_, i): Face => ({ id: `side-${i}`, indices: [i, i + count, (i + 1) % count + count, (i + 1) % count] })),
];

export function meshEdges(): Edge[] {
  const edges = new Map<string, Edge>();
  for (const face of faces) {
    face.indices.forEach((a, i) => {
      const b = face.indices[(i + 1) % face.indices.length];
      const key = [a, b].sort((u, v) => u - v).join(':');
      if (!edges.has(key)) edges.set(key, { a, b, faces: [] });
      edges.get(key)!.faces.push(face.id);
    });
  }
  return [...edges.values()];
}
export const edges = meshEdges();

export const boxCorners: readonly Vec3[] = [
  [-1.05, -1.05, -thickness / 2], [1.05, -1.05, -thickness / 2],
  [1.05, 1.05, -thickness / 2], [-1.05, 1.05, -thickness / 2],
  [-1.05, -1.05, thickness / 2], [1.05, -1.05, thickness / 2],
  [1.05, 1.05, thickness / 2], [-1.05, 1.05, thickness / 2],
];
export const boxEdges: readonly (readonly [number, number])[] = [
  [0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];
export const boxFaces: readonly (readonly number[])[] = [
  [3, 2, 1, 0], [4, 5, 6, 7],
  [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7],
];
export const frontFaceDiagonals: readonly (readonly [number, number])[] = [[4, 6], [5, 7]];
