import { expect, test } from 'vitest';
import { hasDistinctAxes, projectCircle } from './geometry';
import { ellipseControls } from './settings';

const close = (actual: number, expected: number, tolerance = 1e-8): void => {
  expect(Math.abs(actual - expected), `${actual} should equal ${expected}`).toBeLessThan(tolerance);
};

test('equal projected axes stay neutral, including shifted face-on circles', () => {
  const pose = { rotationX: 0, rotationY: 0, distance: 4, horizontalPosition: 0 };
  for (const horizontalPosition of [-1.2, 0, 1.2]) {
    expect(hasDistinctAxes(projectCircle({ ...pose, horizontalPosition }))).toBe(false);
  }
  expect(hasDistinctAxes(projectCircle({ ...pose, rotationX: 1 }))).toBe(true);
  expect(hasDistinctAxes(projectCircle({ ...pose, rotationY: 1 }))).toBe(true);
  // An off-center circle can also project as a circle at a nonzero rotation.
  const circularRotation = Math.atan(8 / 14) * 180 / Math.PI;
  expect(hasDistinctAxes(projectCircle({ ...pose, rotationY: circularRotation, horizontalPosition: 1 }))).toBe(false);
});

test('computed axes describe the projected circle across the full control range', () => {
  const rotations = [ellipseControls.rotation.min, -55, 0, 55, ellipseControls.rotation.max];
  for (const rotationX of rotations) {
    for (const rotationY of rotations) {
      for (const distance of [3, 4, 8]) {
        for (const horizontalPosition of [-1.6, 0, 1.6]) {
          const plane = projectCircle({ rotationX, rotationY, distance, horizontalPosition });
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
  const front = projectCircle({ rotationY: 0, distance: 4, horizontalPosition: 0 });
  close(front.major, front.minor);
  close(front.center.x, front.perspectiveCenter.x);
  close(front.center.y, front.perspectiveCenter.y);
  const right = projectCircle({ rotationY: 55, distance: 4, horizontalPosition: 0 }),
    left = projectCircle({ rotationY: -55, distance: 4, horizontalPosition: 0 });
  expect(right.center.x).toBeGreaterThan(right.perspectiveCenter.x);
  close(right.center.x - right.perspectiveCenter.x, left.perspectiveCenter.x - left.center.x);
  close(right.center.y, right.perspectiveCenter.y);
  close(left.center.y, left.perspectiveCenter.y);
});

test('X rotation narrows the vertical diameter and reverses the vertical center shift', () => {
  const pose = { rotationY: 0, distance: 4, horizontalPosition: 0 };
  const down = projectCircle({ ...pose, rotationX: 55 });
  const up = projectCircle({ ...pose, rotationX: -55 });
  const sideways = projectCircle({ ...pose, rotationY: 55 });
  expect(down.minor).toBeLessThan(down.major);
  close(Math.abs(Math.cos(down.angle)), 1);
  close(Math.abs(Math.sin(sideways.angle)), 1);
  expect(down.center.y).toBeGreaterThan(down.perspectiveCenter.y);
  close(down.center.y - down.perspectiveCenter.y, up.perspectiveCenter.y - up.center.y);
  close(down.center.x, down.perspectiveCenter.x);
  close(down.major, sideways.major);
  close(down.minor, sideways.minor);
});

test('circle contact tangents coincide with the corresponding projected square edges', () => {
  const plane = projectCircle({ rotationX: 38, rotationY: 67, distance: 3.2, horizontalPosition: 1.3 });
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
