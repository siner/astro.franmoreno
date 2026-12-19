---
name: Torneos Poker Live
tagline: "Calendario de torneos de poker, casinos y circuitos de España, con panel de administración propio."
kind: "producto propio"
status: produccion
stack: ["Next.js", "Supabase", "Cloudflare Workers", "Workers AI", "Cloudflare R2", "Turborepo"]
url: "https://torneospokerlive.com"
urlLabel: "torneospokerlive.com"
featured: false
order: 4
caseStudy: true
client: false
ficha:
  tipo: "producto propio"
  enUsoEn: "jugadores de poker, casinos y circuitos de España"
  arquitectura: "monorepo con web pública, panel de administración y workers"
  stack: "Next.js · Supabase · Cloudflare Workers · Workers AI · Cloudflare R2 · Turborepo"
  papel: "todo: producto, diseño, desarrollo y operación"
highlights:
  - title: "Calendario de torneos"
    text: "Búsqueda con filtros por fecha, casino y buy-in, y fichas de torneo, evento, casino y circuito."
  - title: "Scraper con IA"
    text: "Un worker lee webs, APIs e imágenes de los casinos y propone torneos que yo valido antes de publicarlos."
  - title: "Cuenta y avisos del jugador"
    text: "Favoritos, calendario personal en .ics y resumen semanal por email de lo que le interesa."
cover: "../../assets/projects/torneos-poker-live.webp"
coverAlt: "Listado de torneos del día en Torneos Poker Live, con hora, casino y buy-in de cada uno"
---

## el problema

Los torneos de poker en España se anunciaban cada casino a su manera: una web, una imagen en redes, un PDF. Para saber qué había esta semana tenías que mirar media docena de sitios. Y quien lo mantenía al día, copiando datos a mano, perdía el tiempo en lo menos interesante.

## la solución

Una web que junta torneos, eventos, casinos, circuitos y noticias en un solo sitio. El jugador filtra, guarda favoritos, se baja su calendario personal y recibe un resumen semanal por email. Yo gestiono todo desde un panel de administración con una bandeja de validación: lo que entra automáticamente queda pendiente hasta que lo reviso. También hay un asistente que clona la programación de un mes a otro para no empezar de cero.

## cómo está hecho

Es un monorepo con Turborepo y pnpm: la web pública y el admin son dos apps de Next.js que comparten componentes, tipos de la base de datos y utilidades. Los datos viven en Supabase y los ficheros en R2; la web corre en Cloudflare Workers y el admin en Docker. Hay cinco workers pequeños, cada uno con una única responsabilidad: scraping, sincronización de feeds, subida de ficheros, imágenes para redes y notificaciones. Lo que más me ha costado es el scraper. La IA extrae el torneo, pero importes y fechas los valida y corrige código determinista, porque no me fío de un modelo para dinero. Además cada fuente se procesa en su propia invocación, y un fallo de una no tumba a las demás. Para los organizadores que publican un feed, el worker de sincronización lo importa sin borrar nunca nada: si el feed falla, se reintenta y los datos se quedan como estaban.

## qué he aprendido

Repetiría el monorepo y los workers separados: aíslan fallos y son fáciles de entender. Lo mismo con la validación manual de lo que entra automáticamente, porque la IA se equivoca de formas raras. Cambiaría una cosa: pasaría antes a feeds oficiales de los organizadores y dejaría el scraping como plan B, porque es más frágil y más caro de mantener.
