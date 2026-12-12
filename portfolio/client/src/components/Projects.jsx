import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import Section from './Section.jsx';

export const TAGS = ['Web', 'ML/Research', 'Systems'];

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    let alive = true;
    api.getProjects()
      .then((data) => { if (alive) { setProjects(data); setStatus('ready'); } })
      .catch((e) => { if (alive) { setError(e.message); setStatus('error'); } });
    return () => { alive = false; };
  }, []);

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.tags?.includes(filter))),
    [projects, filter]
  );

  return (
    <Section id="projects" eyebrow="02 — Work" title="Projects">
      <div className="filters" role="group" aria-label="Filter projects by tag">
        {['All', ...TAGS].map((t) => (
          <button
            key={t}
            type="button"
            className={`chip ${filter === t ? 'is-active' : ''}`}
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {status === 'loading' && (
        <div className="grid" aria-busy="true" aria-live="polite">
          {[0, 1, 2].map((i) => <div key={i} className="card skeleton" />)}
        </div>
      )}
      {status === 'error' && <p className="notice notice-error" role="alert">Couldn’t load projects: {error}</p>}
      {status === 'ready' && visible.length === 0 && <p className="muted">No projects in this category yet.</p>}

      {status === 'ready' && visible.length > 0 && (
        <ul className="grid" aria-live="polite">
          {visible.map((p) => (
            <li key={p._id} className="card project-card">
              <div className="card-tags">
                {p.tags?.map((t) => <span key={t} className="tag">{t}</span>)}
                {p.featured && <span className="tag tag-accent">Featured</span>}
              </div>
              <h3>
                <Link to={`/projects/${p._id}`} className="stretched">{p.title}</Link>
              </h3>
              <p className="muted">{p.shortDescription}</p>
              {p.stack?.length > 0 && (
                <ul className="stack" aria-label="Tech stack">
                  {p.stack.map((s) => <li key={s}>{s}</li>)}
                </ul>
              )}
              <span className="card-cta" aria-hidden="true">View details →</span>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
