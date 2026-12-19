---
name: nib
tagline: "Convierte fotos de tu cuaderno, notas de voz y texto en un PRD listo para dárselo a un agente de código."
kind: "producto propio"
status: produccion
stack: ["Astro", "Preact", "Cloudflare Workers", "D1 y R2", "Workers AI", "Stripe"]
url: "https://mynib.dev"
urlLabel: "mynib.dev"
featured: false
order: 6
caseStudy: true
client: false
ficha:
  tipo: "producto propio"
  enUsoEn: "desarrolladores y makers que quieren pasar de una idea suelta a una especificación"
  arquitectura: "app Astro sobre Cloudflare Workers, con workflows asíncronos para la generación de pago"
  stack: "Astro · Preact · Cloudflare Workers · D1 y R2 · Workers AI · Stripe"
  papel: "todo: producto, diseño, desarrollo y operación"
highlights:
  - title: "Del cuaderno al PRD"
    text: "Subes fotos de tus bocetos, notas de voz o texto, y sale un PRD.md sin pagar nada."
  - title: "Packs de construcción"
    text: "Un pago único te da el PRD refinado, un archivo de contexto, tareas y un repo base."
  - title: "Tres puertas, una cuenta"
    text: "Entras con GitHub, Google o enlace por correo, y el email es la clave de la cuenta."
cover: "../../assets/projects/nib.webp"
coverAlt: "Página de ejemplo de nib con un PRD.md completo generado a partir de unas notas, con sus diez secciones"
---

## el problema

Las ideas nacen en un cuaderno, en una nota de voz o en un párrafo mal escrito. Antes de pedirle a un agente de código que las construya hace falta una especificación clara, y escribirla desde cero es justo lo que se suele saltar. El resultado son prompts vagos y proyectos que arrancan sin rumbo.

## la solución

nib lee lo que ya tienes: fotos del cuaderno, voz, texto o documentos. Lo ordena, te hace las preguntas que faltan y te devuelve un PRD en markdown, gratis y sin pasar por un formulario largo. Si quieres ir más lejos, hay packs de pago único con un PRD refinado, un archivo de contexto, una lista de tareas y un repo base con la configuración puesta. No genera código de funcionalidades: genera lo que un agente necesita para construirlas bien.

## cómo está hecho

Es una app Astro con islas Preact sobre Cloudflare Workers, con D1, R2 y KV para datos, subidas y sesiones. Toda llamada a un modelo pasa por un único módulo, que decide el carril: el gratuito usa modelos de Workers AI y el de pago usa Claude a través de un gateway, y solo se llega a él tras el pago. Las subidas van directas del navegador al almacenamiento con URLs firmadas, así que el Worker nunca transporta binarios. La generación de los packs corre en workflows asíncronos con webhooks de Stripe idempotentes. Un desafío anti-bot protege las dos rutas que gastan modelo con desconocidos.

## qué he aprendido

El embudo que yo daba por bueno tenía dos pulsaciones de más entre el visitante y su primer resultado, y por eso casi nadie llegaba a escribir su idea. Mover la caja de entrada a la portada fue más útil que pulir el ejemplo. Volvería a medir los modelos antes de fijarlos, porque los que parecían obvios tenían problemas de licencia o de formato. Y no construiría nada que convierta una especificación en venta hasta que alguien ajeno a mí haya generado una.
