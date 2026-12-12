import { describe, expect, it } from 'vitest';
import { boxCorners, boxEdges, edges, faces, profile, thickness, vertices } from './geometry';
import { makeView } from './visibility';
import { faceNormal, length, orient, subtract } from './transforms';

const close = (a: number, b: number, precision = 8) => expect(a).toBeCloseTo(b, precision);

describe('rigid arrow', () => {
  it('points upward in the original view', () => {
    expect(profile[3][0]).toBe(0);
    expect(profile[3][1]).toBeGreaterThan(Math.max(profile[0][1], profile[1][1]));
    expect(orient(vertices[3], 0, 0)).toEqual(vertices[3]);
  });
  it('makes the shaft half the width of the bounding box', () => {
    const shaftWidth = profile[0][0] - profile[6][0];
    const boxWidth = boxCorners[1][0] - boxCorners[0][0];
    close(shaftWidth / boxWidth, 0.5);
  });
  it('uses identical front and back profiles with constant physical thickness', () => {
    expect(vertices).toHaveLength(profile.length * 2);
    for (let i = 0; i < profile.length; i++) {
      expect(vertices[i].slice(0, 2)).toEqual(vertices[i + profile.length].slice(0, 2));
      close(length(subtract(vertices[i], vertices[i + profile.length])), thickness);
    }
    expect(new Set(faces.map(face => face.id)).size).toBe(faces.length);
    expect(edges).toHaveLength(profile.length * 3);
  });
  it('winds the side faces outward and shows three perspective planes at Y90', () => {
    const tailEnd = faces.find(face => face.id === 'side-6');
    expect(tailEnd).toBeDefined();
    expect(faceNormal(tailEnd!.indices, vertices)[1]).toBeLessThan(0);
    const visible = makeView(0, 90).faces.filter(face => face.visible);
    expect(visible.map(face => face.id).sort()).toEqual(['side-1', 'side-4', 'side-6']);
    expect(visible.every(face => face.points.length === 4)).toBe(true);
    const height = (id: string) => {
      const points = visible.find(face => face.id === id)!.points;
      return Math.max(...points.map(point => point[1])) - Math.min(...points.map(point => point[1]));
    };
    expect(height('side-6')).toBeGreaterThan(height('side-1'));
    close(height('side-4'), height('side-1'));
  });
  it('fits inside its local 3D bounding box', () => {
    expect(boxEdges).toHaveLength(12);
    expect(new Set(boxEdges.map(([a, b]) => [a, b].sort((u, v) => u - v).join(':'))).size).toBe(12);
    const min = [Math.min(...boxCorners.map(v => v[0])), Math.min(...boxCorners.map(v => v[1])), Math.min(...boxCorners.map(v => v[2]))];
    const max = [Math.max(...boxCorners.map(v => v[0])), Math.max(...boxCorners.map(v => v[1])), Math.max(...boxCorners.map(v => v[2]))];
    for (const vertex of vertices) vertex.forEach((value, axis) => {
      expect(value).toBeGreaterThanOrEqual(min[axis]);
      expect(value).toBeLessThanOrEqual(max[axis]);
    });
    for (let axis = 0; axis < 3; axis++) {
      expect(min[axis]).toBe(Math.min(...vertices.map(vertex => vertex[axis])));
      expect(max[axis]).toBe(Math.max(...vertices.map(vertex => vertex[axis])));
    }
  });
  it('preserves distances under every grid rotation', () => {
    for (const [x, y] of [0, 45, 70, 90].flatMap(x => [0, 45, 70, 90].map(y => [x, y]))) {
      const view = makeView(x, y);
      for (let a = 0; a < vertices.length; a++) for (let b = a + 1; b < vertices.length; b++) {
        close(length(subtract(view.vertices[a], view.vertices[b])), length(subtract(vertices[a], vertices[b])));
      }
      expect(view.faces.map(face => face.id)).toEqual(faces.map(face => face.id));
    }
  });
})
