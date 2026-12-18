import { expect, test } from 'vitest';
import { cylinderConstructionBox, recedingCylinder, verticalCylinder, type CirclePlane } from './geometry';

function checkEllipse(plane: CirclePlane) {
  const ellipse = plane.ellipse!;
  expect(ellipse.major).toBeGreaterThanOrEqual(ellipse.minor);
  expect(ellipse.minor).toBeGreaterThan(0);
  for (let i = 0; i < 48; i++) {
    const angle = i * Math.PI / 24;
    const point = plane.project(Math.cos(angle), Math.sin(angle));
    const dx = point.x - ellipse.center.x, dy = point.y - ellipse.center.y;
    const u = dx * Math.cos(ellipse.angle) + dy * Math.sin(ellipse.angle);
    const v = -dx * Math.sin(ellipse.angle) + dy * Math.cos(ellipse.angle);
    expect((u / ellipse.major) ** 2 + (v / ellipse.minor) ** 2).toBeCloseTo(1, 7);
  }
}

test('near cylinder arcs reverse curvature at eye level while the sides remain vertical', () => {
  const model = verticalCylinder();
  let edgeCount = 0;
  for (const ring of model.rings) {
    const middle = (model.nearStart + model.nearEnd) / 2;
    const near = ring.project(Math.cos(middle), Math.sin(middle));
    const far = ring.project(-Math.cos(middle), -Math.sin(middle));
    if (Math.abs(ring.perspectiveCenter.y - 280) < 1e-8) {
      expect(ring.ellipse).toBeNull();
      edgeCount++;
    } else {
      checkEllipse(ring);
      expect((near.y - far.y) * (ring.perspectiveCenter.y - 280)).toBeGreaterThan(0);
    }
  }
  expect(edgeCount).toBe(1);
  for (const [a, b] of model.tangents) expect(a.x).toBeCloseTo(b.x);
});

test('construction boxes have two square ends tangent to the circular ends', () => {
  for (const model of [verticalCylinder(), ...[15, 30, 65].map(recedingCylinder)]) {
    const box = cylinderConstructionBox(model);
    const ends = [model.rings[0], model.rings[model.rings.length - 1]];
    expect(box.caps).toHaveLength(2);
    expect(box.rails).toHaveLength(4);
    box.caps.forEach((corners, index) => {
      const ring = ends[index];
      const area = corners.reduce((sum, a, i) => {
        const b = corners[(i + 1) % corners.length];
        return sum + a.x * b.y - a.y * b.x;
      }, 0);
      const side = (i: number, point: { x: number; y: number }) => {
        const a = corners[i], b = corners[(i + 1) % corners.length];
        return (b.x - a.x) * (point.y - a.y) - (b.y - a.y) * (point.x - a.x);
      };
      [[0, -1], [1, 0], [0, 1], [-1, 0]].forEach(([u, v], i) => {
        expect(side(i, ring.project(u, v))).toBeCloseTo(0, 7);
      });
      for (let i = 0; i < 60; i++) {
        const angle = i * Math.PI / 30;
        const point = ring.project(Math.cos(angle), Math.sin(angle));
        for (let edge = 0; edge < 4; edge++) {
          expect(Math.sign(area) * side(edge, point)).toBeGreaterThanOrEqual(-1e-7);
        }
      }
    });
  }
  for (const [a, b] of cylinderConstructionBox(verticalCylinder()).rails) expect(a.x).toBeCloseTo(b.x);
});

test('foreshortened cylinders shrink and compress toward the far end with tangent sides', () => {
  for (const angle of [15, 30, 45, 65]) {
    const model = recedingCylinder(angle);
    model.rings.forEach(checkEllipse);
    for (let i = 1; i < model.rings.length; i++) {
      expect(model.rings[i].ellipse!.major).toBeLessThan(model.rings[i - 1].ellipse!.major);
      if (i > 1) {
        const a = model.rings[i - 2].perspectiveCenter, b = model.rings[i - 1].perspectiveCenter, c = model.rings[i].perspectiveCenter;
        expect(Math.hypot(c.x - b.x, c.y - b.y)).toBeLessThan(Math.hypot(b.x - a.x, b.y - a.y));
      }
    }
    for (const t of [model.nearStart, model.nearEnd]) {
      const first = model.rings[0], last = model.rings[model.rings.length - 1];
      const a = first.project(Math.cos(t), Math.sin(t)), b = last.project(Math.cos(t), Math.sin(t));
      const before = first.project(Math.cos(t - 1e-5), Math.sin(t - 1e-5));
      const after = first.project(Math.cos(t + 1e-5), Math.sin(t + 1e-5));
      expect((after.x - before.x) * (b.y - a.y) - (after.y - before.y) * (b.x - a.x)).toBeCloseTo(0, 5);
    }
  }
});

test('all control extremes fit inside the drawing viewport', () => {
  const planes = [
    ...verticalCylinder().rings, ...[15, 65].flatMap(angle => recedingCylinder(angle).rings)];
  for (const plane of planes) {
    const points = Array.from({ length: 60 }, (_, i) => plane.project(Math.cos(i * Math.PI / 30), Math.sin(i * Math.PI / 30)));
    for (const point of points) {
      expect(point.x).toBeGreaterThan(20);
      expect(point.x).toBeLessThan(880);
      expect(point.y).toBeGreaterThan(10);
      expect(point.y).toBeLessThan(570);
    }
  }
  const boxes = [verticalCylinder(), ...[15, 65].map(recedingCylinder)].map(cylinderConstructionBox);
  for (const point of boxes.flatMap(box => box.caps.flat())) {
    expect(point.x).toBeGreaterThan(20);
    expect(point.x).toBeLessThan(880);
    expect(point.y).toBeGreaterThan(10);
    expect(point.y).toBeLessThan(570);
  }
});
