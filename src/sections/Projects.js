import { useRef, useState } from 'react'
import { projects, categories } from '../data/projects.js'

const ALL = 'Todos'
const PAGE_SIZE = 10

export default function Projects() {
  const [active, setActive] = useState(ALL)
  const [page, setPage] = useState(1)
  const results = useRef(null)
  const visible = active === ALL ? projects : projects.filter((p) => p.category === active)
  const start = (page - 1) * PAGE_SIZE
  const end = Math.min(start + PAGE_SIZE, visible.length)
  const pages = Math.ceil(visible.length / PAGE_SIZE)

  function changePage(nextPage) {
    setPage(nextPage)
    results.current.focus({ preventScroll: true })
    results.current.scrollIntoView({ block: 'start' })
  }

  return (
    <section id="proyectos">
      <h2>Proyectos</h2>
      <p className="lead">
        {projects.length} aplicaciones web y sistemas de información para organizar datos, procesos y servicios.
      </p>

      <div className="filters" role="group" aria-label="Filtrar proyectos por categoría">
        {[ALL, ...categories].map((name) => {
          const count = name === ALL ? projects.length : projects.filter((p) => p.category === name).length
          return (
            <button
              key={name}
              type="button"
              aria-pressed={active === name}
              onClick={() => {
                setActive(name)
                setPage(1)
              }}
            >
              {name} <span className="count">{count}</span>
            </button>
          )
        })}
      </div>

      <p className="result-summary" role="status" ref={results} tabIndex={-1}>
        {visible.length ? `Mostrando ${start + 1}–${end} de ${visible.length} proyectos` : 'Sin proyectos en esta categoría'}
      </p>
      <ul className="project-list">
        {visible.slice(start, end).map((project) => (
          <li key={project.title} className="project">
            <p className="project-category">{project.category}</p>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.url && (
              <a href={project.url} target="_blank" rel="noreferrer">Ver proyecto</a>
            )}
          </li>
        ))}
      </ul>
      {pages > 1 && (
        <nav className="pagination" aria-label="Páginas de proyectos">
          <button type="button" disabled={page === 1} onClick={() => changePage(page - 1)}>Anterior</button>
          <span>Página {page} de {pages}</span>
          <button type="button" disabled={page === pages} onClick={() => changePage(page + 1)}>Siguiente</button>
        </nav>
      )}
    </section>
  )
}
