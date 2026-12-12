import { Link } from 'react-router-dom';
import { profile } from '../data/profile.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="footer-links">
          {profile.email && <a href={`mailto:${profile.email}`}>Email</a>}
          {profile.links.github && <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>}
          {profile.links.linkedin && <a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          <Link to="/admin">Admin</Link>
        </p>
      </div>
    </footer>
  );
}
