---
name: PokerReads
tagline: "PWA para jugadores de poker en vivo: notas sobre rivales con IA, calculadoras y juegos diarios."
kind: "producto propio"
status: produccion
stack: ["Next.js", "TypeScript", "Cloudflare Workers AI", "Cloudflare D1", "Tailwind CSS", "PWA"]
url: "https://pokerreads.app"
urlLabel: "pokerreads.app"
featured: false
order: 7
caseStudy: true
client: false
ficha:
  tipo: "producto propio"
  enUsoEn: "jugadores de poker en vivo, desde el móvil"
  arquitectura: "PWA offline-first sobre Cloudflare, bilingüe español/inglés"
  stack: "Next.js · TypeScript · Cloudflare Workers AI · Cloudflare D1 · Tailwind CSS · PWA"
  papel: "todo: producto, diseño, desarrollo y operación"
highlights:
  - title: "Notas de rivales con IA"
    text: "Escribes una frase suelta sobre un jugador y la IA la convierte en etiquetas y un resumen que tú confirmas."
  - title: "Funciona sin conexión"
    text: "Las notas viven en el móvil, así que la app sirve igual en una sala sin cobertura."
  - title: "Calculadoras y juegos diarios"
    text: "Pot odds, ICM, push/fold y dos retos diarios de poker, gratis y sin cuenta."
cover: "../../assets/projects/pokerreads.webp"
coverAlt: "Página de PokerReads, la app de notas sobre rivales para poker en vivo"
---

## el problema

En una sala de poker en vivo te cruzas con los mismos rivales una y otra vez. Apuntar cómo juegan en papel es lento y se ve desde la otra punta de la mesa. Las apps de notas genéricas no entienden de poker, y las herramientas de poker que existen están pensadas para jugar online, no para tener el móvil discretamente sobre la mesa.

## la solución

PokerReads es una app web instalable en el móvil. Creas la ficha de un rival, escribes una nota con tus palabras y la IA la ordena: propone etiquetas de estilo (agresivo, pasivo, fish, nit…) y un resumen corto que tú revisas antes de guardar. Con la misma app calculas pot odds, ICM o rangos de push/fold sin crear cuenta. Hay además dos pequeños juegos diarios, uno de ver quién gana un showdown y otro de decidir una mano, que sirven para volver a la app cada día. Quien quiere más paga por la versión Pro, con sincronización entre dispositivos y fotos.

## cómo está hecho

Todo el backend corre en Cloudflare: Workers para la app, D1 para los datos, R2 para las fotos, KV para limitar el uso y Workers AI para la IA. La versión gratuita es offline-first: las notas se guardan en IndexedDB y la sincronización queda reservada a Pro. Un modelo pequeño no siempre devuelve JSON válido, así que valido cada respuesta con Zod y reintento si falla. Los juegos diarios son deterministas: se generan a partir de una semilla con la fecha, para que todo el mundo vea lo mismo. El servidor fija la fecha (el día cambia a medianoche en Madrid) y las soluciones no viajan en el bundle del juego diario, para que no se puedan leer antes de responder.

## qué he aprendido

Montar el pipeline de CI y las reglas de calidad antes de escribir funcionalidades me ha ahorrado muchos sustos. También volvería a hacer offline-first desde el día uno, porque un producto de mesa de poker tiene que funcionar sin cobertura. Cambiaría una cosa: hacer más pronto la traducción al inglés de todo el texto, porque tener los dos idiomas desde el principio condiciona cada pantalla.
