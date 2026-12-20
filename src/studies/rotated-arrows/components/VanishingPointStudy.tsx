import { projectedBox, visibleBoxEdges } from '../model/visibility';
import { vanishingPoint } from '../model/vanishingPoints';
import styles from '../rotation.module.css';

const box = projectedBox(45, 0);
const edges = visibleBoxEdges(45, 0);
const family = [[4, 5], [7, 6]] as const;
const vp = vanishingPoint([1, 0, 0], 45, 0);

export function VanishingPointStudy({ extended }: { extended: boolean }) {
  const description = `Parallel edges and their vanishing point. A box rotated 45 degrees around X. Two dark edges are parallel in 3D.${extended
    ? ' Their extensions meet at a shared vanishing point marked VP.'
    : ' The edge extensions and vanishing point are hidden.'}`;
  return <figure className={styles.vpStudy}>
    <svg viewBox="70 15 350 230" role="img" aria-label={description}>
      {edges.map(([a, b], index) => <line key={index} className={styles.boxEdge} x1={box[a][0]} y1={box[a][1]} x2={box[b][0]} y2={box[b][1]} />)}
      {extended && vp.kind === 'finite' && <g aria-hidden="true">
        {family.map(([a], index) => <line key={index} className={styles.convergenceGuide} x1={box[a][0]} y1={box[a][1]} x2={vp.point[0]} y2={vp.point[1]} />)}
        <circle cx={vp.point[0]} cy={vp.point[1]} r="3" fill="currentColor" />
        <text x={vp.point[0]} y={vp.point[1] - 13} textAnchor="middle" className={styles.vpLabel}>VP</text>
      </g>}
      {family.map(([a, b], index) => <line key={index} className={styles.parallelEdge} x1={box[a][0]} y1={box[a][1]} x2={box[b][0]} y2={box[b][1]} />)}
    </svg>
    <figcaption>The box at X 45°. The dark edges are parallel in 3D.</figcaption>
  </figure>;
}
