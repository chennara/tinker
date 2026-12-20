import { memo, useMemo } from 'react';
import { boxEdges, frontFaceDiagonals } from '../model/geometry';
import { makeView, projectedBox, visibleBoxEdges } from '../model/visibility';
import type { FaceId, Vec2 } from '../model/geometry';
import styles from '../rotation.module.css';

interface Props { x: number; y: number; label: string; construction: boolean; showArrow?: boolean; highlightFront?: boolean; decorative?: boolean }

export const arrowFaceFills: Record<FaceId, string> = {
  front: 'var(--face-front)', back: 'var(--face-back)',
  'side-0': 'var(--face-mid)', 'side-1': 'var(--face-side)', 'side-2': 'var(--face-light)',
  'side-3': 'var(--face-side)', 'side-4': 'var(--face-light)', 'side-5': 'var(--face-mid)',
  'side-6': 'var(--face-dark)',
};
const pointsString = (points: readonly Vec2[]) => points.map(([x, y]) => `${x},${y}`).join(' ');

export const Arrow = memo(function Arrow({ x, y, label, construction, showArrow = true, highlightFront = false, decorative = false }: Props) {
  const view = useMemo(() => makeView(x, y), [x, y]);
  const boxPoints = useMemo(() => projectedBox(x, y), [x, y]);
  const boxLines = useMemo(() => visibleBoxEdges(x, y), [x, y]);
  const visibleFaces = useMemo(() => view.faces.filter(face => face.visible).sort((a, b) => a.depth - b.depth), [view]);
  const frontFace = visibleFaces.find(face => face.id === 'front');
  const frontOnly = x === 0 && y === 0;
  const visibleKeys = new Set(boxLines.map(([a, b]) => [a, b].sort((u, v) => u - v).join(':')));
  const description = `${label}: ${showArrow ? 'solid arrow' : 'construction box'} in perspective. Rotated ${x} degrees around X and ${y} degrees around Y.${construction ? ' A construction box turns with the arrow. Hidden box edges are dashed.' : ''}${!showArrow ? ' The arrow is hidden so the box can be studied on its own.' : ''}${showArrow && highlightFront && frontFace ? ' A darker outline highlights the arrow-shaped face.' : ''}`;
  return <svg className={styles.arrow} viewBox="80 28 200 212" role={decorative ? undefined : 'img'} aria-hidden={decorative || undefined} aria-label={decorative ? undefined : description}>
    {showArrow && visibleFaces.map(face => <polygon key={face.id} className={`${styles.face} ${highlightFront && face.id === 'front' ? styles.highlightedFace : ''}`} points={pointsString(face.points)} fill={arrowFaceFills[face.id]} />)}
    {construction && <g aria-hidden="true">
      {(frontOnly ? boxLines : boxEdges).map(([a, b], i) => <line key={i}
        className={visibleKeys.has([a, b].sort((u, v) => u - v).join(':')) ? styles.boxEdge : styles.boxEdgeHidden}
        x1={boxPoints[a][0]} y1={boxPoints[a][1]} x2={boxPoints[b][0]} y2={boxPoints[b][1]} />)}
      {frontFace && frontFaceDiagonals.map(([a, b], i) => <line key={`diagonal-${i}`} className={styles.diagonal}
        x1={boxPoints[a][0]} y1={boxPoints[a][1]} x2={boxPoints[b][0]} y2={boxPoints[b][1]} />)}
    </g>}
  </svg>;
});
