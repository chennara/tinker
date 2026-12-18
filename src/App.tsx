import { BrowserRouter, Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { BackButton } from './components/BackButton';
import { ThemeToggle } from './components/ThemeToggle';
import { studies } from './studies/registry';
import { RotatedArrowsStudy } from './studies/rotated-arrows/RotatedArrowsStudy';
import { Arrow } from './studies/rotated-arrows/components/Arrow';
import { EllipsesInPerspectiveStudy } from './studies/ellipses-in-perspective/EllipsesInPerspectiveStudy';
import { EllipsePreview } from './studies/ellipses-in-perspective/EllipsePreview';
import './styles/global.css';

function Header() {
  return <header className="topbar"><Link className="brand" to="/" aria-label="Tinker home"><span className="brand-mark" aria-hidden="true"><i /><i /></span><span>Tinker</span></Link><nav aria-label="Main navigation"><NavLink to="/about">About</NavLink></nav><div className="header-theme"><ThemeToggle /></div></header>;
}
function Home() {
  return <main className="home">
    <header className="home-masthead"><p className="home-description">A collection of interactive drawing studies for exploring form, perspective and the ideas behind what we see.</p></header>
    <section className="home-index" aria-labelledby="index-title">
      <div className="index-heading"><h2 id="index-title">Studies</h2><span>{String(studies.length).padStart(2, '0')}</span></div>
      {studies.map(study => <article className="index-entry" key={study.id}>
        <figure className="index-figure"><div className="index-drawing" aria-hidden="true">
          {study.id === 'ellipses' ? <>{[{ rotationY: 25, position: -0.35 }, { rotationY: 45, position: 0 }, { rotationY: 65, position: 0.35 }].map(view => <EllipsePreview key={`${view.rotationY}-${view.position}`} {...view} />)}</> : <><Arrow x={0} y={0} label="Original form" construction={true} />
          <Arrow x={45} y={0} label="A single turn" construction={true} />
          <Arrow x={45} y={45} label="Combined turns" construction={true} /></>}
        </div><figcaption><span>{study.label}</span><span>{study.caption}</span></figcaption></figure>
        <Link className="index-copy" to={study.route} aria-labelledby={`study-${study.id}-title`}><h3 id={`study-${study.id}-title`}>{study.title}</h3><p>{study.description}</p><p className="index-observation">{study.observation}</p></Link>
      </article>)}
    </section>
  </main>;
}
function About() { return <main className="about"><div className="page-browline"><BackButton /><p className="eyebrow">About</p></div><h1>Tinker</h1><p>Tinker is a collection of interactive drawing studies about form, perspective and visual structure. Each study pairs clear diagrams with room to look closely, compare changes and try ideas for yourself.</p><p>The studies are for anyone curious about how drawings describe three-dimensional things. You do not need to know the terminology in advance. Start by observing what changes, then use the explanations and controls to understand why.</p></main>; }
function NotFound() { return <main className="about"><BackButton /><h1>Page not found</h1></main>; }
export function App() { return <BrowserRouter basename={import.meta.env.BASE_URL}><Header /><Routes><Route path="/" element={<Home />} /><Route path="/rotated-arrows" element={<main className="study-page"><RotatedArrowsStudy /></main>} /><Route path="/rotation" element={<Navigate to="/rotated-arrows" replace />} /><Route path="/ellipses-in-perspective" element={<main className="study-page"><EllipsesInPerspectiveStudy /></main>} /><Route path="/circles-in-perspective" element={<Navigate to="/ellipses-in-perspective" replace />} /><Route path="/about" element={<About />} /><Route path="*" element={<NotFound />} /></Routes></BrowserRouter>; }
