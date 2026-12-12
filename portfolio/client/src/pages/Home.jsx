import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { profile, experience, publications, skills } from '../data/profile.js';
import Section from '../components/Section.jsx';
import Projects from '../components/Projects.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  const { hash } = useLocation();

  // Support /#section links coming from other pages
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash]);

  return (
    <>
      <section className="hero">
        <div className="container">
          <p className="eyebrow">Hello, I’m</p>
          <h1>{profile.name}</h1>
          <p className="hero-role">{profile.role}</p>
          <p className="lead hero-tagline">{profile.tagline}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View projects</a>
            <a href="#contact" className="btn">Contact me</a>
            {profile.links.resume && (
              <a href={profile.links.resume} className="btn btn-ghost" target="_blank" rel="noreferrer">Résumé ↗</a>
            )}
          </div>
        </div>
      </section>

      <Section id="about" eyebrow="01 — About" title="About me">
        <div className="prose">
          {profile.about.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </Section>

      <Projects />

      <Section id="experience" eyebrow="03 — Experience" title="Experience & research">
        <ol className="timeline">
          {experience.map((e) => (
            <li key={e.title} className="timeline-item">
              <div className="timeline-head">
                <h3>{e.title}</h3>
                <span className="mono muted">{e.period}</span>
              </div>
              <p className="timeline-org">{e.org}</p>
              <ul className="bullets">
                {e.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="publications" eyebrow="04 — Publications" title="Publications & patent">
        <ul className="pub-list">
          {publications.map((p) => (
            <li key={p.title} className="pub">
              <span className="tag">{p.type}</span>
              <div>
                <h3>
                  {p.link ? <a href={p.link} target="_blank" rel="noreferrer">{p.title} ↗</a> : p.title}
                </h3>
                <p className="muted">{p.venue}</p>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" eyebrow="05 — Skills" title="Skills">
        <div className="skills-grid">
          {skills.map((s) => (
            <div key={s.group} className="skill-group">
              <h3>{s.group}</h3>
              <ul className="stack">
                {s.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Contact />
    </>
  );
}
