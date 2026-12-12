import { describe, expect, it } from 'vitest';
import { boxCorners } from './geometry';
import { projectRequired } from './projection';
import { projectedBox } from './visibility';
import { vanishingPoint } from './vanishingPoints';

const close = (a: number, b: number, precision = 8) => expect(a).toBeCloseTo(b, precision);

describe('vanishing points', () => {
  it('keeps one depth-direction vanishing point for boxes translated in the same 3D scene', () => {
    const vp = vanishingPoint([0, 0, 1], 0, 0);
    expect(vp.kind).toBe('finite');
    if (vp.kind !== 'finite') return;
    for (const offset of [-2.8, 0, 2.8]) for (const [a, b] of [[0, 4], [1, 5], [2, 6], [3, 7]]) {
      const shift = (index: number) => {
        const [x, y, z] = boxCorners[index];
        return projectRequired([x + offset, y, z]);
      };
      const start = shift(a);
      const end = shift(b);
      close((end[0] - start[0]) * (vp.point[1] - start[1]) - (end[1] - start[1]) * (vp.point[0] - start[0]), 0, 5);
    }
  });
  it('places projected parallel box edges on lines through their calculated vanishing point', () => {
    for (const [x, y] of [[0, 0], [45, 0], [70, 0], [45, 45], [70, 70], [0, 90], [90, 0]]) {
      const box = projectedBox(x, y);
      for (const [direction, pairs] of [
        [[1, 0, 0], [[0, 1], [3, 2], [4, 5]]],
        [[0, 1, 0], [[0, 3], [1, 2], [4, 7]]],
      ] as const) {
        const vp = vanishingPoint(direction, x, y);
        if (vp.kind === 'infinite') continue;
        for (const [a, b] of pairs) {
          const v1 = [box[b][0] - box[a][0], box[b][1] - box[a][1]];
          const v2 = [vp.point[0] - box[a][0], vp.point[1] - box[a][1]];
          close(v1[0] * v2[1] - v1[1] * v2[0], 0, 5);
        }
      }
    }
  });
  it('reports vanishing directions at infinity', () => {
    expect(vanishingPoint([0, 1, 0], 0, 0).kind).toBe('infinite');
    expect(vanishingPoint([0, 1, 0], 0, 90).kind).toBe('finite');
  });
})
