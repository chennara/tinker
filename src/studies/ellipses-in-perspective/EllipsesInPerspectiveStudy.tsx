import { useState } from 'react';
import { Study } from '../../components/study/Study';
import { StudyExplore, type StudyObservation } from '../../components/study/StudyExplore';
import { StudyQuiz, type StudyQuestion } from '../../components/study/StudyQuiz';
import styles from '../../components/study/Study.module.css';
import { EllipseProjectionDiagram } from './EllipseProjectionDiagram';
import './ellipses.css';
import { ellipseControls, ellipseScene } from './settings';
import { hasDistinctAxes, projectCircle } from './geometry';

const questions = [
  { prompt: 'At 0° on both rotation controls, how do the perspective center and ellipse center relate?', answers: ['They coincide', 'They are farthest apart'], correctAnswer: 0, explanation: 'Face-on, the projected circle and ellipse have the same center.' },
  { prompt: 'How can you locate the perspective center in the drawing?', answers: ['At the square’s diagonal intersection', 'At the ellipse’s widest point'], correctAnswer: 0, explanation: 'The projected diagonals meet at the perspective center.' },
  { prompt: 'What defines the ellipse center?', answers: ['The intersection of its major and minor axes', 'The projected center of the original circle'], correctAnswer: 0, explanation: 'The ellipse center is where its own perpendicular axes cross.' },
  { prompt: 'Why can the ellipse center shift relative to the perspective center?', answers: ['Perspective changes the apparent size of nearer parts', 'The ellipse loses its symmetry'], correctAnswer: 0, explanation: 'Nearer parts appear larger, while the ellipse remains symmetrical about its own axes.' },
  { prompt: 'Where should the ellipse touch its surrounding square?', answers: ['At the four tangent points', 'At the four corners'], correctAnswer: 0, explanation: 'The curve touches each side at a tangent point and stays clear of the corners.' },
] as const satisfies readonly StudyQuestion[];

interface EllipseObservation extends StudyObservation<'circle'> {
  layers: { construction: boolean; axes: boolean };
  showPositionControl: boolean;
}

const observations = [
  {
    id: "rotate",
    mode: "circle",
    figureTitle: "Rotate a circle",
    title: "Find the two centers",
    copy: <>The square’s diagonals meet at the perspective center. The <span className="ellipse-major-axis">major axis</span> is the ellipse’s longest diameter and the <span className="ellipse-minor-axis">minor axis</span> its shortest. They cross at the ellipse center. With both rotations at 0°, the diameters are equal.</>,
    task: "Start with both rotations at 0°. Change X rotation, then try Y rotation on its own. Follow the axes and compare the two centers.",
    showReset: true,
    showPositionControl: false,
    layers: {
      construction: true,
      axes: true
    }
  },
  {
    id: "move",
    mode: "circle",
    figureTitle: "Move the circle",
    title: "Move the circle across",
    copy: <>After you rotate the circle, moving it left or right changes how directly you see its face. Compare the <span className="ellipse-minor-axis">minor axis</span> with the <span className="ellipse-major-axis">major axis</span>. The closer their lengths, the rounder and more open the ellipse appears.</>,
    task: "Set X rotation to 0° and Y rotation to 45°, then move Horizontal position from left to right. The ellipse becomes rounder and more open. With both rotations at 0°, it stays round as it moves.",
    showReset: true,
    showPositionControl: true,
    layers: {
      construction: true,
      axes: true
    }
  }
] as const satisfies readonly EllipseObservation[];

