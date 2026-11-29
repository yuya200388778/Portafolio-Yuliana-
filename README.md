# Portafolio de Yuliana Cruz Betancourt

Proyecto final de React con IA, desarrollado en la línea de portafolio personal. El sitio presenta la formación de Yuliana en Tecnología en Sistemas de Información, su experiencia administrativa en Bancoomeva y un catálogo de 20 proyectos. Está construido con React 18, JavaScript y CSS.

## Ejecutar el portafolio

Con Node.js 22.13 o posterior y npm instalados, ejecuta estos comandos desde la raíz del repositorio.

```bash
npm install
npm start
```

Abre `http://localhost:3000` en el navegador. En producción ejecuta `npm run build` y luego `npm run serve`. El servidor Node sirve la página y las rutas `/api/chat` y `/api/contact`. El puerto se configura con `PORT`.

### Activar el chat

Abre el archivo `.env` en la raíz. En una copia nueva del repositorio, copia primero `.env.example` a `.env`. Escribe tu clave de la API de OpenAI después del signo igual de `OPENAI_API_KEY`, guarda y reinicia el servidor.

```dotenv
OPENAI_API_KEY=
OPENAI_MODEL=gpt-5-nano
```

La clave se utiliza en el servidor. Git excluye el archivo local. El modelo se puede cambiar por otro con acceso a la API de respuestas. [Documentación de OpenAI](https://developers.openai.com/api/docs/quickstart)

OpenAI retirará `gpt-5-nano` el 11 de diciembre de 2026. Para continuar a partir de esa fecha, cambia `OPENAI_MODEL` a `gpt-6-luna` y reinicia el servidor. [Calendario oficial de retiros](https://developers.openai.com/api/docs/deprecations)

El asistente recibe el perfil, el catálogo y hasta ocho mensajes previos por pregunta. El historial se guarda en el navegador y se puede borrar desde el chat. El formulario funciona de manera independiente y registra cada propuesta en `datos-privados/contactos.ndjson`. En un alojamiento con disco temporal, configura `CONTACT_DATA_DIR` para apuntar a un volumen persistente fuera del directorio público.

## Módulos y funcionamiento

La aplicación se recorre en una sola página. [App.js](src/App.js) reúne las secciones y la barra de navegación lleva a cada una mediante enlaces internos.

| Módulo | Qué puede hacer el visitante |
| --- | --- |
| Presentación y biografía | Ver la foto, el nombre y el perfil de Yuliana. Los botones **Ver proyectos** y **Contactar** llevan directamente a esas secciones. En **Sobre mí** se describen su formación, intereses y conocimientos. |
| Proyectos | Explorar los 20 proyectos en páginas de hasta 10 tarjetas, con categoría, título y descripción. **Anterior** y **Siguiente** recorren los resultados. Al pulsar una categoría se muestra su primera página. Cada filtro indica cuántos proyectos contiene y **Todos** recupera el catálogo completo. |
| Tecnologías, estudios y experiencia | Consultar la formación, tres tecnologías con imagen, las herramientas de IA del proyecto y la trayectoria laboral. Las experiencias se editan en el arreglo `experience` del perfil. |
| Propuesta de valor | Recorrer tres aportes mediante el carrusel y leer cómo se relacionan la experiencia administrativa y el diseño de sistemas. |
| Chat y contacto | Conversar con el asistente o registrar una propuesta mediante un formulario validado en el navegador y el servidor. La confirmación aparece al guardar la solicitud. El pie resume la formación de la autora. |

### Dónde se edita el contenido

- [Perfil](src/data/profile.js) reúne la presentación, la biografía, la experiencia, los conocimientos y las vías de contacto. El retrato se encuentra en `src/assets/yuliana.jpg`.
- [Catálogo](src/data/projects.js) contiene las categorías y el arreglo de proyectos. Si se completa el campo `url` de un proyecto, su tarjeta muestra el enlace **Ver proyecto**.
- [Sección de proyectos](src/sections/Projects.js) guarda la categoría seleccionada con `useState`. El evento `onClick` cambia la selección, `filter` obtiene los proyectos de esa categoría y `map` dibuja sus tarjetas.
- [Estilos](src/styles.css) define la presentación visual de las secciones y los componentes.

## Requisitos pendientes para la entrega

| Vista exigida por la guía | Qué falta completar |
| --- | --- |
| Presentación y biografía | Configurar al menos dos redes sociales. |
| Proyectos | Cada tarjeta debe mostrar cinco atributos y ofrecer un botón **Ver detalle** que abra un panel lateral con los ocho atributos del proyecto. La zona superior debe permitir filtrar por dos atributos, uno mediante un selector, con botones **Filtrar** y **Limpiar filtros**. |
| Trayectoria laboral | Añadir dos experiencias reales a la línea de tiempo para alcanzar las tres exigidas por la guía. |

La guía también evalúa el paso de datos mediante props, el ciclo de vida de los componentes, la carga de información con `useEffect`, el estado compartido con `useContext` y la asincronía con promesas. Para el módulo de IA se evalúan además la elección del modelo, el diseño de prompts y la optimización de tokens.
