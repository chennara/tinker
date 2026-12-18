import { expect, test } from 'vitest';
import { projectCirclePlane } from './circleProjection';

const camera = { focalLength: 300, center: { x: 450, y: 280 } };

test('a face-on circle retains its radius and projected center with an offset camera origin', () => {
  const plane = projectCirclePlane([0.5, -0.4, 4], [1, 0, 0], [0, 1, 0], camera);
  expect(plane.perspectiveCenter.x).toBeCloseTo(487.5);
  expect(plane.perspectiveCenter.y).toBeCloseTo(310);
  expect(plane.ellipse!.center).toEqual(plane.perspectiveCenter);
  expect(plane.ellipse!.major).toBeCloseTo(75);
  expect(plane.ellipse!.minor).toBeCloseTo(75);
});

test('an edge-on circular plane projects to a finite line without ellipse axes', () => {
  const plane = projectCirclePlane([0, 0, 6], [2, 0, 0], [0, 0, 2], camera);
  expect(plane.ellipse).toBeNull();
  for (let i = 0; i < 48; i++) {
    const point = plane.project(Math.cos(i * Math.PI / 24), Math.sin(i * Math.PI / 24));
    expect(Number.isFinite(point.x)).toBe(true);
    expect(point.y).toBe(camera.center.y);
  }
});

test('ellipse axes fit a circle rotated about two axes and translated off center', () => {
  const turn = Math.PI / 5, tilt = Math.PI / 7;
  const plane = projectCirclePlane([0.7, -0.3, 5],
    [Math.cos(turn), 0, -Math.sin(turn)],
    [Math.sin(turn) * Math.sin(tilt), Math.cos(tilt), Math.cos(turn) * Math.sin(tilt)], camera);
  const ellipse = plane.ellipse!;
  for (let i = 0; i < 72; i++) {
    const point = plane.project(Math.cos(i * Math.PI / 36), Math.sin(i * Math.PI / 36));
    const dx = point.x - ellipse.center.x, dy = point.y - ellipse.center.y;
    const u = dx * Math.cos(ellipse.angle) + dy * Math.sin(ellipse.angle);
    const v = -dx * Math.sin(ellipse.angle) + dy * Math.cos(ellipse.angle);
    expect((u / ellipse.major) ** 2 + (v / ellipse.minor) ** 2).toBeCloseTo(1, 8);
  }
});
