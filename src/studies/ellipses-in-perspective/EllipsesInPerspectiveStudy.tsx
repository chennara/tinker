import { useState } from 'react';
import { Study } from '../../components/study/Study';
import { StudyExplore, type StudyObservation } from '../../components/study/StudyExplore';
import { StudyQuiz, type StudyQuestion } from '../../components/study/StudyQuiz';
import styles from '../../components/study/Study.module.css';
import { EllipseProjectionDiagram } from './EllipseProjectionDiagram';
import './ellipses.css';
import { ellipseControls } from './settings';

const questions = [
  { prompt: 'At 0° rotation, how do the perspective center and ellipse center relate?', answers: ['They coincide', 'They are farthest apart'], correctAnswer: 0, explanation: 'Face-on, the projected circle and ellipse have the same center.' },
  { prompt: 'How can you locate the perspective center in the drawing?', answers: ['At the square’s diagonal intersection', 'At the ellipse’s widest point'], correctAnswer: 0, explanation: 'The projected diagonals meet at the perspective center.' },
  { prompt: 'What defines the ellipse center?', answers: ['The intersection of its major and minor axes', 'The projected center of the original circle'], correctAnswer: 0, explanation: 'The ellipse center is where its own perpendicular axes cross.' },
  { prompt: 'Why can the ellipse center shift relative to the perspective center?', answers: ['Perspective changes the apparent size of nearer parts', 'The ellipse loses its symmetry'], correctAnswer: 0, explanation: 'Nearer parts appear larger, while the ellipse remains symmetrical about its own axes.' },
  { prompt: 'Which ellipse axis can help align a cylinder’s two ends?', answers: ['Either axis, depending on the cylinder’s orientation', 'Only the minor axis'], correctAnswer: 0, explanation: 'Use the axis that runs in the cylinder’s length direction. Depending on its orientation in the drawing, that can be the major or minor axis.' },
  { prompt: 'Where should the ellipse touch its surrounding square?', answers: ['At the four tangent points', 'At the four corners'], correctAnswer: 0, explanation: 'The curve touches each side at a tangent point and stays clear of the corners.' },
] as const satisfies readonly StudyQuestion[];

interface EllipseObservation extends StudyObservation<'circle' | 'cylinder'> {
  layers: { construction: boolean; axes: boolean };
}

const observations = [
  {
    id: "rotate",
    mode: "circle",
    figureTitle: "Rotate a circle",
    title: "Find the two centers",
    copy: "The square’s diagonals meet at the perspective center. The ellipse center is where its major and minor axes cross. Watch it move as the circle rotates.",
    task: "Start at 0°, then change the rotation. Watch how the two centers relate.",
    showReset: true,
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
    copy: "After you rotate the circle, moving it left or right changes how directly you see its face. The ellipse can look rounder or flatter. This is its openness. Rounder means more open. Flatter means less open.",
    task: "Set rotation to 45°, keep it fixed and move Horizontal position from left to right. The ellipse becomes rounder and more open. At 0° rotation, it stays round as it moves.",
    showReset: true,
    layers: {
      construction: true,
      axes: true
    }
  },
  {
    id: "cylinder",
    mode: "cylinder",
    figureTitle: "Construct a cylinder",
    title: "Construct a cylinder",
    copy: "The minor axes of the end ellipses follow the cylinder’s centerline. Use them to line up the ends. The dashed line connects their perspective centers and shows the cylinder’s direction.",
    task: "Change the rotation and horizontal position. Follow where the straight sides touch each ellipse.",
    showReset: true,
    layers: {
      construction: false,
      axes: true
    }
  }
] as const satisfies readonly EllipseObservation[];

