import { useContext, useEffect, useRef, useState } from 'react'
import { FiArrowUpRight } from 'react-icons/fi'
import { CatalogContext, CatalogProvider, emptyFilters } from '../components/CatalogContext'
import TechStack from '../components/TechStack'
import ProjectDetail from '../components/ProjectDetail'

const routePrefix = '#/proyectos/'
const readProject = () => window.location.hash.startsWith(routePrefix) ? window.location.hash.slice(routePrefix.length) : ''
const pageSize = 10

function Filters() {
  const { catalog, dispatch } = useContext(CatalogContext)
  const [draft, setDraft] = useState(emptyFilters)
  const technologies = [...new Set(catalog.projects.flatMap(p => p.technologies))].sort()
  function apply(filters) {
    dispatch({ type: 'filter', filters })
  }
  return <form className="catalog-filters" onSubmit={e => { e.preventDefault(); apply(draft) }}>
    <label>Categoría<select value={draft.category} onChange={e => setDraft({ ...draft, category: e.target.value })}>
      <option value="">Todas las categorías</option>
      {catalog.categories.map(name => <option key={name}>{name}</option>)}
    </select></label>
    <label>Tecnología<select value={draft.technology} onChange={e => setDraft({ ...draft, technology: e.target.value })}>
      <option value="">Todas las tecnologías</option>
      {technologies.map(name => <option key={name}>{name}</option>)}
    </select></label>
    <button className="button">Filtrar</button>
    <button className="text-action" type="button" onClick={() => { setDraft(emptyFilters); apply(emptyFilters) }}>Limpiar filtros</button>
  </form>
}

function ProjectCard({ project, onOpen }) {
  return <li className="project">
    <div className="project-meta"><span className="project-category">{project.category}</span><span>{project.type}</span></div>
    <h3>{project.title}</h3><p>{project.description}</p>
    <TechStack technologies={project.technologies} />
    <button className="detail-link" onClick={() => onOpen(project.id)} aria-label={'Ver detalle de ' + project.title}>
      Ver detalle <FiArrowUpRight aria-hidden="true" />
    </button>
  </li>
}

function Catalog() {
  const { catalog, error, retry, state, dispatch } = useContext(CatalogContext)
  const [projectId, setProjectId] = useState(readProject)
  const summary = useRef(null)
  useEffect(() => {
    function sync() { setProjectId(readProject()) }
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])
  function open(id) {
    window.history.pushState({ portfolioDetail: true }, '', routePrefix + id)
    setProjectId(id)
  }
  function close() {
    if (window.history.state?.portfolioDetail) window.history.back()
    else {
      window.history.replaceState(null, '', '#proyectos')
      setProjectId('')
      requestAnimationFrame(() => { summary.current?.focus(); summary.current?.scrollIntoView() })
    }
  }
  if (error) return <p role="alert">No se pudo cargar el catálogo. <button onClick={retry}>Reintentar</button></p>
  if (!catalog) return <p role="status">Cargando proyectos…</p>
  const { filters, page } = state
  const filtered = catalog.projects.filter(p => (!filters.category || p.category === filters.category)
    && (!filters.technology || p.technologies.includes(filters.technology)))
  const pages = Math.ceil(filtered.length / pageSize)
  const start = (page - 1) * pageSize
  function changePage(next) {
    dispatch({ type: 'page', page: next })
    summary.current.focus({ preventScroll: true })
    summary.current.scrollIntoView({ block: 'start' })
  }
  return <>
    <p className="lead">Explora {catalog.projects.length} proyectos por área de trabajo y tecnología. Las fichas ilustrativas muestran cómo se podría construir cada solución.</p>
    <Filters />
    <p className="result-summary" role="status" tabIndex={-1} ref={summary}>
      {filtered.length ? `Mostrando ${start + 1}–${Math.min(start + pageSize, filtered.length)} de ${filtered.length} proyectos` : 'Sin coincidencias. Cambia la categoría o limpia los filtros.'}
    </p>
    <ul className="project-list">{filtered.slice(start, start + pageSize).map(project =>
      <ProjectCard key={project.id} project={project} onOpen={open} />)}</ul>
    {pages > 1 && <nav className="pagination" aria-label="Páginas de proyectos">
      <button disabled={page === 1} onClick={() => changePage(page - 1)}>Anterior</button>
      <span>Página {page} de {pages}</span>
      <button disabled={page === pages} onClick={() => changePage(page + 1)}>Siguiente</button>
    </nav>}
    {projectId && <ProjectDetail project={catalog.projects.find(p => p.id === projectId)} onDismiss={close} />}
  </>
}

export default function Projects() {
  return <section id="proyectos"><h2>Proyectos</h2><CatalogProvider><Catalog /></CatalogProvider></section>
}
