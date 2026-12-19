---
name: Floorman
tagline: "Software de gestión de poker para casinos y circuitos: venta de entradas, torneos, mesas, premios, cash games y app de jugador."
kind: "producto propio"
status: produccion
stack: ["pnpm", "Turbo"]
url: "https://floorman.app"
urlLabel: "floorman.app"
featured: true
order: 1
caseStudy: true
client: false
ficha:
  tipo: "producto propio"
  enUsoEn: "casinos y circuitos de poker"
  arquitectura: "monorepo multi-tenant"
  stack: "pnpm · Turbo"
highlights:
  - title: "Torneos de principio a fin"
    text: "Venta de entradas, mesas, eliminaciones y premios."
cover: "../../assets/projects/floorman.webp"
coverAlt: "Captura de Floorman"
---

## la solución

Un único sistema para la sala: venta de entradas, gestión de torneos, mesas, premios y eliminaciones, además de cash games y una app para el jugador.

## cómo está hecho

Monorepo multi-tenant con pnpm y Turbo: cada casino y circuito es un tenant sobre la misma base.
