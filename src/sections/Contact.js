import { profile } from '../data/profile.js'
import { useState } from 'react'
import ContactForm from '../components/ContactForm'
import PortfolioChat from '../components/PortfolioChat'

export default function Contact() {
  const { email, linkedin, github } = profile.contact
  const [panel, setPanel] = useState('form')
  return (
    <section id="contacto" className="split">
      <h2>Chat y contacto</h2>
      <div className="split-body contact-body">
        <div className="filters contact-switch" role="group" aria-label="Cómo contactar">
          <button type="button" aria-pressed={panel === 'form'} aria-controls="contact-form" onClick={() => setPanel('form')}>Formulario</button>
          <button type="button" aria-pressed={panel === 'chat'} aria-controls="portfolio-chat" onClick={() => setPanel('chat')}>Chat con IA</button>
        </div>
        <div id="contact-form" hidden={panel !== 'form'}><ContactForm /></div>
        <div id="portfolio-chat" hidden={panel !== 'chat'}><PortfolioChat /></div>
        {(email || linkedin || github) && (
        <ul className="contact-list">
          {email && <li><a href={`mailto:${email}`}>{email}</a></li>}
          {linkedin && <li><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>}
          {github && <li><a href={github} target="_blank" rel="noreferrer">GitHub</a></li>}
        </ul>
        )}
      </div>
    </section>
  )
}
