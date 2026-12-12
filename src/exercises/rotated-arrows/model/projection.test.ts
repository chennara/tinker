import { describe, expect, it } from 'vitest';
import { boxCorners, frontFaceDiagonals, thickness, vertices } from './geometry';
import { camera, project, projectRequired } from './projection';
import { makeView, projectedBox, visibleBoxEdges } from './visibility';
import { orient, rotateX, rotateY } from './transforms';

const close = (a: number, b: number, precision = 8) => expect(a).toBeCloseTo(b, precision);

describe('rotations and projection', () => {
  it('uses the documented right-handed exercise axes and Y before X', () => {
    expect(rotateX([0, 1, 0], 90).map(v => Math.round(v))).toEqual([0, 0, 1]);
    expect(rotateY([1, 0, 0], 90).map(v => Math.round(v))).toEqual([0, 0, -1]);
    const point = [1, 2, 3] as const;
    expect(orient(point, 0, 0)).toEqual(point);
    expect(orient(point, 60, 75)).toEqual(rotateY(rotateX(point, -75), 60));
    expect(orient(point, 60, 60)).not.toEqual(rotateX(rotateY(point, 60), -60));
    expect(orient([0, 1, 0], 90, 0).map(v => Math.round(v))).toEqual([0, 1, 0]);
    expect(orient([0, 1, 0], 0, 90).map(v => Math.round(v))).toEqual([0, 0, -1]);
    const endDirection = orient([0, 1, 0], 90, 90);
    close(endDirection[0], -1);
    close(endDirection[1], 0);
    close(endDirection[2], 0);
    const diagonal = orient([0, 1, 0], 45, 45);
    expect(diagonal[0]).toBeLessThan(0);
    expect(diagonal[1]).toBeGreaterThan(0);
    expect(makeView(45, 45).faces.find(face => face.id === 'side-6')?.visible).toBe(true);
  });
  it('uses a perspective camera and rejects points on or behind its plane', () => {
    expect(projectRequired([0, 0, 0])).toEqual(camera.center);
    const near = projectRequired([1, 0, 1]);
    const far = projectRequired([1, 0, -1]);
    expect(near[0] - camera.center[0]).toBeGreaterThan(far[0] - camera.center[0]);
    expect(project([0, 0, camera.distance])).toBeNull();
    expect(project([0, 0, camera.distance + 1])).toBeNull();
    const view = makeView(0, 0);
    const front = view.faces.find(face => face.id === 'front')!;
    const back = view.faces.find(face => face.id === 'back')!;
    const width = (points: readonly (readonly [number, number])[]) => Math.max(...points.map(point => point[0])) - Math.min(...points.map(point => point[0]));
    expect(width(front.points)).toBeGreaterThan(width(back.points));
  });
  it('projects the bounding box using the same transform as the arrow', () => {
    for (const [x, y] of [0, 45, 70, 90].flatMap(x => [0, 45, 70, 90].map(y => [x, y]))) {
      expect(makeView(x, y).points).toEqual(vertices.map(vertex => projectRequired(orient(vertex, x, y))));
      expect(projectedBox(x, y)).toEqual(boxCorners.map(corner => projectRequired(orient(corner, x, y))));
    }
  });
  it('uses the same perspective camera for arrows placed elsewhere in a shared scene', () => {
    for (const x of [0, 70, 90]) {
      const offset = [2.8, 0, 0] as const;
      expect(makeView(x, 0, offset).points).toEqual(vertices.map(vertex => {
        const [px, py, pz] = orient(vertex, x, 0);
        return projectRequired([px + offset[0], py, pz]);
      }));
      expect(projectedBox(x, 0, offset)).toEqual(boxCorners.map(corner => {
        const [px, py, pz] = orient(corner, x, 0);
        return projectRequired([px + offset[0], py, pz]);
      }));
    }
    expect(visibleBoxEdges(0, 0, [2.8, 0, 0]).length).toBeGreaterThan(visibleBoxEdges(0, 0).length);
  });
  it('keeps the near bounding-box face wider than the far face in perspective', () => {
    for (const angle of [45, 70]) {
      const points = projectedBox(0, angle);
      const span = (indices: number[]) => Math.max(...indices.map(i => points[i][0])) - Math.min(...indices.map(i => points[i][0]));
      expect(span([0, 1, 4, 5]) / span([2, 3, 6, 7])).toBeGreaterThan(1.5);
    }
  });
  it('shows one bounding rectangle in the original and Y90 views', () => {
    expect(visibleBoxEdges(0, 0)).toEqual([[4, 5], [5, 6], [6, 7], [7, 4]]);
    expect(visibleBoxEdges(0, 90)).toHaveLength(4);
    expect(makeView(0, 90).faces.find(face => face.id === 'front')?.visible).toBe(false);
    expect(frontFaceDiagonals).toEqual([[4, 6], [5, 7]]);
    for (const [a, b] of frontFaceDiagonals) {
      close(boxCorners[a][2], thickness / 2);
      close(boxCorners[b][2], thickness / 2);
    }
    const boxWidth = (angle: number) => {
      const points = projectedBox(0, angle);
      const indices = [...new Set(visibleBoxEdges(0, angle).flat())];
      return Math.max(...indices.map(i => points[i][0])) - Math.min(...indices.map(i => points[i][0]));
    };
    expect(boxWidth(90)).toBeGreaterThan(boxWidth(70) * 0.98);
  });
  it('shows only front-facing faces, including at extreme rotations', () => {
    expect(makeView(0, 0).faces.find(face => face.id === 'front')?.visible).toBe(true);
    expect(makeView(0, 0).faces.find(face => face.id === 'back')?.visible).toBe(false);
    for (const [x, y] of [[0, 0], [90, 0], [0, 90], [70, 70]]) {
      const view = makeView(x, y);
      expect(view.faces.some(face => face.visible)).toBe(true);
      expect(Boolean(view.faces.find(face => face.id === 'front')?.visible && view.faces.find(face => face.id === 'back')?.visible)).toBe(false);
      expect(view.points.flat().every(Number.isFinite)).toBe(true);
    }
  });
})
