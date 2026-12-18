import { type Point, projectCircle } from './geometry';
import { ellipseDrawing, ellipseScene } from './settings';

interface EllipseProjectionDiagramProps {
  rotation: number;
  position: number;
  construction: boolean;
  axes: boolean;
  cylinder: boolean;
}

function Line({ a, b, className }: { a: Point; b: Point; className: string }) {
  return <path className={className} d={`M${a.x},${a.y}L${b.x},${b.y}`} />;
}

function CirclePlane({ plane, construction, axes, rear = false }: {
  plane: ReturnType<typeof projectCircle>;
  construction: boolean;
  axes: boolean;
  rear?: boolean;
}) {
  const p = plane.project;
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
    <path className={`projected-circle${rear ? ' rear-circle' : ''}`} d={`${points.map((v, i) => `${i ? 'L' : 'M'}${v.x},${v.y}`).join(' ')}Z`} />
    {axes && <>
      {[[plane.major, plane.angle], [plane.minor, plane.angle + Math.PI / 2]].map(([length, angle], index) => {
        const dx = length * Math.cos(angle), dy = length * Math.sin(angle);
        return <Line key={index} a={{ x: plane.center.x - dx, y: plane.center.y - dy }} b={{ x: plane.center.x + dx, y: plane.center.y + dy }} className="projection-axis" />;
      })}
      <circle className="physical-center" cx={plane.perspectiveCenter.x} cy={plane.perspectiveCenter.y} r="6" />
      <circle className="ellipse-center" cx={plane.center.x} cy={plane.center.y} r="3.5" />
    </>}
  </>;
}

export function EllipseProjectionDiagram({ rotation, position, construction, axes, cylinder }: EllipseProjectionDiagramProps) {
  const { distance, cylinderLength } = ellipseScene;
  const { center, fitExtent } = ellipseDrawing;
  const near = projectCircle(rotation, distance, position);
  const far = projectCircle(rotation, distance, position, cylinderLength);
  // Tangency uses the camera's horizontal offset from the translated circle.
  const cameraAlongU = distance * Math.sin(rotation * Math.PI / 180) - position * Math.cos(rotation * Math.PI / 180);
  const r2 = cameraAlongU * cameraAlongU;
  const tangentScale = r2 > 1 ? Math.sqrt(r2 - 1) / r2 : 0;
  // Keep every allowed view on the page, including the square corners.
  const bounds = [near, far].flatMap(plane => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => plane.project(u, v)));
  const extentX = Math.max(...bounds.map(p => Math.abs(p.x - center.x)));
  const extentY = Math.max(...bounds.map(p => Math.abs(p.y - center.y)));
  const scale = Math.min(1, fitExtent.x / extentX, fitExtent.y / extentY);

  return <svg id="perspective-canvas" viewBox={ellipseDrawing.viewBox} role="img" aria-labelledby="projection-title projection-desc">
    <title id="projection-title">A circle and its square in perspective</title>
    <desc id="projection-desc">A circle inside its square. Its horizontal position can change while its height stays fixed. The open marker shows the perspective center, located by the projected square diagonals. The filled marker shows the ellipse center, where its axes cross.{cylinder ? ' Two circular ends are joined to form a cylinder. Its rear edges are shown through the form.' : ''}</desc>
    <g id="projection-drawing" transform={`translate(${center.x} ${center.y}) scale(${scale}) translate(${-center.x} ${-center.y})`}>
      {cylinder && <>
        <CirclePlane plane={far} construction={construction} axes={axes} rear />
        {r2 > 1 && [-1, 1].map(sign => {
          const u = cameraAlongU / r2, v = -sign * cameraAlongU * tangentScale;
          return <Line key={sign} a={near.project(u, v)} b={far.project(u, v)} className="cylinder-side" />;
        })}
        <Line a={near.perspectiveCenter} b={far.perspectiveCenter} className="cylinder-direction" />
      </>}
      <CirclePlane plane={near} construction={construction} axes={axes} />
    </g>
  </svg>;
}
