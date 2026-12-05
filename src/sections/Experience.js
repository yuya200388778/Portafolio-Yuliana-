import { profile } from '../data/profile.js'
import { FaCss3Alt, FaJsSquare, FaReact } from 'react-icons/fa'

const technologies = [
  { name: 'React', icon: FaReact, use: 'Componentes para las vistas, el carrusel y la conversación.' },
  { name: 'JavaScript', icon: FaJsSquare, use: 'Filtros, paginación y comunicación con el servidor.' },
  { name: 'CSS', icon: FaCss3Alt, use: 'Tipografía, color y composición para móviles y escritorio.' },
]

export default function Experience() {
  return (
    <section id="experiencia" className="split">
      <h2>Tecnologías, estudios y experiencia</h2>
      <div className="split-body">
        <h3 className="job">Tecnología en Sistemas de Información</h3>
        <p className="job-area">Estudios en curso</p>
        <p>Formación en análisis de sistemas, bases de datos y desarrollo de aplicaciones web.</p>
        <h3>Tecnologías del portafolio</h3>
        <ul className="tech-list">
          {technologies.map(({ name, icon: Icon, use }) => (
            <li key={name}>
              <Icon size={36} aria-hidden="true" />
              <h4>{name}</h4><p>{use}</p>
            </li>
          ))}
        </ul>
        <h3>Herramientas de IA</h3>
        <dl className="project-facts">
          <dt>Codex</dt><dd>Apoyo en la implementación de componentes y la verificación de los flujos del portafolio.</dd>
          <dt>API de OpenAI</dt><dd>Clasificación de preguntas y generación de respuestas a partir del contenido del portafolio.</dd>
        </dl>
        <h3>Experiencia laboral</h3>
        <ol className="timeline">
          {profile.experience.map(job => (
            <li key={job.company + job.area}>
              <h4>{job.company}</h4>
              <p className="job-area">{job.area}{job.period && ' · ' + job.period}</p>
              <p>{job.summary}</p>
              <ul className="chips">{job.skills?.map(skill => <li key={skill}>{skill}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
