import { useState } from 'react'

const contributions = [
  ['Ordenar la información', 'Un inventario es más útil cuando cada registro tiene un lugar y se puede consultar con facilidad. Ese principio guía mi interés por las bases de datos.'],
  ['Simplificar procesos', 'Una solicitud que se pierde entre correos puede convertirse en un registro con seguimiento. Me interesa diseñar herramientas que faciliten ese trabajo cotidiano.'],
  ['Acercar los datos a las personas', 'Un panel o una consulta tienen valor cuando ayudan a alguien a decidir qué hacer después. Por eso parto de las preguntas de quienes usan la información.'],
]

export default function Value() {
  const [index, setIndex] = useState(0)
  function step(delta) {
    setIndex(current => (current + delta + contributions.length) % contributions.length)
  }
  return (
    <section id="propuesta" className="split">
      <h2>Propuesta de valor</h2>
      <div className="split-body">
        <div className="value-slide" role="region" aria-roledescription="carrusel" aria-label="Mi aporte profesional">
          <div aria-live="polite" aria-atomic="true">
            <h3>{contributions[index][0]}</h3>
            <p>{contributions[index][1]}</p>
          </div>
          <div className="slide-controls">
            <button type="button" aria-label="Aporte anterior" onClick={() => step(-1)}>Anterior</button>
            <span>{index + 1} de {contributions.length}</span>
            <button type="button" aria-label="Aporte siguiente" onClick={() => step(1)}>Siguiente</button>
          </div>
        </div>
        <div>
          <h3>Del trabajo administrativo al diseño de sistemas</h3>
          <p>Mi experiencia en Bancoomeva y mi formación en sistemas se encuentran en una pregunta: ¿cómo facilitar el trabajo de quien necesita encontrar, registrar o compartir información?</p>
          <a href="#proyectos">Explorar el catálogo de proyectos</a>
        </div>
      </div>
    </section>
  )
}
