---
name: Floorman
tagline: "Plataforma para gestionar torneos de poker en vivo: relojes, mesas, entradas y premios, para casinos y circuitos."
kind: "producto propio"
status: produccion
stack: ["Next.js", "TypeScript", "PostgreSQL", "Drizzle", "Astro", "Turborepo"]
url: "https://floorman.app"
urlLabel: "floorman.app"
featured: true
order: 1
caseStudy: true
client: false
ficha:
  tipo: "producto propio, una app por cliente sobre un núcleo compartido"
  enUsoEn: "casinos y circuitos de poker en vivo"
  arquitectura: "monorepo con paquetes de dominio compartidos y una app fina por cliente"
  stack: "Next.js · TypeScript · PostgreSQL · Drizzle · Astro · Turborepo"
  papel: "todo: producto, diseño, desarrollo y operación"
highlights:
  - title: "Reloj de torneo en tiempo real"
    text: "El director controla niveles y pausas y la pantalla pública del casino muestra siempre el mismo instante de fin de nivel."
  - title: "Mesas, entradas y premios"
    text: "Sorteo de mesas, reentradas, flights, bounties y reparto de premios en un único flujo."
  - title: "Módulos activables por cliente"
    text: "Cada cliente tiene su marca y solo los módulos que contrata, sobre el mismo código de dominio."
cover: "../../assets/projects/floorman.webp"
coverAlt: "Panel del director con el reloj del torneo, el nivel de ciegas y el estado de las mesas."
---

## el problema

Los torneos en vivo se llevaban con hojas de cálculo, relojes sueltos y mucho papel. Cualquier cambio de última hora (una mesa que se rompe, una reentrada, un premio que se redondea) obligaba a rehacer cuentas a mano mientras la sala seguía jugando.

## la solución

Floorman reúne en una sola herramienta todo lo que pasa en una sala. El director abre el torneo, arranca el reloj, inscribe jugadores, reparte mesas y cierra el reparto de premios. El floor trabaja desde el móvil y valida jugadores escaneando su QR. En la sala, una pantalla pública muestra el reloj, las ciegas y las mesas, y los jugadores consultan lo suyo desde su propia app. Los circuitos, además, llevan ligas, clasificaciones y torneos de varios días repartidos entre varias sedes.

## cómo está hecho

Es un monorepo: la lógica de dominio (reloj, mesas, entradas, premios, multidía…) vive en paquetes compartidos y cada cliente tiene una app fina encima, con su propia base de datos y su propia marca. Esa decisión nació de ver que un SaaS multi-tenant no encajaba: cada casino y cada circuito tiene reglas y costumbres distintas, y es más sano clonar una app fina que llenar el núcleo de condicionales. El reloj usa un motor puro basado en un instante de anclaje, así que cualquier pantalla puede recalcular el estado sin depender de que no se haya perdido ningún evento. Las migraciones se validan contra el esquema real de cada app antes de llegar a producción, y la web comercial es una página estática aparte, en Astro.

## qué he aprendido

Extraer a paquetes compartidos pronto es lo que de verdad permite crear clientes nuevos sin empezar de cero, pero hay que hacerlo con tests de caracterización antes de mover nada. Volvería a fijar desde el principio qué app es la referencia de comportamiento, porque cuando dos apps resuelven lo mismo de forma distinta se acaba pagando la divergencia. Y trataría las migraciones de base de datos con más miedo desde el primer día.