export function EllipsesInPerspectiveStudy() {
  const [rotation, setRotation] = useState<number>(ellipseControls.rotation.initial);
  const [position, setPosition] = useState<number>(ellipseControls.position.initial);
  const [step, setStep] = useState(0);
  const [construction, setConstruction] = useState<boolean>(observations[0].layers.construction);
  const [axes, setAxes] = useState<boolean>(observations[0].layers.axes);
  const observation = observations[step];

  function changeStep(next: number) {
    setStep(next);
    setConstruction(observations[next].layers.construction);
    setAxes(observations[next].layers.axes);
  }

  function reset() {
    setRotation(ellipseControls.rotation.initial);
    setPosition(ellipseControls.position.initial);
    setConstruction(observation.layers.construction);
    setAxes(observation.layers.axes);
  }

  return <Study
    id="perspective-title"
    label="02 / Ellipses"
    title={<>Ellipses in<br /><em>perspective</em></>}
    description="See how a circle changes as it rotates."
    className="perspective-study"
    introductionClassName="perspective-introduction"
    introduction={<>
      <p>Follow the circle as it rotates. Its drawing changes from round to elliptical. The square around it gives you a guide for shaping the curve and placing its center. Then connect two ellipses to draw a cylinder.</p>
      <p>Rotate the circle, then move it left or right at the same height. Notice how the ellipse changes.</p>
    </>}
  >
    <StudyExplore observation={observation} index={step} total={observations.length}
      onNavigate={changeStep} onReset={reset} hideNextAtEnd navigationFocus="back-at-end"
      className="perspective-workspace" figureClassName="perspective-demo"
      controls={
        <div className={`${styles.sliders} projection-controls`}>
          <label className={styles.sliderLabel} htmlFor="circle-tilt">Rotation <output>{rotation}°</output>
            <input id="circle-tilt" aria-label="Rotation" type="range" min={ellipseControls.rotation.min} max={ellipseControls.rotation.max} value={rotation} onChange={event => setRotation(Number(event.target.value))} />
          </label>
          <label className={styles.sliderLabel} htmlFor="circle-position">Horizontal position <output>{(position * ellipseControls.position.unitsPerStep).toFixed(1)} units</output>
            <input id="circle-position" aria-label="Horizontal position" type="range" min={ellipseControls.position.min} max={ellipseControls.position.max} step={ellipseControls.position.step} value={position} aria-valuetext={`${(position * ellipseControls.position.unitsPerStep).toFixed(1)} units`} onChange={event => setPosition(Number(event.target.value))} />
          </label>
          <p className={`${styles.compactVisibility} projection-visibility`}>
            <button type="button" className={styles.textButton} aria-pressed={construction} onClick={() => setConstruction(!construction)}>{construction ? 'Hide construction' : 'Show construction'}</button> to follow the curve.<br />
            <button type="button" className={styles.textButton} aria-pressed={axes} onClick={() => setAxes(!axes)}>{axes ? 'Hide centers and axes' : 'Show centers and axes'}</button> to compare.<br />
          </p>
        </div>
      }
    >
      <EllipseProjectionDiagram rotation={rotation} position={position * ellipseControls.position.unitsPerStep} construction={construction} axes={axes} cylinder={observation.mode === 'cylinder'} />
    </StudyExplore>
    <div className={`${styles.reading} perspective-notes`} aria-label="Drawing notes">
      <section><span className={styles.sectionNumber}>Notice / 01</span><h2>Shape and<br /><em>symmetry</em></h2>
        <p>The <strong>major axis</strong> is the ellipse’s longest diameter. The <strong>minor axis</strong> is its shortest. They cross at the ellipse center, and each divides the curve into matching halves.</p>
        <p>As the circle turns toward an edge-on view, the ellipse narrows. A circle has equal diameters. A narrow ellipse has a much shorter minor diameter.</p>
      </section>
      <section><span className={styles.sectionNumber}>Notice / 02</span><h2>One circle,<br /><em>two centers</em></h2>
        <p>The square’s diagonals always meet at the <strong>perspective center</strong>, where the original circle’s center appears in the drawing. The filled marker is the <strong>ellipse center</strong>, where the major and minor axes cross.</p>
        <p>As the circle rotates, the ellipse center moves left or right from the perspective center. Moving the rotated circle horizontally can also change the gap between the two centers. The ellipse stays symmetrical about its own axes.</p>
      </section>
      <section><span className={styles.sectionNumber}>Notice / 03</span><h2>Build the<br /><em>curve</em></h2>
        <p>The four <strong>tangent points</strong> are where the circle touches the square’s sides.</p>
        <p>Draw a smooth curve through these points, keeping it clear of the corners. They usually are not the ends of the ellipse’s axes.</p>
      </section>
      <section><span className={styles.sectionNumber}>Notice / 04</span><h2>Construct a<br /><em>cylinder</em></h2>
        <p>A cylinder has two circular ends. The <strong>minor axis</strong> of each ellipse follows the cylinder’s centerline. Use it to line up the ends. The dashed line joins their perspective centers and shows the same direction.</p>
        <p>Compare the ends, then draw the two straight sides where they meet the ellipses. The rear circle is dashed so you can see it through the cylinder.</p>
      </section>
    </div>
    <StudyQuiz questions={questions} />
  </Study>;
}
