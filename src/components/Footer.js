import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-name">{profile.name}</p>
      <p>{profile.role}</p>
      <p className="footer-meta">Portafolio personal · © {new Date().getFullYear()}</p>
      <a href="/presentacion.html">Presentación del proyecto</a>
    </footer>
  )
}
