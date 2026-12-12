import { useCallback, useEffect, useState } from 'react';
import { api, getToken, setToken } from '../api.js';
import { TAGS } from '../components/Projects.jsx';

const blankProject = {
  title: '', shortDescription: '', fullDescription: '', tags: [], stack: '',
  live: '', repo: '', caseStudy: '', featured: false, order: 0
};

const toForm = (p) => ({
  title: p.title || '',
  shortDescription: p.shortDescription || '',
  fullDescription: p.fullDescription || '',
  tags: p.tags || [],
  stack: (p.stack || []).join(', '),
  live: p.links?.live || '',
  repo: p.links?.repo || '',
  caseStudy: p.links?.caseStudy || '',
  featured: !!p.featured,
  order: p.order ?? 0
});

const toPayload = (f) => ({
  title: f.title.trim(),
  shortDescription: f.shortDescription.trim(),
  fullDescription: f.fullDescription.trim(),
  tags: f.tags,
  stack: f.stack.split(',').map((s) => s.trim()).filter(Boolean),
  links: { live: f.live.trim(), repo: f.repo.trim(), caseStudy: f.caseStudy.trim() },
  featured: f.featured,
  order: Number(f.order) || 0
});

function Login({ onLogin }) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!password) return setError('Please enter the admin password.');
    setBusy(true);
    setError('');
    try {
      const { token } = await api.login(password);
      setToken(token);
      onLogin();
    } catch (err) {
      setError(err.status === 401 ? 'Incorrect password.' : err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form className="card form login" onSubmit={submit} noValidate>
      <h1 className="h-card">Admin login</h1>
      <div className={`field ${error ? 'has-error' : ''}`}>
        <label htmlFor="admin-password">Password</label>
        <input
          id="admin-password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? 'admin-password-err' : undefined}
          autoFocus
        />
        {error && <p id="admin-password-err" className="field-error" role="alert">{error}</p>}
      </div>
      <button className="btn btn-primary" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
    </form>
  );
}

