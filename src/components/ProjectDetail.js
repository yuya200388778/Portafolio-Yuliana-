import { useEffect, useRef } from 'react'
import { FiX } from 'react-icons/fi'
import TechStack from './TechStack'

export default function ProjectDetail({ project, onDismiss }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = previous
    }
  }, [])
  return <dialog ref={ref} className="project-drawer" aria-labelledby="detail-title"
    onCancel={e => { e.preventDefault(); onDismiss() }}
    onClick={e => { if (e.target === ref.current && e.clientX < ref.current.getBoundingClientRect().left) onDismiss() }}>
    <button className="drawer-close" onClick={onDismiss} aria-label="Cerrar detalle"><FiX /></button>
    {project ? <>
      <p className="project-category">{project.category}</p>
      <h2 id="detail-title">{project.title}</h2>
      <p className="detail-intro">{project.description}</p>
      <dl className="project-facts">
        <dt>Tecnologías</dt><dd><TechStack technologies={project.technologies} /></dd>
        <dt>Tipo de proyecto</dt><dd>{project.type}</dd>
        <dt>Usuarios</dt><dd>{project.audience}</dd>
        <dt>Entregable</dt><dd>{project.deliverable}</dd>
        <dt>Objetivo</dt><dd>{project.objective}</dd>
      </dl>
      {project.url && <a href={project.url} target="_blank" rel="noreferrer">Abrir proyecto</a>}
    </> : <h2 id="detail-title">Proyecto no encontrado</h2>}
  </dialog>
}
