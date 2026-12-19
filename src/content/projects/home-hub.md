---
name: Home Hub
tagline: "Un panel de casa para la cocina y el móvil: calendario, compra y avisos de la familia, manejado por voz."
kind: "herramienta propia · hogar"
status: en-desarrollo
stack: ["Cloudflare Workers", "Hono", "Preact", "D1", "Durable Objects", "Claude API"]
featured: false
order: 5
caseStudy: true
client: false
ficha:
  tipo: "herramienta propia"
  enUsoEn: "en casa, en el día a día de una familia"
  arquitectura: "un único Worker que sirve la API y la app instalable"
  stack: "Cloudflare Workers · Hono · Preact · D1 · Durable Objects · Claude API"
  papel: "todo: producto, diseño, desarrollo y operación"
highlights:
  - title: "Todo por voz"
    text: "Mantienes pulsado el micro, dices «el dentista el jueves a las cinco» y queda hecho, con un botón para deshacer."
  - title: "Calendario común y privado"
    text: "El calendario de casa es compartido, y cada uno puede conectar el suyo, que solo ve él."
  - title: "Avisos entre la familia"
    text: "Notas con notificación y número en el icono de la app, que se marcan como vistas o «me encargo»."
cover: "../../assets/projects/home-hub.webp"
coverAlt: "Pantalla «Hoy» de la app en el móvil, con lo que importa ahora, los avisos pendientes y la agenda de hoy y mañana."
---

## el problema

La organización de casa estaba repartida entre varias apps: el calendario en una, la lista de la compra en otra y los recados en el chat, donde se perdían. Apuntar algo con las manos ocupadas en la cocina era justo cuando más pereza daba. Y nadie tenía una vista única de qué pasa hoy.

## la solución

Home Hub junta en una sola app el calendario familiar, la compra, el tiempo, el menú y los avisos entre nosotros. Se instala en el móvil como una app más, y en una tablet de cocina funciona como panel fijo. Casi todo se hace hablando: «añade leche y huevos», «vacía lo ya comprado», «pon el pádel el martes en mi calendario». También se le puede preguntar en lenguaje natural, como «¿tenemos algo el sábado?», y te avisa cuando dos planes chocan o algo está a punto de empezar.

## cómo está hecho

Es un único Worker de Cloudflare que sirve la API, con Hono, y el frontend, con Preact, como recursos estáticos. Los datos van en D1, y un Durable Object con WebSockets avisa a cada pantalla abierta de que algo ha cambiado. La voz pasa por dos pasos: Whisper en Workers AI transcribe la frase y Claude, con un conjunto cerrado de herramientas, la convierte en acciones concretas. Lo de las herramientas cerradas fue deliberado: el modelo no puede inventar nada fuera de esas acciones, si una fecha es ambigua se niega en vez de adivinar, y cada comando queda registrado para poder deshacerlo entero. El calendario se lee por la API de Google y no por el feed iCal, que tarda horas en refrescarse. Así un evento creado por voz aparece al momento.

## qué he aprendido

Repetiría lo de un solo Worker sin infraestructura aparte, y lo de que toda acción por voz se pueda deshacer: es lo que hace que te fíes de hablarle. Lo diseñé primero para una tablet en la nevera y donde de verdad se usa es en el móvil, así que hoy empezaría por el móvil. También comprobaría antes las limitaciones del dispositivo: el navegador en modo kiosco de la tablet no permite el login de Google, y tuve que añadir un emparejamiento desde el móvil a mitad del proyecto.
