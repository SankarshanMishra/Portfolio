import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, toHref } from '../api.js';

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
    api.getProject(id).then(setProject).catch((e) => setError(e.status === 404 ? 'Project not found.' : e.message));
  }, [id]);

  useEffect(() => {
    if (project) document.title = `${project.title} — Sankarshan Mishra`;
    return () => { document.title = 'Sankarshan Mishra'; };
  }, [project]);

  return (
    <article className="section detail">
      <div className="container narrow">
        <Link to="/#projects" className="back-link">← All projects</Link>

        {error && <p className="notice notice-error" role="alert">{error}</p>}
        {!error && !project && <p className="muted" aria-busy="true">Loading…</p>}

        {project && (
          <>
            <div className="card-tags">
              {project.tags?.map((t) => <span key={t} className="tag">{t}</span>)}
            </div>
            <h1 className="detail-title">{project.title}</h1>
            <p className="lead">{project.shortDescription}</p>

            {project.fullDescription && project.fullDescription !== project.shortDescription && (
              <div className="prose"><p>{project.fullDescription}</p></div>
            )}

            {project.stack?.length > 0 && (
              <>
                <h2 className="h-small">Stack</h2>
                <ul className="stack">{project.stack.map((s) => <li key={s}>{s}</li>)}</ul>
              </>
            )}

            {(project.links?.live || project.links?.repo || project.links?.caseStudy) && (
              <div className="hero-actions">
                {project.links.live && <a className="btn btn-primary" href={toHref(project.links.live)} target="_blank" rel="noreferrer">Live site ↗</a>}
                {project.links.repo && <a className="btn" href={toHref(project.links.repo)} target="_blank" rel="noreferrer">Source code ↗</a>}
                {project.links.caseStudy && <a className="btn btn-ghost" href={toHref(project.links.caseStudy)} target="_blank" rel="noreferrer">Case study ↗</a>}
              </div>
            )}
          </>
        )}
      </div>
    </article>
  );
}
