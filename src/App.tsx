import { BrowserRouter, Link, NavLink, Navigate, Route, Routes } from 'react-router-dom';
import { BackButton } from './components/BackButton';
import { ThemeToggle } from './components/ThemeToggle';
import { studies } from './studies/registry';
import { StudyCard } from './components/catalogue/StudyCard';
import { StudyNavigation } from './components/study/StudyNavigation';
import './styles/global.css';

function Header() {
  return <header className="topbar"><Link className="brand" to="/" aria-label="Tinker home"><svg className="brand-mark" aria-hidden="true" viewBox="0 0 32 32"><path d="M7 5 27 9 23 27 5 22Z" /></svg><span>Tinker</span></Link><nav aria-label="Main navigation"><NavLink to="/about">About</NavLink></nav><div className="header-theme"><ThemeToggle /></div></header>;
}
function Home() {
  return <main className="home">
    <header className="home-masthead"><p className="home-description">A collection of interactive drawing studies for exploring form, perspective and the ideas behind what we see.</p></header>
    <section className="home-index" aria-labelledby="index-title">
      <div className="index-heading"><h2 id="index-title">Studies</h2><span>{String(studies.length).padStart(2, '0')}</span></div>
      {studies.map(study => <StudyCard key={study.id} study={study} />)}
    </section>
  </main>;
}
function About() { return <main className="about"><div className="page-browline"><BackButton /><p className="eyebrow">About</p></div><h1>Tinker</h1><p>Tinker is a collection of interactive drawing studies about form, perspective and visual structure. Each study pairs clear diagrams with room to look closely, compare changes and try ideas for yourself.</p><p>The studies are for anyone curious about how drawings describe three-dimensional things. You do not need to know the terminology in advance. Start by observing what changes, then use the explanations and controls to understand why.</p></main>; }
function NotFound() { return <main className="about"><BackButton /><h1>Page not found</h1></main>; }
export function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}>
    <Header />
    <Routes>
      <Route path="/" element={<Home />} />
      {studies.map(({ id, route, Page }, index) => <Route key={id} path={route} element={<main className="study-page"><Page /><StudyNavigation next={studies[index + 1]} /></main>} />)}
      {studies.flatMap(study => study.aliases.map(alias => <Route key={alias} path={alias} element={<Navigate to={study.route} replace />} />))}
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>;
}
