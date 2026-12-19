import { hasDistinctAxes, type Point, type Projection } from './geometry';
import { ellipseDrawing } from './settings';

interface EllipseProjectionDiagramProps {
  plane: Projection;
  construction: boolean;
  axes: boolean;
}

function Line({ a, b, className }: { a: Point; b: Point; className: string }) {
  return <path className={className} d={`M${a.x},${a.y}L${b.x},${b.y}`} />;
}

function CirclePlane({ plane, construction, axes }: {
  plane: Projection;
  construction: boolean;
  axes: boolean;
}) {
  const p = plane.project;
  const distinctAxes = hasDistinctAxes(plane);
  const corners = [p(-1, -1), p(1, -1), p(1, 1), p(-1, 1)];
  const points = Array.from({ length: 181 }, (_, i) => p(Math.cos(i * Math.PI / 90), Math.sin(i * Math.PI / 90)));
  return <>
    {construction && <>
      <polygon className="projection-square" points={corners.map(v => `${v.x},${v.y}`).join(' ')} />
      <Line a={corners[0]} b={corners[2]} className="projection-diagonal" />
      <Line a={corners[1]} b={corners[3]} className="projection-diagonal" />
      <Line a={p(0, -1)} b={p(0, 1)} className="projection-diagonal" />
      <Line a={p(-1, 0)} b={p(1, 0)} className="projection-diagonal" />
      {[[0, -1], [1, 0], [0, 1], [-1, 0]].map(([u, v], index) => {
        const point = p(u, v);
        return <path key={index} className="projection-tangent" d={`M${point.x},${point.y - 4}l4,4l-4,4l-4,-4Z`} />;
      })}
    </>}
    <path className="projected-circle" d={`${points.map((v, i) => `${i ? 'L' : 'M'}${v.x},${v.y}`).join(' ')}Z`} />
    {axes && <>
      {[
        { name: 'major', length: plane.major, angle: plane.angle },
        { name: 'minor', length: plane.minor, angle: plane.angle + Math.PI / 2 },
      ].map(({ name, length, angle }) => {
        const dx = length * Math.cos(angle), dy = length * Math.sin(angle);
        return <Line key={name} a={{ x: plane.center.x - dx, y: plane.center.y - dy }} b={{ x: plane.center.x + dx, y: plane.center.y + dy }} className={`projection-axis${distinctAxes ? ` ellipse-${name}-axis` : ''}`} />;
      })}
      <circle className="physical-center" cx={plane.perspectiveCenter.x} cy={plane.perspectiveCenter.y} r="6" />
      <circle className="ellipse-center" cx={plane.center.x} cy={plane.center.y} r="3.5" />
    </>}
  </>;
}

export function EllipseProjectionDiagram({ plane, construction, axes }: EllipseProjectionDiagramProps) {
  const { center, fitExtent } = ellipseDrawing;
  // Keep every allowed view on the page, including the square corners.
  const bounds = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => plane.project(u, v));
  const extentX = Math.max(...bounds.map(p => Math.abs(p.x - center.x)));
  const extentY = Math.max(...bounds.map(p => Math.abs(p.y - center.y)));
  const scale = Math.min(1, fitExtent.x / extentX, fitExtent.y / extentY);

  return <svg id="perspective-canvas" viewBox={ellipseDrawing.viewBox} role="img" aria-labelledby="projection-title projection-desc">
    <title id="projection-title">A circle and its square in perspective</title>
    <desc id="projection-desc">A circle inside its square, rotated around X and Y. The open marker shows the perspective center, located by the projected square diagonals. The filled marker shows the ellipse center.{axes ? ' Unequal major and minor axes are colored. Equal diameters are shown in neutral ink.' : ''}</desc>
    <g id="projection-drawing" transform={`translate(${center.x} ${center.y}) scale(${scale}) translate(${-center.x} ${-center.y})`}>
      <CirclePlane plane={plane} construction={construction} axes={axes} />
    </g>
  </svg>;
}
