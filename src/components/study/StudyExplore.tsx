import { useId, useLayoutEffect, useRef, type ReactNode } from 'react';
import { TextButton } from '../controls/TextButton';
import { StudyFigure } from './StudyFigure';
import study from './Study.module.css';
import styles from './StudyExplore.module.css';

export interface StudyObservation<Mode extends string = string> {
  id: string;
  mode: Mode;
  figureTitle: string;
  title: string;
  copy: ReactNode;
  task: string;
  showReset: boolean;
}

interface StudyExploreProps {
  observation: StudyObservation;
  index: number;
  total: number;
  onNavigate: (index: number) => void;
  onReset: () => void;
  controls: ReactNode;
  children: ReactNode;
  className?: string;
  figureClassName?: string;
  hideNextAtEnd?: boolean;
  navigationFocus?: 'heading' | 'back-at-end';
}

export function StudyExplore({ observation, index, total, onNavigate, onReset, controls, children,
  className = '', figureClassName = '', hideNextAtEnd = false, navigationFocus = 'heading',
}: StudyExploreProps) {
  const id = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  const backButton = useRef<HTMLButtonElement>(null);
  const previousIndex = useRef(index);
  const last = index === total - 1;

  useLayoutEffect(() => {
    if (previousIndex.current !== index) {
      if (navigationFocus === 'heading') heading.current?.focus({ preventScroll: true });
      else if (last) backButton.current?.focus({ preventScroll: true });
    }
    previousIndex.current = index;
  }, [index, last, navigationFocus]);

  return <div className={`${study.studyRow} ${className}`}>
    <StudyFigure number={index + 1} title={observation.figureTitle} className={figureClassName}
      onReset={observation.showReset ? onReset : undefined}>
      {children}
    </StudyFigure>
    <aside className={`${study.margin} ${styles.guide}`} aria-labelledby={`${id}-guide`}>
      <div className={study.note}>
        <p className={study.sectionNumber}>Explore · {index + 1} of {total}</p>
        <h3 id={`${id}-guide`} ref={heading} tabIndex={navigationFocus === 'heading' ? -1 : undefined}>{observation.title}</h3>
        <p>{observation.copy}</p><p className={styles.task}>{observation.task}</p>
      </div>
      <div className={styles.controls}>{controls}</div>
      <div className={styles.navigation}>
        <TextButton ref={backButton} disabled={index === 0} onClick={() => onNavigate(index - 1)}>Back</TextButton>
        {(!last || !hideNextAtEnd) && <TextButton disabled={last} onClick={() => onNavigate(index + 1)}>Next observation →</TextButton>}
      </div>
    </aside>
  </div>;
}
