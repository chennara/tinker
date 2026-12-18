import type { PerspectiveCamera, Vec3 } from '../../geometry/circleProjection';

const width = 900;
const height = 580;
const center = { x: width / 2, y: 280 };
const previewInsets = { top: 20, bottom: 40 };
const eye = { x: 48, halfWidth: 18, curveHeight: 20, pupilRadius: 5, gap: 20 };
const horizonStart = eye.x + eye.halfWidth + eye.gap;
export const contourDrawing = {
  width, height, center, eye,
  viewBox: `0 0 ${width} ${height}`,
  previewViewBox: `0 ${previewInsets.top} ${width} ${height - previewInsets.top - previewInsets.bottom}`,
  horizon: { start: horizonStart, end: width - horizonStart },
} as const;
export const contourCamera: PerspectiveCamera = { focalLength: 500, center };
export const verticalCylinderScene = { depth: 6, radius: 2, length: 4.4, sections: 9, focalLength: 300 } as const;
export const recedingCylinderScene = {
  center: [-1, -0.2, 4.8] as Vec3, radius: 0.85, length: 4.5, sections: 9,
} as const;
export const contourControls = { turn: { initial: 30, min: 15, max: 65 } } as const;
