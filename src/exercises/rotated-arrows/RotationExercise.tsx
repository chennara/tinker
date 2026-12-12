import { useMemo, useState } from 'react';
import { Arrow } from './components/Arrow';
import { VanishingPointStudy } from './components/VanishingPointStudy';
import { makeView } from './model/visibility';
import styles from './rotation.module.css';

interface Position { id: string; name: string; x: number; y: number; row: number; column: number }
const angles = [0, 45, 70, 90] as const;
const positions: readonly Position[] = angles.flatMap((y, row) => angles.map((x, column) => ({
  id: `x${x}-y${y}`,
  name: x === 0 && y === 0 ? 'Original' : x === 0 ? `Y ${y}°` : y === 0 ? `X ${x}°` : `X ${x}° and Y ${y}°`,
  x, y, row: 4 - row, column: column + 1,
})));
export function RotationExercise() {
  const [extendEdges, setExtendEdges] = useState(false);
  const [construction, setConstruction] = useState(false);
  const [showArrow, setShowArrow] = useState(true);
  const [playX, setPlayX] = useState(0);
  const [playY, setPlayY] = useState(0);
  const [highlightFace, setHighlightFace] = useState(false);
  const [hoverFace, setHoverFace] = useState(false);
  const broadFaceVisible = useMemo(() => makeView(playX, playY).faces.some(face => face.id === 'front' && face.visible), [playX, playY]);
  function toggleArrow() {
    if (showArrow) setConstruction(true);
    setShowArrow(!showArrow);
  }
  function toggleConstruction() {
    if (construction) setShowArrow(true);
    setConstruction(!construction);
  }
  const visibilityNotes = <>
    <p>The arrow fits inside a box that turns with it. <button className={styles.textButton} aria-pressed={construction} onClick={toggleConstruction}>{construction ? 'Hide construction' : 'Show construction'}</button>. Compare the shape with its guides.</p>
    <p>Want to follow just the box? <button className={styles.textButton} aria-pressed={!showArrow} onClick={toggleArrow}>{showArrow ? 'Hide the arrow' : 'Show the arrow'}</button>.</p>
  </>;
  return <section className={styles.exercise} aria-labelledby="rotation-title">
    <header className={styles.heading}>
      <div className={styles.titleBlock}><p className={styles.kicker}>Perspective studies <span>01 / Rotation</span></p><h1 id="rotation-title">Rotated<br /><em>arrows</em></h1><p className={styles.deck}>Compare the same solid at different rotations.</p></div>
    </header>
    <div className={styles.introduction}><p>The arrow’s dimensions stay fixed. Its projected proportions, visible faces and edge directions change as it turns.</p></div>
    <section className={styles.gridSection} aria-label="Observe the same arrow turning">
    <p className={styles.gridLead}>Start at the bottom left. X rotation increases across the columns. Y rotation increases up the rows. Combined rotations apply Y first, then X.</p>
    <div className={styles.studyRow}>
      <div className={styles.paper}>
        <div className={styles.paperHeading}><div><span className={styles.figureNumber}>Fig. 01</span><h2>One arrow, different views</h2></div></div>
        <div className={styles.scrollRegion} tabIndex={0} aria-label="Rotation grid. Scroll horizontally on smaller screens.">
          <div className={styles.board}>
            {angles.map((angle, index) => <span key={`y-${angle}`} className={styles.gridAngle} style={{ gridColumn: 1, gridRow: 4 - index }} aria-label={`Y rotation ${angle} degrees`}>{angle}°</span>)}
            {angles.map((angle, index) => <span key={`x-${angle}`} className={styles.gridAngle} style={{ gridColumn: index + 2, gridRow: 5 }} aria-label={`X rotation ${angle} degrees`}>{angle}°</span>)}
            {positions.map(position => <div key={position.id} className={styles.cell}
              style={{ gridColumn: position.column + 1, gridRow: position.row }}>
              <Arrow x={position.x} y={position.y} label={position.name} construction={construction} showArrow={showArrow} />
            </div>)}
          </div>
        </div>
      </div>
      <aside className={styles.margin} aria-label="Notes for reading the rotation grid">
        <div className={styles.note}><h3>What stays the same?</h3><p>Follow the large front face across the bottom row. It looks narrower as more of the side comes into view. The arrow’s real width, length and thickness stay the same.</p>{visibilityNotes}<small>The dashed lines are drawing guides. We show them through the arrow so you can follow the whole box.</small></div>
      </aside>
    </div>
    </section>
    <div className={styles.reading}>
      <section><span className={styles.sectionNumber}>Notice / 01</span><h2>Proportions<br /><em>and visible faces</em></h2>
        <p>Compare the original with the arrows above it. The tip and base appear closer together in the drawing as Y increases. The arrow has the same real length in every view. This apparent shortening is <em>foreshortening</em>.</p>
        <p>Across the bottom row, the arrow-shaped face becomes narrower while a side comes into view. At 90°, you see the side. The large face still exists, but you can no longer see it from this view.</p>
        <p>Think of a book turning from its cover to its spine. The visible surfaces change in the same way. When drawing the arrow, show the faces you can see. Keep hidden faces behind the solid.</p>
      </section>
      <section><span className={styles.sectionNumber}>Notice / 02</span><h2>Edges and<br /><em>vanishing points</em></h2>
        <p>The box helps you follow the arrow’s edge directions. Its opposite edges are parallel in 3D, but some appear to converge in the drawing. Extend one set of these edges and the lines meet at a <em>vanishing point</em>.</p>
        <p>In this example, the two dark edges belong to the same direction. <button className={styles.textButton} aria-pressed={extendEdges} onClick={() => setExtendEdges(!extendEdges)}>{extendEdges ? 'Hide the extensions' : 'Extend these edges'}</button>. Their extensions meet at the same point.</p>
        <VanishingPointStudy extended={extendEdges} />
        <p>Other edge directions have their own vanishing points. As the box turns, those points move. Some fall far outside the drawing. A direction parallel to the picture plane has its vanishing point at infinity, so its projected edges remain parallel.</p>
      </section>
    </div>
    <section className={styles.playground} aria-labelledby="playground-title">
      <h2 id="playground-title" className={styles.explorationTitle}>Explore a rotation</h2>
      <p className={styles.gridLead}>Choose an angle between two examples in the grid. Predict how the face and its edges will change, then adjust the sliders and compare.</p>
      <div className={styles.studyRow}>
        <div className={styles.paper}>
          <div className={styles.paperHeading}><div><span className={styles.figureNumber}>Fig. 02</span><h3>Guess, then turn</h3></div><button className={styles.textButton} onClick={() => {setPlayX(0);setPlayY(0);}}>Back to original</button></div>
          <p className={styles.poseCaption} aria-live="polite">{playX === 0 && playY === 0 ? 'Original position' : `X ${playX}° · Y ${playY}°`}</p><div className={styles.interactiveDrawing}><Arrow x={playX} y={playY} label="Interactive arrow" construction={construction} showArrow={showArrow} highlightFront={highlightFace || hoverFace} /></div>
        </div>
        <aside className={styles.margin} aria-label="Interactive rotation controls and notes">
          <div className={styles.note}><h3>Before you move it</h3><p>Will the arrow-shaped face look wider or narrower as X turns? Guess, then move the slider.</p>
            <div className={styles.sliders}>
              <label className={styles.sliderLabel}>X rotation <output>{playX}°</output><input aria-label="X rotation" type="range" min="0" max="90" step="1" value={playX} onChange={event => {setPlayX(Number(event.target.value));}} /></label>
              <label className={styles.sliderLabel}>Y rotation <output>{playY}°</output><input aria-label="Y rotation" type="range" min="0" max="90" step="1" value={playY} onChange={event => {setPlayY(Number(event.target.value));}} /></label>
            </div>
          </div>
          <p className={styles.compactVisibility}><button className={styles.textButton} aria-pressed={construction} onClick={toggleConstruction}>{construction ? 'Hide construction' : 'Show construction'}</button> to follow the box.<br /><button className={styles.textButton} aria-pressed={!showArrow} onClick={toggleArrow}>{showArrow ? 'Hide the arrow' : 'Show the arrow'}</button> to compare.</p>
        </aside>
      </div>
      <div className={styles.figureNotes}>
            <p className={styles.observation}>{playX === 0 && playY === 0 ? 'Start with Y at 0°. Move X slowly and compare what happens with your guess.' : playY === 0 ? 'The arrow-shaped face gets narrower as X turns. Its real width stays the same.' : playX === 0 ? 'The tip and base appear closer together as Y increases. The near end also looks larger than the far end. Can you spot both changes?' : 'Both turns are active. Try reducing one angle. Which face do you expect to see more of?'}</p>
          <div className={styles.note}><p>Follow the <button className={styles.textButton} aria-pressed={highlightFace} onMouseEnter={() => setHoverFace(true)} onMouseLeave={() => setHoverFace(false)} onFocus={() => setHoverFace(true)} onBlur={() => setHoverFace(false)} onClick={() => {setHighlightFace(!highlightFace);setShowArrow(true);}}>arrow-shaped face</button> as it turns. Hover over the words, or tap to keep it marked.</p><small>{(highlightFace || hoverFace) && !showArrow ? 'Show the arrow to follow its arrow-shaped face.' : (highlightFace || hoverFace) && !broadFaceVisible ? 'The arrow-shaped face has turned out of view. Reduce an angle to find it again.' : 'The darker outline follows that one flat surface through the turns.'}</small></div>
      </div>

    </section>
  </section>;
}
