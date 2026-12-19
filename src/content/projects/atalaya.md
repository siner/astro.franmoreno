---
name: Atalaya
tagline: "Panel de operaciones que vigila todos mis proyectos y me avisa solo cuando algo falla de verdad."
kind: "herramienta propia"
status: uso-propio
stack: ["Cloudflare Workers", "Hono", "Astro", "D1", "KV", "TypeScript"]
featured: false
order: 3
caseStudy: true
client: false
ficha:
  tipo: "herramienta propia de operaciones"
  enUsoEn: "mis propios productos y los proyectos que opero para clientes"
  arquitectura: "monorepo con dos Workers: API con crons y panel SSR"
  stack: "Cloudflare Workers · Hono · Astro · D1 · KV · TypeScript"
  papel: "todo: producto, diseño, desarrollo y operación"
highlights:
  - title: "Alertas sin falsas alarmas"
    text: "Un incidente se abre tras varios fallos seguidos y se cierra al primer éxito, así que un fallo suelto nunca me despierta."
  - title: "Inventario que propone"
    text: "Cada noche descubre repos, Workers, bases de datos y copias de seguridad, y me propone vincularlos a un proyecto sin tocar nada por su cuenta."
  - title: "Un panel que no se cae"
    text: "El panel lee estado ya guardado, así que sigue rápido aunque falle alguno de los servicios que vigila."
cover: "../../assets/projects/atalaya.webp"
coverAlt: "Tablero de estado con los proyectos agrupados por cliente, cada uno con su semáforo, incidentes abiertos y últimos despliegues"
---

## el problema

Mantengo bastantes proyectos a la vez, cada uno con su repo, su base de datos, su despliegue y sus copias de seguridad. Enterarme de que algo estaba caído, caducado o sin backup dependía de que alguien me lo dijera o de que me acordara de mirar. Y las alertas sueltas que ya tenía generaban más ruido que información.

## la solución

Atalaya es un panel único con todos los proyectos agrupados por cliente. Cada uno tiene su estado, sus incidentes y la línea de tiempo de despliegues. Unos checks periódicos vigilan webs, certificados, dominios, servidores y dependencias. Cuando algo falla de verdad, me llega un aviso por Telegram. Cada noche se actualiza también un inventario de lo que existe en GitHub, Cloudflare, Coolify y Supabase, con hallazgos como una base de datos sin backup o una copia que lleva demasiado sin renovarse. Además hay páginas de estado públicas, que solo muestran el estado de cada proyecto y su disponibilidad.

## cómo está hecho

Son dos Workers de Cloudflare: una API con Hono que también ejecuta los crons, y un panel en Astro con renderizado en servidor. D1 es la fuente de verdad y KV guarda el último estado conocido y los contadores de fallos, así que el panel lee de KV y solo va a D1 para el histórico. Los checks son datos, no código: añadir un proyecto es insertar filas, no desplegar. El inventario solo propone; vincular un repo, crear un proyecto o descartar algo es siempre un clic mío, y que un recurso desaparezca de un listado completo solo lo marca, nunca lo borra. Lo hice así para que ningún fallo de lectura de una API externa pudiera dejarme el inventario roto.

## qué he aprendido

Haría igual lo de separar el estado en vivo del histórico y lo de que el sistema proponga y yo decida: me ha ahorrado más sustos que cualquier automatización agresiva. Cambiaría poco, quizá empezar antes con el inventario, porque es lo que más rápido me ha enseñado cosas que ni sabía que tenía sin vigilar.
