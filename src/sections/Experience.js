import { profile } from '../data/profile.js'
import reactMark from '../assets/react-mark.svg'
import javascriptMark from '../assets/javascript-mark.svg'
import cssMark from '../assets/css-mark.svg'

const technologies = [
  { name: 'React', image: reactMark, use: 'Componentes para las vistas, el carrusel y la conversación.' },
  { name: 'JavaScript', image: javascriptMark, use: 'Filtros, paginación y comunicación con el servidor.' },
  { name: 'CSS', image: cssMark, use: 'Tipografía, color y composición para móviles y escritorio.' },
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
          {technologies.map(tech => (
            <li key={tech.name}>
              <img src={tech.image} alt="" width="36" height="36" />
              <h4>{tech.name}</h4><p>{tech.use}</p>
            </li>
          ))}
        </ul>
        <h3>Herramientas de IA del proyecto</h3>
        <dl className="tool-list">
          <dt>Codex</dt><dd>Asistencia en la implementación y revisión del código del portafolio.</dd>
          <dt>API de OpenAI</dt><dd>Generación de respuestas del chat a partir del perfil y el catálogo de proyectos.</dd>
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
