import { useState } from 'react';
import { api } from '../api.js';
import { profile } from '../data/profile.js';
import Section from './Section.jsx';

const empty = { name: '', email: '', subject: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!v.email.trim()) e.email = 'Please enter your email.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (!v.subject.trim()) e.subject = 'Please add a subject.';
  if (!v.message.trim()) e.message = 'Please write a message.';
  else if (v.message.trim().length < 10) e.message = 'Message should be at least 10 characters.';
  return e;
}

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [serverError, setServerError] = useState('');

  const onChange = (e) => {
    const next = { ...values, [e.target.name]: e.target.value };
    setValues(next);
    if (touched[e.target.name]) setErrors(validate(next));
  };
  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length) {
      document.getElementById(`contact-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    setStatus('sending');
    setServerError('');
    try {
      await api.sendMessage(values);
      setStatus('success');
      setValues(empty);
      setTouched({});
    } catch (err) {
      setServerError(err.message);
      setStatus('error');
    }
  };

  const field = (name, label, props = {}) => {
    const Tag = props.as || 'input';
    const err = touched[name] && errors[name];
    return (
      <div className={`field ${err ? 'has-error' : ''}`}>
        <label htmlFor={`contact-${name}`}>{label}</label>
        <Tag
          id={`contact-${name}`}
          name={name}
          value={values[name]}
          onChange={onChange}
          onBlur={onBlur}
          aria-invalid={!!err}
          aria-describedby={err ? `contact-${name}-err` : undefined}
          {...(Tag === 'input' ? { type: props.type || 'text', autoComplete: props.autoComplete } : { rows: 6 })}
        />
        {err && <p id={`contact-${name}-err`} className="field-error">{err}</p>}
      </div>
    );
  };

  return (
    <Section id="contact" eyebrow="06 — Contact" title="Get in touch">
      <div className="contact-layout">
        <div>
          <p className="lead">
            Whether you’re a recruiter, a professor, or someone with an interesting problem — I’d love to hear from you.
          </p>
          <p className="muted">I usually reply within a couple of days.</p>
          <ul className="contact-links">
            {profile.email && (
              <li><span className="muted small">Email</span><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            )}
            {profile.links.linkedin && (
              <li><span className="muted small">LinkedIn</span><a href={profile.links.linkedin} target="_blank" rel="noreferrer">in/sankarshanmishra ↗</a></li>
            )}
            {profile.links.github && (
              <li><span className="muted small">GitHub</span><a href={profile.links.github} target="_blank" rel="noreferrer">SankarshanMishra ↗</a></li>
            )}
          </ul>
        </div>

        <form className="card form" onSubmit={onSubmit} noValidate>
          <div className="form-row">
            {field('name', 'Name', { autoComplete: 'name' })}
            {field('email', 'Email', { type: 'email', autoComplete: 'email' })}
          </div>
          {field('subject', 'Subject')}
          {field('message', 'Message', { as: 'textarea' })}

          <div aria-live="polite">
            {status === 'success' && <p className="notice notice-success">Thanks! Your message has been sent.</p>}
            {status === 'error' && <p className="notice notice-error" role="alert">Sorry, something went wrong: {serverError}</p>}
          </div>

          <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
        </form>
      </div>
    </Section>
  );
}
