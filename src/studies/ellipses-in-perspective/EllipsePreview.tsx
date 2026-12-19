import { projectCircle } from './geometry';
import { ellipseDrawing, ellipseScene } from './settings';

export function EllipsePreview({ rotationY, position }: { rotationY: number; position: number }) {
  const plane = projectCircle({ rotationY, distance: ellipseScene.distance, horizontalPosition: position });
  const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => plane.project(u, v));
  const circle = Array.from({ length: 121 }, (_, i) => plane.project(Math.cos(i * Math.PI / 60), Math.sin(i * Math.PI / 60)));
  const centeringShift = ellipseDrawing.center.x - plane.center.x;
  return <svg viewBox={ellipseDrawing.previewViewBox} fill="none" aria-hidden="true">
    <g transform={`translate(${centeringShift} 0)`}>
    <polygon points={corners.map(p => `${p.x},${p.y}`).join(' ')} stroke="var(--guide-ink)" strokeWidth="2" />
    <path d={`M${corners[0].x},${corners[0].y}L${corners[2].x},${corners[2].y}M${corners[1].x},${corners[1].y}L${corners[3].x},${corners[3].y}`} stroke="var(--guide-faint)" strokeWidth="1.5" strokeDasharray="6 6" />
    <path d={`${circle.map((p, i) => `${i ? 'L' : 'M'}${p.x},${p.y}`).join(' ')}Z`} stroke="var(--drawing-ink)" strokeWidth="3" />
    <circle cx={plane.perspectiveCenter.x} cy={plane.perspectiveCenter.y} r="5" fill="var(--sheet)" stroke="var(--ink-soft)" strokeWidth="2" />
    <circle cx={plane.center.x} cy={plane.center.y} r="3" fill="var(--ink)" />
    </g>
  </svg>;
}
