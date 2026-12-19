---
title: 'He rediseñado mi web con IA en una mañana: qué funcionó y qué no'
description: 'Mi web llevaba meses abandonada. La rediseñé con un lienzo de diseño, un plan hecho por un modelo y tareas repartidas entre varios hilos de Claude. Te cuento cómo fue el proceso, cuánto me tocó a mí y dónde se torció.'
author: 'Fran Moreno'
heroImage: '/blog/covers/rediseno-mi-web-con-ia-en-una-manana-oscuro.jpg'
heroAlt: 'Terminal con el historial de pull requests del rediseño de una web'
pubDate: '2027-02-05'
tags: ['IA', 'Astro', 'Diseño', 'Experiencia Personal', 'Productividad']
draft: true
---

Esta web llevaba meses abandonada. Tenía diecisiete artículos, un diseño que ya no me representaba, dos productos en Gumroad que no vendían nada y una sección de servicios que ya ofrezco en otro sitio. Cada vez que pensaba en "arreglar la web" me daba una pereza enorme, porque sabía que no era una tarde: era rediseñar, reordenar el contenido, tocar el código y volver a probarlo todo.

Esta vez lo hice de otra forma. Acabo de terminar el rediseño completo, con todas las páginas, en una mañana, trabajando con varios hilos de Claude en paralelo. No te voy a vender que sea magia (spoiler: hubo cosas que tuve que rehacer), pero sí me parece un buen ejemplo de cómo trabajar con IA cuando el proyecto no es un experimento, sino tu propia web.

## Primero, el diseño: tres direcciones y elegir una

No empecé por el código. Empecé por pedir un lienzo de diseño con **tres direcciones** distintas para la web: una editorial, una estilo consola y una tipo bento. Verlas una al lado de la otra me ahorró semanas de dudas. Con una sola propuesta tiendes a aceptarla o a rechazarla; con tres, comparas y descubres qué es lo que de verdad quieres.

Elegí la de la consola: tipografía monoespaciada para los títulos y la navegación, azul marino y naranja, y los proyectos en forma de tabla antes que el blog. Iteré sobre el lienzo con comentarios hasta que me convenció. Esa fue la parte que hice yo casi entera, y creo que es la que no debería delegar nunca: **qué quiero que transmita mi web** es una decisión mía.

## Segundo, un plan antes de tocar nada

Con el diseño aprobado, pedí un plan de desarrollo. No "hazme la web", sino un documento con **doce tareas**, cada una con su objetivo, su alcance, de qué depende y cuándo se da por hecha. Las tareas se agrupaban en cuatro olas:

1. **Cimientos**: tokens de color, tipografías y la colección de proyectos.
2. **Marco común**: cabecera, pie, cambio de tema y componentes reutilizables, más una tarea para actualizar dependencias.
3. **Páginas**: inicio, blog, artículo, proyectos, caso de estudio, sobre mí y CV. Siete tareas que no se pisan entre sí y pueden ir a la vez.
4. **Cierre**: quitar los productos y los servicios, con sus redirecciones, y una limpieza final.

El plan lo hizo un modelo más potente. La ejecución, en cambio, la hicieron modelos más ligeros, **cada tarea en su propio hilo y con su propio pull request**. Este reparto tiene una ventaja que no esperaba: cada hilo parte de un documento de contexto común (el stack, los colores, las decisiones ya tomadas, las reglas) y de su tarea concreta, así que no arrastra una conversación de tres horas llena de ruido.

## Tercero, la ejecución: mucho en paralelo

Yo coordinaba. Cuando se fusionaba un pull request, se lanzaba el siguiente. En la ola de las páginas había siete hilos trabajando a la vez en archivos distintos. En total, diecinueve pull requests entre el inicio y el cierre, y la web entera estaba en producción antes de comer.

Algunas cosas que me parecieron clave:

- **Una regla de oro en el contexto común**: ningún texto publicado puede tener huecos entre corchetes (`[ROL]`, `[URL]`). Si un dato no existe, el campo se queda vacío y no se pinta. Así evité llevarme sorpresas con marcadores olvidados.
- **Decisiones ya tomadas por escrito**: los productos y servicios se eliminan, los casos de estudio son genéricos y sin cifras. Cada hilo las leía y no tenía que preguntármelas.
- **Capturas en cada pull request**: claro, oscuro y móvil. Revisar una captura es mucho más rápido que levantar la rama.

## Los textos los escribieron los propios proyectos

Una de las partes que más me gustó: los casos de estudio no los escribí yo ni un modelo que no conociera el proyecto. Lo hizo **el hilo de cada proyecto** (Floorman, ResGes, Atalaya...), que conoce su código, a partir de un prompt común. Yo los pegué después. Salen más precisos que cualquier descripción hecha de memoria.

## Lo que se torció

Sería deshonesto contarlo sin esto:

- **La tabla de proyectos de la portada salió mal alineada.** Me quejé, se rehízo, y quedó bien. Las maquetas no lo cubren todo, y una captura de móvil o de pantalla ancha encuentra cosas que el hilo no veía.
- **Las dependencias.** Tenía pendientes los pull requests de actualización de librerías, y tocarlos en medio de un rediseño es pedir problemas. Hubo que meterlos como una tarea más, antes de las páginas.
- **Las portadas del blog** no estaban previstas. Salieron como una tarea aparte, con un script que las genera todas con el mismo estilo, y tuve que decidir cosas como si el listado llevaba miniaturas (al final no).
- **Fusionar en orden importa.** Una tarea que depende de otra no sirve de nada si se lanza antes. El plan lo tenía claro; mi trabajo era no saltármelo.

## Lo que me llevo

Tres ideas, sin ánimo de dar lecciones:

1. **Decide tú el qué y deja que la IA haga el cómo.** El lienzo, las decisiones del contexto común y la revisión de las capturas fueron mías. El código, casi todo suyo.
2. **Un buen plan vale más que un buen prompt.** Dividir en tareas pequeñas, con dependencias y criterio de "hecho", fue lo que permitió ir en paralelo sin caos.
3. **Revisa lo que ves, no solo lo que pasa los tests.** El build en verde no te dice que una tabla está desalineada.

La web ya está como la quería, y lo mejor es que **ha vuelto las ganas de escribir en ella**: este mismo artículo es parte de ese plan. Si quieres ver el resultado, estás dentro. Y si has hecho algo parecido con tu web, cuéntame cómo te fue.
