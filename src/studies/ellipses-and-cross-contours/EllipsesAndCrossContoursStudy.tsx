import { useState } from 'react';
import { Study } from '../../components/study/Study';
import { StudyExplore, type StudyObservation } from '../../components/study/StudyExplore';
import { StudyPractice } from '../../components/study/StudyPractice';
import study from '../../components/study/Study.module.css';
import { ContourDiagram, type View } from './ContourDiagram';
import styles from './contours.module.css';
import { contourControls } from './settings';

interface ContourObservation extends StudyObservation<View> {
  showFarArcs: boolean;
  showConstructionBox: boolean;
}

const observations = [
  { id: 'vertical', mode: 'vertical', showReset: false, showFarArcs: true, showConstructionBox: false, figureTitle: 'Above and below eye level', title: 'Compare the curves', copy: 'The cross-contour lines follow equal-sized circles around the cylinder. The solid curves show the near side. Above eye level they bow upward. Below it they bow downward. At eye level they appear straight.', task: 'Compare the solid curves above, at and below eye level. Hide the far arcs to follow only the near surface.' },
  { id: 'construction', mode: 'vertical', showReset: false, showFarArcs: true, showConstructionBox: true, figureTitle: 'Bound the cylinder with a box', title: 'Read the curves inside the box', copy: 'The same cylinder now sits inside a construction box. Its square ends bound the circular ends, while its long edges follow the cylinder’s direction. Use this frame to read how the near arcs bend above and below eye level.', task: 'Compare the curves against the box’s straight edges. Hide the box to check the same curves on their own.' },
  { id: 'receding', mode: 'receding', showReset: true, showFarArcs: false, showConstructionBox: true, figureTitle: 'Into depth', title: 'Look along the cylinder', copy: 'These circular sections are equally spaced along a straight cylinder. Toward the far end, their spacing compresses and their major diameters get shorter. Their minor diameters can grow, making the farther ellipses wider and more open. Each section is seen from a different viewing direction.', task: 'Try 65° and compare the near and far ellipses. The far one is shorter but wider. Hide the box to follow the cylinder’s straight outer contours, which touch every ring.' },
] as const satisfies readonly ContourObservation[];

export function EllipsesAndCrossContoursStudy() {
  const [step, setStep] = useState(0);
  const [angle, setAngle] = useState<number>(contourControls.turn.initial);
  const [direction, setDirection] = useState(true);
  const [rear, setRear] = useState(true);
  const [construction, setConstruction] = useState<Record<View, boolean>>({ vertical: true, receding: true });
  const observation = observations[step];

  function reset() {
    setAngle(contourControls.turn.initial);
    setDirection(true);
    setRear(true);
    setConstruction({ vertical: true, receding: true });
  }

  return <Study id="contours-title" label="03 / Cross-contours"
    title={<>Ellipses and<br /><em>cross-contours</em></>}
    description="Compare cylinder curves above and below eye level."
    introductionClassName={styles.introduction}
    introduction={<>
      <p>Cross-contour lines wrap around a form to describe its surface. Here, they follow circles around a cylinder. Near eye level, the curves look flatter. Farther above or below it, they bend more.</p>
      <p>Compare the cross-contours above, at and below eye level, then use a construction box to follow their curves. Finally, turn the cylinder and compare their size and spacing.</p>
    </>}
  >
    <StudyExplore observation={observation} index={step} total={observations.length}
      onNavigate={setStep} onReset={reset}
      controls={
        <div className={styles.controls}>
          {observation.mode === 'receding' && <label className={study.sliderLabel} htmlFor="contours-angle">Rotate <output>{angle}°</output>
            <input id="contours-angle" type="range" min={contourControls.turn.min} max={contourControls.turn.max} value={angle} onChange={event => setAngle(Number(event.target.value))} />
          </label>}
          {observation.showConstructionBox && <p><button type="button" className={study.textButton} aria-pressed={construction[observation.mode]} onClick={() => setConstruction(current => ({ ...current, [observation.mode]: !current[observation.mode] }))}>{construction[observation.mode] ? 'Hide' : 'Show'} construction box</button></p>}
          <p><button type="button" className={study.textButton} aria-pressed={direction} onClick={() => setDirection(!direction)}>{direction ? 'Hide' : 'Show'} cylinder direction</button></p>
          {observation.showFarArcs && <p><button type="button" className={study.textButton} aria-pressed={rear} onClick={() => setRear(!rear)}>{rear ? 'Hide' : 'Show'} far arcs</button></p>}
        </div>
      }
    >
      <ContourDiagram view={observation.mode} angle={angle} direction={direction} rear={observation.showFarArcs ? rear : true} construction={observation.showConstructionBox && construction[observation.mode]} />
    </StudyExplore>
    <div className={study.reading} aria-label="Drawing notes">
      <section><span className={study.sectionNumber}>Notice / 01</span><h2>The near arc<br /><em>changes direction</em></h2>
        <p>Above eye level, you see each horizontal circular section from below. Its near arc bows upward like ∩. Below eye level, you see it from above and the near arc bows downward like ∪. At eye level it becomes a line.</p>
        <p>The near side projects farther from the horizon than the far side. For this fixed vertical cylinder, the circular sections appear more open farther above or below eye level.</p>
      </section>
      <section><span className={study.sectionNumber}>Notice / 02</span><h2>Read the<br /><em>whole cylinder</em></h2>
        <p>The straight outer contours are the places where viewing rays just graze the curved surface. They are apparent boundaries, rather than physical edges. The horizontal cross-contours follow circular sections perpendicular to the cylinder’s length.</p>
        <p>In the vertical example the sides stay parallel. When the cylinder points away from you, its sides converge toward a shared vanishing point. Equal spacing compresses into depth. Compare size, openness and spacing separately, since openness depends on viewing geometry as well as position.</p>
      </section>
    </div>
    <StudyPractice label="Drawing practice / 01" title="Try it on paper">
      <ol>
        <li>Draw a vertical cylinder with horizontal cross-contours above, at and below eye level. Check the reversal of curvature and change in openness.</li>
        <li>Draw a strongly foreshortened cylinder. Compare the size, openness and spacing of its cross-sections.</li>
      </ol>
    </StudyPractice>
  </Study>;
}
