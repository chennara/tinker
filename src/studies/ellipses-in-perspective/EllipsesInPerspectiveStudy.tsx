import { useRef, useState } from 'react';
import { Study } from '../../components/study/Study';
import { StudyQuiz, type StudyQuestion } from '../../components/study/StudyQuiz';
import styles from '../../components/study/Study.module.css';
import { EllipseProjectionDiagram } from './EllipseProjectionDiagram';
import './ellipses.css';

const questions = [
  { prompt: 'At 0° rotation, how do the perspective center and ellipse center relate?', answers: ['They coincide', 'They are farthest apart'], correctAnswer: 0, explanation: 'Face-on, the projected circle and ellipse have the same center.' },
  { prompt: 'How can you locate the perspective center in the drawing?', answers: ['At the square’s diagonal intersection', 'At the ellipse’s widest point'], correctAnswer: 0, explanation: 'The projected diagonals meet at the perspective center.' },
  { prompt: 'What defines the ellipse center?', answers: ['The intersection of its major and minor axes', 'The projected center of the original circle'], correctAnswer: 0, explanation: 'The ellipse center is where its own perpendicular axes cross.' },
  { prompt: 'Why can the ellipse center shift relative to the perspective center?', answers: ['Perspective changes the apparent size of nearer parts', 'The ellipse loses its symmetry'], correctAnswer: 0, explanation: 'Nearer parts appear larger, while the ellipse remains symmetrical about its own axes.' },
  { prompt: 'Which ellipse axis can help align a cylinder’s two ends?', answers: ['Either axis, depending on the cylinder’s orientation', 'Only the minor axis'], correctAnswer: 0, explanation: 'Use the axis that runs in the cylinder’s length direction. Depending on its orientation in the drawing, that can be the major or minor axis.' },
  { prompt: 'Where should the ellipse touch its surrounding square?', answers: ['At the four tangent points', 'At the four corners'], correctAnswer: 0, explanation: 'The curve touches each side at a tangent point and stays clear of the corners.' },
] as const satisfies readonly StudyQuestion[];

const steps = [
  [
    'Find the two centers',
    'The square’s diagonals meet at the perspective center. The ellipse center is where its major and minor axes cross. Watch it move as the circle rotates.',
    'Start at 0°, then change the rotation. Watch how the two centers relate.',
  ],
  [
    'Move the circle across',
    'The horizontal position slider moves the circle left or right at the same height. When it is face-on, this shifts its position but keeps it round. When it is rotated, its perspective can change too.',
    'Rotate the circle, hold that angle, then move it left or right. Notice how the ellipse changes.',
  ],
  [
    'Build a cylinder',
    'The minor axes of the end ellipses follow the cylinder’s centerline. Use them to line up the ends. The dashed line connects their perspective centers and shows the cylinder’s direction.',
    'Change the rotation and horizontal position. Follow where the straight sides touch each ellipse.',
  ],
];

