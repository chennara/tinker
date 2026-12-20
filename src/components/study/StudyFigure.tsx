import { useId, type ReactNode } from 'react';
import { TextButton } from '../controls/TextButton';
import styles from './StudyFigure.module.css';

interface StudyFigureProps {
  number: number;
  title: string;
  headingLevel?: 2 | 3;
  onReset?: () => void;
  resetLabel?: string;
  className?: string;
  headingClassName?: string;
  children: ReactNode;
}

export function StudyFigure({ number, title, headingLevel = 2, onReset, resetLabel = 'Reset view',
  className = '', headingClassName = '', children,
}: StudyFigureProps) {
  const titleId = useId();
  const Heading = headingLevel === 2 ? 'h2' : 'h3';

  return <section className={`${styles.paper} ${className}`} aria-labelledby={titleId}>
    <div className={`${styles.heading} ${headingClassName}`}>
      <div><span className={styles.number}>Fig. {String(number).padStart(2, '0')}</span><Heading id={titleId}>{title}</Heading></div>
      {onReset && <TextButton onClick={onReset}>{resetLabel}</TextButton>}
    </div>
    {children}
  </section>;
}
