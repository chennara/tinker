import { useState } from 'react';
import { RangeControl, formatDegrees } from '../../components/controls/RangeControl';
import { VisibilityToggle } from '../../components/controls/VisibilityToggle';
import controls from '../../components/controls/ControlGroup.module.css';
import { Study } from '../../components/study/Study';
import { StudyExplore, type StudyObservation } from '../../components/study/StudyExplore';
import { StudyQuiz, type StudyQuestion } from '../../components/study/StudyQuiz';
import styles from '../../components/study/Study.module.css';
import { EllipseProjectionDiagram } from './EllipseProjectionDiagram';
import ellipse from './ellipses.module.css';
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
  layers: { construction: boolean; centers: boolean; axes: boolean };
  pose: { rotationX: number; rotationY: number; position: number };
  showYRotationControl: boolean;
  showPositionControl: boolean;
}

const observations = [
  {
    id: "rotate",
    mode: "circle",
    figureTitle: "Turn a circle",
    title: "Watch the shape change",
    copy: "The circle stays the same shape as it turns. Its drawing becomes an ellipse that looks narrower toward edge-on.",
    task: "Rotate the circle slowly away from 0°. Watch the ellipse flatten, then bring it back to round.",
    showReset: true,
    showYRotationControl: false,
    showPositionControl: false,
    pose: { rotationX: 0, rotationY: 0, position: 0 },
    layers: {
      construction: false,
      centers: false,
      axes: false
    }
  },
  {
    id: "centers",
    mode: "circle",
    figureTitle: "One circle, two centers",
    title: "Compare the two centers",
    copy: <>The open marker is the <strong>perspective center</strong>, where the circle’s real center appears. Find it where the square’s diagonals cross. The filled marker is the <strong>ellipse center</strong>, the middle of the oval on the page.</>,
    task: "At 0° on both rotations, the centers meet. Rotate around X, then around Y separately, to see how they move apart.",
    showReset: true,
    showYRotationControl: true,
    showPositionControl: false,
    pose: { rotationX: 0, rotationY: 0, position: 0 },
    layers: {
      construction: true,
      centers: true,
      axes: false
    }
  },
  {
    id: "move",
    mode: "circle",
    figureTitle: "Move the circle",
    title: "Move the circle across",
    copy: "Moving the tilted circle changes how directly you see its face. A rounder ellipse looks more open.",
    task: "Move the circle from left to right. Watch the ellipse become more open. Then try the two rotation controls.",
    showReset: true,
    showYRotationControl: true,
    showPositionControl: true,
    pose: { rotationX: 0, rotationY: 45, position: ellipseControls.position.min },
    layers: {
      construction: true,
      centers: true,
      axes: false
    }
  }
] as const satisfies readonly EllipseObservation[];

export function EllipsesInPerspectiveStudy() {
  const [rotationX, setRotationX] = useState<number>(observations[0].pose.rotationX);
  const [rotationY, setRotationY] = useState<number>(observations[0].pose.rotationY);
  const [position, setPosition] = useState<number>(observations[0].pose.position);
  const [step, setStep] = useState(0);
  const [construction, setConstruction] = useState<boolean>(observations[0].layers.construction);
  const [centers, setCenters] = useState<boolean>(observations[0].layers.centers);
  const [axes, setAxes] = useState<boolean>(observations[0].layers.axes);
  const observation = observations[step];
  const drawingPosition = observation.showPositionControl ? position : ellipseControls.position.initial;
  const pose = { rotationX, rotationY, distance: ellipseScene.distance, horizontalPosition: drawingPosition * ellipseControls.position.unitsPerStep };
  const plane = projectCircle(pose);
  const distinctAxes = hasDistinctAxes(plane);

  function changeStep(next: number) {
    setStep(next);
    restoreObservation(observations[next]);
  }

  function restoreObservation(observation: EllipseObservation) {
    setRotationX(observation.pose.rotationX);
    setRotationY(observation.pose.rotationY);
    setPosition(observation.pose.position);
    setConstruction(observation.layers.construction);
    setCenters(observation.layers.centers);
    setAxes(observation.layers.axes);
  }

  return <Study
    id="perspective-title"
    label="02 / Ellipses"
    title={<>Ellipses in<br /><em>perspective</em></>}
    description="See how a circle changes as it rotates."
    className={`${ellipse.study} ${distinctAxes ? '' : ellipse.equalAxes}`}
    introductionClassName={ellipse.introduction}
    introduction={<p>Turn a circle to see how its drawing changes. Then compare its two centers and move it across the view.</p>}
  >
    <StudyExplore observation={observation} index={step} total={observations.length}
      onNavigate={changeStep} onReset={() => restoreObservation(observation)} hideNextAtEnd
      className={ellipse.workspace}
      controls={
        <div className={`${controls.sliders} ${ellipse.controls}`}>
          <RangeControl label={observation.showYRotationControl ? 'Rotate around X' : 'Rotate the circle'} value={rotationX} min={ellipseControls.rotation.min} max={ellipseControls.rotation.max}
            onChange={setRotationX} formatValue={formatDegrees} />
          {observation.showYRotationControl && <RangeControl label="Rotate around Y" value={rotationY} min={ellipseControls.rotation.min} max={ellipseControls.rotation.max}
            onChange={setRotationY} formatValue={formatDegrees} />}
          {observation.showPositionControl && <RangeControl label="Move left or right" value={position}
            min={ellipseControls.position.min} max={ellipseControls.position.max} step={ellipseControls.position.step}
            onChange={setPosition} formatValue={value => `${(value * ellipseControls.position.unitsPerStep).toFixed(1)} units`} />}
          {observation.id !== 'rotate' && <p className={controls.visibility}>
            <VisibilityToggle label="construction" visible={construction} onToggle={() => setConstruction(current => !current)} /> to follow the curve.<br />
            <VisibilityToggle label="centers" visible={centers} onToggle={() => setCenters(current => !current)} /> to compare.
            {observation.showPositionControl && <><br /><VisibilityToggle label="ellipse axes" visible={axes} onToggle={() => setAxes(current => !current)} /></>}
          </p>}
          {observation.showPositionControl && axes && <p className={ellipse.axisNote}>The <span className={ellipse.majorAxis}>major axis</span> is the longest diameter. The <span className={ellipse.minorAxis}>minor axis</span> is the shortest. They cross at the ellipse center.</p>}
        </div>
      }
    >
      <EllipseProjectionDiagram plane={plane} construction={construction} centers={centers} axes={axes} tangents={observation.showPositionControl} />
    </StudyExplore>
    <div className={styles.reading} aria-label="Drawing notes">
      <section><span className={styles.sectionNumber}>Notice / 01</span><h2>Shape and<br /><em>symmetry</em></h2>
        <p>The ellipse’s longest and shortest diameters are its major and minor axes. Each divides the curve into two matching halves.</p>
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
