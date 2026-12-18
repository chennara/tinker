import { useId, type ReactNode } from 'react';
import study from './Study.module.css';
import styles from './StudyPractice.module.css';

interface StudyPracticeProps {
  label?: string;
  title: string;
  children: ReactNode;
}

export function StudyPractice({ label = 'Practice / 01', title, children }: StudyPracticeProps) {
  const titleId = useId();
  return <section className={styles.practice} aria-labelledby={titleId}>
    <p className={study.sectionNumber}>{label}</p>
    <h2 id={titleId}>{title}</h2>
    {children}
  </section>;
}