export function EllipsesInPerspectiveStudy() {
  const [rotation, setRotation] = useState(0);
  const [position, setPosition] = useState(0);
  const [step, setStep] = useState(0);
  const [construction, setConstruction] = useState(true);
  const [axes, setAxes] = useState(true);
  const backButton = useRef<HTMLButtonElement>(null);
  const [title, copy, task] = steps[step];

  function changeStep(next: number) {
    setStep(next);
    setConstruction(next < 2);
    setAxes(true);
    if (next === steps.length - 1) backButton.current?.focus({ preventScroll: true });
  }

  function reset() {
    setRotation(0);
    setPosition(0);
    setConstruction(step < 2);
    setAxes(true);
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
    <div className={`${styles.studyRow} perspective-workspace`}>
      <section className={`${styles.paper} perspective-demo`} aria-labelledby="demo-title">
        <div className={styles.paperHeading}>
          <div><span className={styles.figureNumber}>Fig. 01</span><h2 id="demo-title">Rotate a circle</h2></div>
          <button type="button" className={`${styles.textButton} study-reset`} onClick={reset}>Reset view</button>
        </div>
        <EllipseProjectionDiagram rotation={rotation} position={position / 10} construction={construction} axes={axes} cylinder={step === 2} />
      </section>
      <aside className={`${styles.margin} perspective-guide`} aria-labelledby="guide-title">
        <div className={styles.note}>
          <p className={styles.sectionNumber}>Explore · {step + 1} of {steps.length}</p>
          <h3 id="guide-title">{title}</h3><p>{copy}</p><p className="guide-task">{task}</p>
        </div>
        <div className={`${styles.sliders} projection-controls`}>
          <label className={styles.sliderLabel} htmlFor="circle-tilt">Rotation <output>{rotation}°</output>
            <input id="circle-tilt" aria-label="Rotation" type="range" min="-78" max="78" value={rotation} onChange={event => setRotation(Number(event.target.value))} />
          </label>
          <label className={styles.sliderLabel} htmlFor="circle-position">Horizontal position <output>{(position / 10).toFixed(1)} units</output>
            <input id="circle-position" aria-label="Horizontal position" type="range" min="-12" max="12" step="1" value={position} aria-valuetext={`${(position / 10).toFixed(1)} units`} onChange={event => setPosition(Number(event.target.value))} />
          </label>
          <p className={`${styles.compactVisibility} projection-visibility`}>
            <button type="button" className={styles.textButton} aria-pressed={construction} onClick={() => setConstruction(!construction)}>{construction ? 'Hide construction' : 'Show construction'}</button> to follow the curve.<br />
            <button type="button" className={styles.textButton} aria-pressed={axes} onClick={() => setAxes(!axes)}>{axes ? 'Hide centers and axes' : 'Show centers and axes'}</button> to compare.<br />
          </p>
        </div>
        <div className="guide-navigation">
          <button ref={backButton} className={styles.textButton} type="button" disabled={step === 0} onClick={() => changeStep(step - 1)}>Back</button>
          {step < steps.length - 1 && <button className={styles.textButton} type="button" onClick={() => changeStep(step + 1)}>Next observation →</button>}
        </div>
      </aside>
    </div>
    <div className={`${styles.reading} perspective-notes`} aria-label="Drawing notes">
      <section><span className={styles.sectionNumber}>Notice / 01</span><h2>Shape and<br /><em>symmetry</em></h2>
        <p>The <strong>major axis</strong> is the ellipse’s longest diameter. The <strong>minor axis</strong> is its shortest. They cross at the ellipse center, and each divides the curve into matching halves.</p>
        <p>As the circle turns toward an edge-on view, the ellipse narrows. A circle has equal diameters; a narrow ellipse has a much shorter minor diameter.</p>
      </section>
      <section><span className={styles.sectionNumber}>Notice / 02</span><h2>One circle,<br /><em>two centers</em></h2>
        <p>The square’s diagonals always meet at the <strong>perspective center</strong>, where the original circle’s center appears in the drawing. The filled marker is the <strong>ellipse center</strong>, where the major and minor axes cross.</p>
        <p>As the circle rotates, the ellipse center moves left or right from the perspective center. Moving the rotated circle horizontally can also change the gap between the two centers. The ellipse stays symmetrical about its own axes.</p>
      </section>
      <section><span className={styles.sectionNumber}>Notice / 03</span><h2>Build the<br /><em>curve</em></h2>
        <p>The four <strong>tangent points</strong> are where the circle touches the square’s sides.</p>
        <p>Draw a smooth curve through these points, keeping it clear of the corners. They usually are not the ends of the ellipse’s axes.</p>
      </section>
      <section><span className={styles.sectionNumber}>Notice / 04</span><h2>Make a<br /><em>cylinder</em></h2>
        <p>A cylinder has two circular ends. The <strong>minor axis</strong> of each ellipse follows the cylinder’s centerline. Use it to line up the ends. The dashed line joins their perspective centers and shows the same direction.</p>
        <p>Compare the ends, then draw the two straight sides where they meet the ellipses. The rear circle is dashed so you can see it through the cylinder.</p>
      </section>
    </div>
    <StudyQuiz questions={questions} />
  </Study>;
}
