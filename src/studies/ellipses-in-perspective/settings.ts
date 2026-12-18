import type { PerspectiveCamera } from '../../geometry/circleProjection';

const width = 900;
const height = 600;
const center = { x: width / 2, y: 270 };
const fitPadding = 40;
export const ellipseDrawing = {
  width, height, center,
  viewBox: `0 0 ${width} ${height}`,
  fitExtent: { x: center.x - fitPadding, y: center.y - fitPadding },
  previewViewBox: '230 60 440 420',
} as const;
export const ellipseCamera: PerspectiveCamera = { focalLength: 580, center };
export const ellipseScene = { distance: 4, cylinderLength: 1.8 } as const;
export const ellipseControls = {
  rotation: { initial: 0, min: -78, max: 78 },
  position: { initial: 0, min: -12, max: 12, step: 1, unitsPerStep: 0.1 },
} as const;