function ProjectForm({ initial, onCancel, onSave }) {
  const [f, setF] = useState(initial);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const toggleTag = (t) => setF({ ...f, tags: f.tags.includes(t) ? f.tags.filter((x) => x !== t) : [...f.tags, t] });

  const submit = async (e) => {
    e.preventDefault();
    if (!f.title.trim() || !f.shortDescription.trim() || !f.fullDescription.trim()) {
      return setError('Title, short description and full description are required.');
    }
    if (f.tags.length === 0) return setError('Pick at least one tag.');
    setBusy(true);
    setError('');
    try {
      await onSave(toPayload(f));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <form className="card form" onSubmit={submit} noValidate>
      <div className="field">
        <label htmlFor="p-title">Title *</label>
        <input id="p-title" value={f.title} onChange={set('title')} />
      </div>
      <div className="field">
        <label htmlFor="p-short">Short description *</label>
        <input id="p-short" value={f.shortDescription} onChange={set('shortDescription')} />
      </div>
      <div className="field">
        <label htmlFor="p-full">Full description *</label>
        <textarea id="p-full" rows={5} value={f.fullDescription} onChange={set('fullDescription')} />
      </div>
      <fieldset className="field">
        <legend>Tags *</legend>
        <div className="filters">
          {TAGS.map((t) => (
            <button type="button" key={t} className={`chip ${f.tags.includes(t) ? 'is-active' : ''}`} aria-pressed={f.tags.includes(t)} onClick={() => toggleTag(t)}>{t}</button>
          ))}
        </div>
      </fieldset>
      <div className="field">
        <label htmlFor="p-stack">Stack (comma-separated)</label>
        <input id="p-stack" value={f.stack} onChange={set('stack')} placeholder="React, Node.js, MongoDB" />
      </div>
      <div className="form-row three">
        <div className="field"><label htmlFor="p-live">Live URL</label><input id="p-live" value={f.live} onChange={set('live')} /></div>
        <div className="field"><label htmlFor="p-repo">Repo URL</label><input id="p-repo" value={f.repo} onChange={set('repo')} /></div>
        <div className="field"><label htmlFor="p-case">Case study URL</label><input id="p-case" value={f.caseStudy} onChange={set('caseStudy')} /></div>
      </div>
      <div className="form-row">
        <div className="field"><label htmlFor="p-order">Order (lower shows first)</label><input id="p-order" type="number" value={f.order} onChange={set('order')} /></div>
        <label className="checkbox"><input type="checkbox" checked={f.featured} onChange={set('featured')} /> Featured</label>
      </div>
      {error && <p className="notice notice-error" role="alert">{error}</p>}
      <div className="hero-actions">
        <button className="btn btn-primary" disabled={busy}>{busy ? 'Saving…' : 'Save project'}</button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

function Dashboard({ onLogout }) {
  const [tab, setTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [editing, setEditing] = useState(null); // null | 'new' | project
  const [error, setError] = useState('');

  const handleErr = useCallback((e) => {
    if (e.status === 401) onLogout('Your session has expired. Please sign in again.');
    else setError(e.message);
  }, [onLogout]);

  const loadProjects = useCallback(() => api.getProjects().then(setProjects).catch(handleErr), [handleErr]);
  const loadMessages = useCallback(() => api.getMessages().then(setMessages).catch(handleErr), [handleErr]);

  useEffect(() => { loadProjects(); loadMessages(); }, [loadProjects, loadMessages]);

  const save = async (payload) => {
    try {
      if (editing === 'new') await api.createProject(payload);
      else await api.updateProject(editing._id, payload);
    } catch (e) {
      if (e.status === 401) return handleErr(e);
      throw e;
    }
    setEditing(null);
    loadProjects();
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete “${p.title}”? This cannot be undone.`)) return;
    try {
      await api.deleteProject(p._id);
      loadProjects();
    } catch (e) { handleErr(e); }
  };

  return (
    <>
      <div className="admin-head">
        <h1>Admin</h1>
        <button className="btn btn-ghost" onClick={() => onLogout()}>Sign out</button>
      </div>

      <div className="tabs" role="tablist" aria-label="Admin sections">
        <button role="tab" aria-selected={tab === 'projects'} className={`tab ${tab === 'projects' ? 'is-active' : ''}`} onClick={() => setTab('projects')}>
          Projects <span className="count">{projects.length}</span>
        </button>
        <button role="tab" aria-selected={tab === 'messages'} className={`tab ${tab === 'messages' ? 'is-active' : ''}`} onClick={() => { setTab('messages'); loadMessages(); }}>
          Messages <span className="count">{messages.length}</span>
        </button>
      </div>

      {error && <p className="notice notice-error" role="alert">{error}</p>}

      {tab === 'projects' && (
        editing ? (
          <>
            <h2 className="h-small">{editing === 'new' ? 'New project' : `Edit: ${editing.title}`}</h2>
            <ProjectForm initial={editing === 'new' ? blankProject : toForm(editing)} onCancel={() => setEditing(null)} onSave={save} />
          </>
        ) : (
          <>
            <button className="btn btn-primary" onClick={() => setEditing('new')}>+ New project</button>
            <ul className="admin-list">
              {projects.map((p) => (
                <li key={p._id} className="admin-row">
                  <div>
                    <strong>{p.title}</strong>
                    <p className="muted small">{p.tags?.join(' · ')}{p.featured ? ' · Featured' : ''}</p>
                  </div>
                  <div className="row-actions">
                    <button className="btn btn-sm" onClick={() => setEditing(p)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => remove(p)}>Delete</button>
                  </div>
                </li>
              ))}
              {projects.length === 0 && <li className="muted">No projects yet.</li>}
            </ul>
          </>
        )
      )}

      {tab === 'messages' && (
        <ul className="admin-list">
          {messages.length === 0 && <li className="muted">No messages yet.</li>}
          {messages.map((m) => (
            <li key={m._id} className="card message">
              <div className="message-head">
                <strong>{m.subject}</strong>
                <time className="mono muted small" dateTime={m.createdAt}>{new Date(m.createdAt).toLocaleString()}</time>
              </div>
              <p className="small">{m.name} · <a href={`mailto:${m.email}`}>{m.email}</a></p>
              <p className="message-body">{m.message}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default function Admin() {
  const [loggedIn, setLoggedIn] = useState(!!getToken());
  const [notice, setNotice] = useState('');

  const logout = useCallback((msg = '') => {
    setToken(null);
    setLoggedIn(false);
    setNotice(msg);
  }, []);

  return (
    <section className="section">
      <div className="container">
        {notice && !loggedIn && <p className="notice" role="status">{notice}</p>}
        {loggedIn ? <Dashboard onLogout={logout} /> : <Login onLogin={() => { setNotice(''); setLoggedIn(true); }} />}
      </div>
    </section>
  );
}
