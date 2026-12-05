import { profile } from '../data/profile.js'
import photo from '../assets/yuliana.jpg'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero-text">
        <p className="hero-role">{profile.role}</p>
        <h1>{profile.name}</h1>
        <p className="hero-tagline">{profile.tagline}</p>
        <div className="hero-actions">
          <a href="#proyectos" className="button">Ver proyectos</a>
          <a href="#contacto" className="button button-ghost">Contactar</a>
        </div>
        <ul className="hero-social" aria-label="Perfiles profesionales">
          <li><a href={profile.contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn de Yuliana"><FaLinkedin /></a></li>
          <li><a href={profile.contact.github} target="_blank" rel="noreferrer" aria-label="GitHub de Yuliana"><FaGithub /></a></li>
        </ul>
      </div>
      <figure className="portrait">
        <img
          src={photo}
          alt={`Retrato de ${profile.name}`}
          width="800"
          height="1067"
          fetchpriority="high"
        />
      </figure>
    </section>
  )
}
