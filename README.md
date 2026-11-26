# Portafolio de Yuliana Cruz Betancourt

Proyecto final de React con IA, desarrollado en la línea de portafolio personal. El sitio presenta la formación de Yuliana en Tecnología en Sistemas de Información, su experiencia administrativa en Bancoomeva y un catálogo de 20 proyectos. Está construido con React 18, JavaScript y CSS.

## Ejecutar el portafolio

Con Node.js y npm instalados, ejecuta estos comandos desde la raíz del repositorio.

```bash
npm install
npm start
```

Abre `http://localhost:3000` en el navegador. Para generar la versión de producción en la carpeta `build/`, ejecuta `npm run build`.

## Módulos y funcionamiento

La aplicación se recorre en una sola página. [App.js](src/App.js) reúne las secciones y la barra de navegación lleva a cada una mediante enlaces internos.

| Módulo | Qué puede hacer el visitante |
| --- | --- |
| Presentación y biografía | Ver la foto, el nombre y el perfil de Yuliana. Los botones **Ver proyectos** y **Contactar** llevan directamente a esas secciones. En **Sobre mí** se describen su formación, intereses y conocimientos. |
| Proyectos | Explorar los 20 proyectos. Cada tarjeta muestra categoría, título y descripción. Al pulsar una categoría se actualiza la lista. Cada botón indica cuántos proyectos contiene y **Todos** restablece el listado completo. |
| Experiencia | Consultar la experiencia en Bancoomeva y las competencias desarrolladas en el área administrativa. |
| Contacto y pie de página | Abrir el cliente de correo desde el enlace de contacto. El correo configurado es de ejemplo. La sección también admite enlaces a LinkedIn y GitHub cuando se completan en el perfil. El pie muestra el año y el nombre de la autora. |

### Dónde se edita el contenido

- [Perfil](src/data/profile.js) reúne la presentación, la biografía, la experiencia, los conocimientos y las vías de contacto. El retrato se encuentra en `src/assets/yuliana.jpg`.
- [Catálogo](src/data/projects.js) contiene las categorías y el arreglo de proyectos. Si se completa el campo `url` de un proyecto, su tarjeta muestra el enlace **Ver proyecto**.
- [Sección de proyectos](src/sections/Projects.js) guarda la categoría seleccionada con `useState`. El evento `onClick` cambia la selección, `filter` obtiene los proyectos de esa categoría y `map` dibuja sus tarjetas.
- [Estilos](src/styles.css) define la presentación visual de las secciones y los componentes.

## Requisitos pendientes para la entrega

| Vista exigida por la guía | Qué falta completar |
| --- | --- |
| Presentación y biografía | Ampliar los dos párrafos de la biografía para cubrir un mínimo de tres elementos, configurar al menos dos redes sociales y añadir un resumen al pie de página. |
| Proyectos | Mostrar inicialmente los primeros 10 proyectos y paginar el resto de 10 en 10. Cada tarjeta debe mostrar cinco atributos y ofrecer un botón **Ver detalle** que abra un panel lateral con los ocho atributos del proyecto. La zona superior debe permitir filtrar por dos atributos, uno mediante un selector, con botones **Filtrar** y **Limpiar filtros**. |
| Stack tecnológico y estudios | Reunir los estudios y las tecnologías en una vista con al menos tres tarjetas de tecnologías, cada una con descripción e imagen. Incluir al menos dos herramientas de IA utilizadas y una línea de tiempo con un mínimo de tres experiencias laborales. |
| Chat y contacto | Conectar un chat a un modelo de IA mediante API para enviar mensajes, recibir respuestas y guardar el historial. Incorporar un formulario con nombre, apellidos, correo, teléfono y descripción del proyecto. Todos los campos son obligatorios. Nombre y apellidos admiten solo letras, hasta 20 caracteres por campo. El correo debe ser válido y el teléfono admite solo dígitos. Al enviar el formulario debe aparecer una confirmación. |
| Propuesta de valor | Crear una vista con título que explique qué aporta Yuliana en su profesión. Debe incluir una sección principal con carrusel, una segunda sección de contenido libre y un pie de página. |

La guía también evalúa el paso de datos mediante props, el ciclo de vida de los componentes, la carga de información con `useEffect`, el estado compartido con `useContext` y la asincronía con promesas. Para el módulo de IA se evalúan además la elección del modelo, el diseño de prompts y la optimización de tokens.
