import { Link } from 'react-router-dom';
import type { StudyDefinition } from '../../studies/registry';

export function StudyCard({ study }: { study: StudyDefinition }) {
  const Preview = study.Preview;
  return <article className="index-entry">
    <figure className="index-figure">
      <Link className="index-thumbnail-link" to={study.route} aria-label={`Open ${study.title}`}>
        <div className="index-drawing" aria-hidden="true"><Preview /></div>
      </Link>
      <figcaption><span>{study.label}</span><span>{study.caption}</span></figcaption>
    </figure>
    <div className="index-copy">
      <h3 id={`study-${study.id}-title`}><Link className="index-title-link" to={study.route}>{study.title}</Link></h3>
      <p>{study.description}</p>
      <p className="index-observation">{study.observation}</p>
    </div>
  </article>;
}
