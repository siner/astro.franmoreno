---
name: ResGes
tagline: "App web para controlar gastos y rentabilidad de pequeños negocios, con facturas leídas por IA."
kind: "SaaS · gestión de negocios"
status: produccion
stack: ["Next.js", "TypeScript", "Supabase", "Stripe", "Resend", "Claude API"]
url: "https://resges.es"
urlLabel: "resges.es"
featured: false
order: 2
caseStudy: true
client: false
ficha:
  tipo: "SaaS de suscripción, producto propio"
  enUsoEn: "pequeños negocios, sobre todo de hostelería, y sus gestorías"
  arquitectura: "app Next.js (App Router) sobre Supabase, con RLS, cola de emails y webhooks"
  stack: "Next.js · TypeScript · Supabase · Stripe · Resend · Claude API"
  papel: "todo: producto, diseño, desarrollo y operación"
highlights:
  - title: "Facturas leídas por IA"
    text: "Subes una foto o un PDF y la IA extrae proveedor, importes y líneas; tú solo revisas."
  - title: "Gastos por correo"
    text: "Cada negocio tiene una dirección propia: reenvías la factura y aparece como gasto pendiente."
  - title: "Asesor de precios"
    text: "Compara cada compra con la anterior del mismo proveedor y avisa cuando un producto sube."
cover: "../../assets/projects/resges.webp"
coverAlt: "Pantalla de precios con productos, variación respecto a la compra anterior y avisos de subida"
---

## el problema

En muchos negocios las facturas acaban en una carpeta, en el móvil o en el correo. Pasar todo a mano al final de mes es lento y se hace tarde. Y nadie se da cuenta de que un proveedor ha subido un producto hasta que mira el margen.

## la solución

ResGes junta los gastos, los ingresos y los informes de rentabilidad de cada negocio en un solo sitio. La gente sube la factura desde el móvil, la envía por correo o hace una carga masiva. La IA la lee y deja el gasto en una bandeja de pendientes para revisarlo. El dashboard y los informes mensuales muestran cómo va el negocio, y el asesor de precios avisa de las subidas de los proveedores. También se puede dar acceso a la gestoría sin compartir credenciales.

## cómo está hecho

Es una app Next.js con App Router y server actions, sobre Supabase (Postgres, Auth y Storage). Los permisos se resuelven con RLS y con roles de acceso compartido, y la service role solo se usa en servidor tras comprobar quién llama. La lectura de facturas va a un módulo propio sobre la API de Claude. Si falla, guarda un código de error y deja reintentar, en vez de enseñar el error crudo. El correo entrante lo recibe Resend por webhook con firma verificada y el flujo está aislado de la base de datos y de la red, así que se prueba de punta a punta con tests. Las suscripciones van con Stripe y los emails salen de una cola asíncrona con reintentos.

## qué he aprendido

Haría igual lo de guardar las líneas de cada factura desde pronto: el asesor de precios salió de ahí. Cambiaría la documentación: se quedó atrás respecto al código y hoy es el propio repo el que cuenta la verdad. También metería los tests y las migraciones en el pipeline desde el principio, no a mano.
