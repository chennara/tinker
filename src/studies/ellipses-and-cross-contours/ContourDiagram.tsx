import { useId } from 'react';
import { arcPath, cylinderConstructionBox, recedingCylinder, verticalCylinder, type Cylinder, type Point } from './geometry';
import styles from './contours.module.css';
import { contourDrawing } from './settings';

export type View = 'vertical' | 'receding';
export interface DiagramProps {
  view: View;
  angle: number;
  direction: boolean;
  rear: boolean;
  construction?: boolean;
}
function Line({ a, b, className }: { a: Point; b: Point; className?: string }) {
  return <path className={className} d={`M${a.x},${a.y}L${b.x},${b.y}`} />;
}
function EyeIcon() {
  const { eye, center } = contourDrawing;
  return <g className={styles.eye} transform={`translate(${eye.x} ${center.y})`} aria-hidden="true">
    <path d={`M${-eye.halfWidth},0Q0,${-eye.curveHeight} ${eye.halfWidth},0Q0,${eye.curveHeight} ${-eye.halfWidth},0Z`} />
    <circle r={eye.pupilRadius} />
  </g>;
}
function EyeLevel() {
  const { center, horizon } = contourDrawing;
  return <g className={styles.horizon}>
    <path className={styles.horizonLine} d={`M${horizon.start},${center.y}H${horizon.end}`} />
    <EyeIcon />
  </g>;
}
function ConstructionBox({ model }: { model: Cylinder }) {
  const box = cylinderConstructionBox(model);
  return <g className={styles.construction} aria-hidden="true">
    {box.caps.map((corners, index) => <polygon key={index} points={corners.map(point => `${point.x},${point.y}`).join(' ')} />)}
    {box.rails.map(([a, b], index) => <Line key={index} a={a} b={b} />)}
  </g>;
}
function CylinderDrawing({ model, rear, direction, construction = false }: { model: Cylinder; rear: boolean; direction: boolean; construction?: boolean }) {
  return <>
    {construction && <ConstructionBox model={model} />}
    {direction && <Line className={styles.direction} a={model.rings[0].perspectiveCenter} b={model.rings[model.rings.length - 1].perspectiveCenter} />}
    {model.rings.map((ring, i) => <g key={i}>
      {rear && <path className={styles.rear} d={arcPath(ring, model.nearEnd, model.nearStart + Math.PI * 2)} />}
      <path className={styles.nearArc} d={arcPath(ring, model.nearStart, model.nearEnd)} />
    </g>)}
    {model.tangents.map(([a, b], i) => <Line key={i} className={styles.silhouette} a={a} b={b} />)}
  </>;
}
const descriptions: Record<View, string> = {
  vertical: 'A vertical cylinder with equally spaced circular cross-contour lines. Solid near arcs curve upward above eye level and downward below it. A circular cross-contour at eye level appears straight.',
  receding: 'A cylinder extending away from the viewer. Equally spaced circular sections appear smaller and closer together toward the far end. Solid arcs show the near surface.',
};
export function ContourDiagram(props: DiagramProps) {
  const id = useId();
  const { view, angle, direction, rear, construction = false } = props;
  return <svg className={styles.diagram} viewBox={contourDrawing.viewBox} role="img" aria-labelledby={`${id}-title ${id}-desc`}>
    <title id={`${id}-title`}>{view === 'vertical'
      ? construction ? 'Cylinder curves inside a construction box' : 'Cylinder curves above and below eye level'
      : 'A foreshortened cylinder'}</title>
    <desc id={`${id}-desc`}>{descriptions[view]}{construction && ' A dashed construction box surrounds the cylinder. Two square end faces are joined by four straight edges.'}{view !== 'receding' && ' The eye icon marks eye level.'}</desc>
    {view !== 'receding' && <EyeLevel />}
    <CylinderDrawing model={view === 'vertical' ? verticalCylinder() : recedingCylinder(angle)} rear={rear} direction={direction} construction={construction} />
  </svg>;
}

export function ContourPreview() {
  const model = verticalCylinder();
  return <svg viewBox={contourDrawing.previewViewBox} aria-hidden="true" className={styles.preview}>
    <EyeLevel />
    <CylinderDrawing model={model} rear direction />
  </svg>;
}
