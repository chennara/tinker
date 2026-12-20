import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { BackButton } from '../BackButton';
import styles from './Study.module.css';

interface StudyProps {
  id: string;
  label: string;
  title: ReactNode;
  description: string;
  introduction: ReactNode;
  introductionClassName?: string;
  className?: string;
  children: ReactNode;
}

export function Study({ id, label, title, description, introduction, introductionClassName = '', className = '', children }: StudyProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [id]);

  return <section className={`${styles.study} ${className}`} aria-labelledby={id}>
    <header className={styles.heading}>
      <div className="page-browline study-browline">
        <BackButton />
        <p className={styles.kicker}>Perspective studies <span>{label}</span></p>
      </div>
      <h1 id={id} ref={headingRef} tabIndex={-1}>{title}</h1>
      <p className={styles.deck}>{description}</p>
    </header>
    <div className={`${styles.introduction} ${introductionClassName}`}>{introduction}</div>
    {children}
  </section>;
}
