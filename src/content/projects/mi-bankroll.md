---
name: MiBankroll
tagline: "PWA para que jugadores de poker y casino lleven su banca, sus sesiones y sus deudas sin hojas de cálculo."
kind: "producto propio"
status: produccion
stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "Stripe", "Cloudflare"]
url: "https://mibankroll.com"
urlLabel: "mibankroll.com"
featured: false
order: 8
caseStudy: true
client: false
ficha:
  tipo: "producto propio (SaaS con plan gratuito y premium)"
  enUsoEn: "jugadores de poker y casino que gestionan su banca desde el móvil"
  arquitectura: "app Next.js en Cloudflare con Supabase (Postgres + RLS) y workers para correo y tareas programadas"
  stack: "Next.js · TypeScript · Supabase · Tailwind CSS · Stripe · Cloudflare"
  papel: "todo: producto, diseño, desarrollo y operación"
highlights:
  - title: "Sesiones y cronómetro en vivo"
    text: "Registras buy-in, cash-out y duración, o cronometras la sesión mientras juegas."
  - title: "Caja real de la banca"
    text: "Movimientos, préstamos y stakes se unen en un único saldo real de lo que es tuyo."
  - title: "Estadísticas y avisos"
    text: "Gráficas de resultados y notificaciones de préstamos pendientes o inactividad."
cover: "../../assets/projects/mi-bankroll.webp"
coverAlt: "Página de MiBankroll con el saldo de la banca, la evolución del mes y las últimas sesiones"
---

## el problema

Los jugadores suelen llevar la banca en una hoja de cálculo o en notas del móvil. Se mezclan sesiones, dinero prestado y partes vendidas a terceros, y al final nadie sabe cuánto dinero es realmente suyo.

## la solución

MiBankroll registra cada sesión y cada movimiento de dinero desde el móvil, instalable como app. Los préstamos y los stakes (partes de una sesión vendidas a otros) se anotan aparte y se descuentan del saldo, así que la cifra de Inicio es la banca real. Las estadísticas dan una visión por mes y por sitio, y la app avisa de los préstamos pendientes.

## cómo está hecho

Es una app Next.js con App Router desplegada en Cloudflare con el adaptador OpenNext. Los datos viven en Supabase con seguridad a nivel de fila en todas las tablas. El cálculo de la banca y los agregados del panel se hacen en funciones de Postgres, para que una sola llamada devuelva el resumen y no haya dos fuentes de verdad. Las escrituras pasan por Server Actions validadas con Zod y los cobros por Stripe, cuyo webhook audita cada evento y es idempotente. El correo y los recordatorios corren en workers de Cloudflare independientes. El service worker es deliberadamente mínimo: no cachea datos de usuario.

## qué he aprendido

Repetiría poner la lógica financiera en la base de datos, porque evita que cliente y servidor discrepen. Cambiaría la gestión de migraciones desde el principio: acabé con numeración duplicada que arrastro desde entonces. También probaría la versión móvil antes que la de escritorio, porque es donde se usa de verdad.
