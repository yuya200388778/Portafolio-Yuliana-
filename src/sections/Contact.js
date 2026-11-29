import { profile } from '../data/profile.js'
import ContactForm from '../components/ContactForm'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { FiMail } from 'react-icons/fi'

export default function Contact() {
  const { email, linkedin, github } = profile.contact
  return (
    <section id="contacto" className="split">
      <h2>Contacto</h2>
      <div className="split-body contact-body">
        <ContactForm />
        <ul className="contact-list" aria-label="Correo y redes sociales">
          {email && <li><a href={`mailto:${email}`}><FiMail aria-hidden="true" />{email}</a></li>}
          {[
            { name: 'LinkedIn', icon: FaLinkedin, url: linkedin },
            { name: 'GitHub', icon: FaGithub, url: github },
          ].map(({ name, icon: Icon, url }) => (
            <li key={name}>
              {url ? (
                <a href={url} target="_blank" rel="noreferrer"><Icon aria-hidden="true" />{name}</a>
              ) : (
                <span className="social-pending"><Icon aria-hidden="true" />{name} <small>Sin enlace</small></span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