export function EllipsesInPerspectiveStudy() {
  const [rotationX, setRotationX] = useState<number>(ellipseControls.rotation.initial);
  const [rotationY, setRotationY] = useState<number>(ellipseControls.rotation.initial);
  const [position, setPosition] = useState<number>(ellipseControls.position.initial);
  const [step, setStep] = useState(0);
  const [construction, setConstruction] = useState<boolean>(observations[0].layers.construction);
  const [axes, setAxes] = useState<boolean>(observations[0].layers.axes);
  const observation = observations[step];
  const drawingPosition = observation.showPositionControl ? position : ellipseControls.position.initial;
  const pose = { rotationX, rotationY, distance: ellipseScene.distance, horizontalPosition: drawingPosition * ellipseControls.position.unitsPerStep };
  const plane = projectCircle(pose);
  const distinctAxes = hasDistinctAxes(plane);

  function changeStep(next: number) {
    setStep(next);
    setConstruction(observations[next].layers.construction);
    setAxes(observations[next].layers.axes);
  }

  function reset() {
    setRotationX(ellipseControls.rotation.initial);
    setRotationY(ellipseControls.rotation.initial);
    setPosition(ellipseControls.position.initial);
    setConstruction(observation.layers.construction);
    setAxes(observation.layers.axes);
  }

  return <Study
    id="perspective-title"
    label="02 / Ellipses"
    title={<>Ellipses in<br /><em>perspective</em></>}
    description="See how a circle changes as it rotates."
    className={`perspective-study${distinctAxes ? '' : ' ellipse-equal-axes'}`}
    introductionClassName="perspective-introduction"
    introduction={<>
      <p>Follow the circle as it rotates. Its drawing changes from round to elliptical. The square around it gives you a guide for shaping the curve and placing its center.</p>
      <p>Rotate the circle, then move it left or right at the same height. Notice how the ellipse changes.</p>
    </>}
  >
    <StudyExplore observation={observation} index={step} total={observations.length}
      onNavigate={changeStep} onReset={reset} hideNextAtEnd navigationFocus="back-at-end"
      className="perspective-workspace" figureClassName="perspective-demo"
      controls={
        <div className={`${styles.sliders} projection-controls`}>
          <label className={styles.sliderLabel} htmlFor="circle-rotation-x">X rotation <output>{rotationX}°</output>
            <input id="circle-rotation-x" aria-label="X rotation" type="range" min={ellipseControls.rotation.min} max={ellipseControls.rotation.max} value={rotationX} onChange={event => setRotationX(Number(event.target.value))} />
          </label>
          <label className={styles.sliderLabel} htmlFor="circle-rotation-y">Y rotation <output>{rotationY}°</output>
            <input id="circle-rotation-y" aria-label="Y rotation" type="range" min={ellipseControls.rotation.min} max={ellipseControls.rotation.max} value={rotationY} onChange={event => setRotationY(Number(event.target.value))} />
          </label>
          {observation.showPositionControl && <label className={styles.sliderLabel} htmlFor="circle-position">Horizontal position <output>{(position * ellipseControls.position.unitsPerStep).toFixed(1)} units</output>
            <input id="circle-position" aria-label="Horizontal position" type="range" min={ellipseControls.position.min} max={ellipseControls.position.max} step={ellipseControls.position.step} value={position} aria-valuetext={`${(position * ellipseControls.position.unitsPerStep).toFixed(1)} units`} onChange={event => setPosition(Number(event.target.value))} />
          </label>}
          <p className={`${styles.compactVisibility} projection-visibility`}>
            <button type="button" className={styles.textButton} aria-pressed={construction} onClick={() => setConstruction(!construction)}>{construction ? 'Hide construction' : 'Show construction'}</button> to follow the curve.<br />
            <button type="button" className={styles.textButton} aria-pressed={axes} onClick={() => setAxes(!axes)}>{axes ? 'Hide centers and axes' : 'Show centers and axes'}</button> to compare.<br />
          </p>
        </div>
      }
    >
      <EllipseProjectionDiagram plane={plane} construction={construction} axes={axes} />
    </StudyExplore>
    <div className={`${styles.reading} perspective-notes`} aria-label="Drawing notes">
      <section><span className={styles.sectionNumber}>Notice / 01</span><h2>Shape and<br /><em>symmetry</em></h2>
        <p>Each axis divides the ellipse into two matching halves. The curve stays symmetrical about its axes as they turn with the ellipse.</p>
        <p>Rotation sends part of the circle’s diameter into depth, so it appears shorter in the drawing. As the view approaches edge-on, the ellipse narrows.</p>
      </section>
      <section><span className={styles.sectionNumber}>Notice / 02</span><h2>One circle,<br /><em>two centers</em></h2>
        <p>The square’s diagonals always meet at the <strong>perspective center</strong>, where the original circle’s center appears in the drawing. The filled marker is the <strong>ellipse center</strong>, where the major and minor axes cross.</p>
        <p>As the circle rotates around X and Y, the ellipse center can move vertically and horizontally from the perspective center. Moving the rotated circle horizontally can also change the gap between the two centers. The ellipse stays symmetrical about its own axes.</p>
      </section>
      <section><span className={styles.sectionNumber}>Notice / 03</span><h2>Build the<br /><em>curve</em></h2>
        <p>The four <strong>tangent points</strong> are where the circle touches the square’s sides.</p>
        <p>Draw a smooth curve through these points, keeping it clear of the corners. They usually are not the ends of the ellipse’s axes.</p>
      </section>
    </div>
    <StudyQuiz questions={questions} />
  </Study>;
}
