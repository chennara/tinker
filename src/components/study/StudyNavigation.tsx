import { Link } from 'react-router-dom';
import styles from './StudyNavigation.module.css';

interface StudyNavigationProps {
  next?: { route: string; title: string };
}

export function StudyNavigation({ next }: StudyNavigationProps) {
  const label = next ? 'Next study' : 'Back to studies';
  const description = next ? `${label}: ${next.title}` : label;

  return <nav className={styles.navigation} aria-label="Study navigation">
    <Link className={styles.link} to={next?.route ?? '/'} aria-label={description}
      onClick={() => window.scrollTo(0, 0)}>
      {label} <span aria-hidden="true">→</span>
    </Link>
  </nav>;
}
