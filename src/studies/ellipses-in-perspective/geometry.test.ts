import { expect, test } from 'vitest';
import { projectCircle } from './geometry';

const close = (actual: number, expected: number, tolerance = 1e-8): void => {
  expect(Math.abs(actual - expected), `${actual} should equal ${expected}`).toBeLessThan(tolerance);
};

test('computed axes describe the projected circle across the full control range', () => {
  for (const rotationY of [-78, -55, 0, 55, 78]) {
    for (const distance of [3, 4, 8]) {
      for (const horizontalPosition of [-1.6, 0, 1.6]) {
        for (const end of [0, 1.8]) {
          const plane = projectCircle(rotationY, distance, horizontalPosition, end);
          expect(plane.major >= plane.minor && plane.minor > 0).toBe(true);
          for (let i = 0; i < 72; i++) {
            const point = plane.project(Math.cos((i * Math.PI) / 36), Math.sin((i * Math.PI) / 36));
            const dx = point.x - plane.center.x,
              dy = point.y - plane.center.y;
            const u = dx * Math.cos(plane.angle) + dy * Math.sin(plane.angle);
            const v = -dx * Math.sin(plane.angle) + dy * Math.cos(plane.angle);
            close((u / plane.major) ** 2 + (v / plane.minor) ** 2, 1);
          }
        }
      }
    }
  }
});

test('face-on circles share centers; reversing Y rotation reverses the horizontal center shift', () => {
  const front = projectCircle(0, 4, 0);
  close(front.major, front.minor);
  close(front.center.x, front.perspectiveCenter.x);
  close(front.center.y, front.perspectiveCenter.y);
  const right = projectCircle(55, 4, 0),
    left = projectCircle(-55, 4, 0);
  expect(right.center.x).toBeGreaterThan(right.perspectiveCenter.x);
  close(right.center.x - right.perspectiveCenter.x, left.perspectiveCenter.x - left.center.x);
  close(right.center.y, right.perspectiveCenter.y);
  close(left.center.y, left.perspectiveCenter.y);
});

test('circle contact tangents coincide with the corresponding projected square edges', () => {
  const plane = projectCircle(67, 3.2, 1.3);
  for (let i = 0; i < 4; i++) {
    const t = (i * Math.PI) / 2,
      epsilon = 1e-5;
    const a = plane.project(Math.cos(t - epsilon), Math.sin(t - epsilon));
    const b = plane.project(Math.cos(t + epsilon), Math.sin(t + epsilon));
    const edgeA = i % 2 === 0 ? plane.project(Math.cos(t), -1) : plane.project(-1, Math.sin(t));
    const edgeB = i % 2 === 0 ? plane.project(Math.cos(t), 1) : plane.project(1, Math.sin(t));
    const cross = (b.x - a.x) * (edgeB.y - edgeA.y) - (b.y - a.y) * (edgeB.x - edgeA.x);
    close(cross, 0, 1e-6);
  }
});
