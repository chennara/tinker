import { BrowserRouter, Link, Navigate, Route, Routes } from 'react-router-dom';
import { exercises } from './exercises/registry';
import { RotationExercise } from './exercises/rotated-arrows/RotationExercise';
import { Arrow } from './exercises/rotated-arrows/components/Arrow';
import './styles/global.css';

function Header() {
  return <header className="topbar"><Link className="brand" to="/" aria-label="Tinker home"><span className="brand-mark" aria-hidden="true"><i /><i /></span><span>Tinker</span></Link><nav aria-label="Main navigation"><Link to="/">Exercises</Link><Link to="/about">About</Link></nav></header>;
}
function Home() {
  return <main className="home">
    <header className="home-masthead"><p className="home-label">Exercises &amp; observations</p><h1>Tinker</h1><p className="home-description">A collection of interactive exercises for exploring and understanding concepts.</p></header>
    <section className="home-index" aria-labelledby="index-title">
      <div className="index-heading"><h2 id="index-title">Exercises</h2><span>{String(exercises.length).padStart(2, '0')}</span></div>
      {exercises.map((exercise, index) => <article className="index-entry" key={exercise.id}>
        <figure className="index-figure"><div className="index-drawing" aria-hidden="true">
          <Arrow x={0} y={0} label="Original form" construction={true} />
          <Arrow x={45} y={0} label="A single turn" construction={true} />
          <Arrow x={45} y={45} label="Combined turns" construction={true} />
        </div><figcaption><span>Study {String(index + 1).padStart(2, '0')}</span><span>Three views of the same form</span></figcaption></figure>
        <div className="index-copy"><p className="home-label">{exercise.tags[0]}</p><h3><Link to={exercise.route}>{exercise.title}</Link></h3><p>{exercise.description}</p><p className="index-observation">Turn the form, follow its faces and use its box to understand what you see.</p><Link className="index-open" to={exercise.route}>Open the exercise <span aria-hidden="true">↗</span></Link></div>
      </article>)}
    </section>
  </main>;
}
function About() { return <main className="about"><p className="eyebrow">About</p><h1>Tinker</h1><p>Tinker is a collection of independent interactive exercises. Each one provides a way to explore a concept through visualization and practice.</p><Link className="inline-link" to="/">View exercises →</Link></main>; }
function NotFound() { return <main className="about"><h1>Page not found</h1><Link className="inline-link" to="/">Back to Tinker →</Link></main>; }
export function App() { return <BrowserRouter basename={import.meta.env.BASE_URL}><Header /><Routes><Route path="/" element={<Home />} /><Route path="/rotated-arrows" element={<main><RotationExercise /></main>} /><Route path="/rotation" element={<Navigate to="/rotated-arrows" replace />} /><Route path="/about" element={<About />} /><Route path="*" element={<NotFound />} /></Routes></BrowserRouter>; }
