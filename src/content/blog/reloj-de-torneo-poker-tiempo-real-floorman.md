---
title: 'Un reloj de torneo que todos ven igual: cómo lo resolví en Floorman'
description: 'El director pausa, sube de nivel y corrige tiempos mientras una pantalla gigante del casino y los móviles de los jugadores muestran lo mismo. Te cuento por qué guardo un instante y no una cuenta atrás.'
author: 'Fran Moreno'
heroImage: '/blog/covers/reloj-de-torneo-poker-tiempo-real-floorman-oscuro.jpg'
heroAlt: 'Reloj de torneo de poker con nivel de ciegas y tiempo restante'
pubDate: '2027-01-08'
tags: ['Floorman', 'Tiempo real', 'Arquitectura', 'TypeScript', 'Poker']
draft: true
---

Si has jugado un torneo de poker en vivo, conoces el reloj: una pantalla enorme con el nivel de ciegas, el tiempo que queda para el siguiente nivel y, si hay suerte, la hora a la que se hará el descanso. Parece lo más simple del mundo. Es un contador hacia atrás, ¿no?

Spoiler: no lo es. O mejor dicho, **sí lo es hasta que alguien lo toca**. En cuanto el director pausa por una discusión en una mesa, corrige un minuto que se pasó, retrocede un nivel porque se equivocó o la pantalla del casino se reinicia a mitad de la tarde, el contador ingenuo empieza a fallar. Y en una sala llena de gente que se juega dinero, que el reloj falle es el tipo de bug que te llaman por teléfono para contártelo.

En este artículo te cuento cómo está resuelto el reloj en [Floorman](/proyectos/floorman/), la plataforma que hago para gestionar torneos de poker en casinos y circuitos, y por qué la decisión más importante fue **dejar de guardar "cuánto queda"**.

## El enfoque ingenuo y por qué se rompe

La primera idea que se te ocurre es guardar el tiempo restante del nivel y que un proceso lo vaya decrementando cada segundo. El servidor (o el navegador del director) resta, y las pantallas leen el valor.

Los problemas llegan todos a la vez:

- **Dependes de que nadie se pierda un tick.** Si una pantalla se queda sin red diez segundos, cuando vuelve no sabe si se ha perdido eventos o no.
- **Cada pantalla acaba con su propio reloj.** Los `setInterval` de navegador no son precisos, derivan, y una pestaña en segundo plano los ralentiza. A los veinte minutos, la pantalla pública y el móvil del jugador ya no coinciden.
- **Pausar y reanudar es una fuente de errores.** Cada vez que alguien pausa hay que recalcular cuánto quedaba, y cada recálculo acumula un pequeño error.
- **No se puede reconstruir.** Si algo falla, no hay forma de saber qué reloj tenía razón.

La causa de fondo es siempre la misma: estás guardando un **estado derivado que cambia solo con el paso del tiempo**, y por tanto necesitas que alguien lo actualice continuamente.

## La idea: guardar un instante, no una cuenta atrás

En Floorman el reloj no guarda "quedan 12:34". Guarda **cuándo ocurre algo**: el instante en el que terminará el nivel actual si nadie toca nada. A partir de ahí, cualquier pantalla calcula lo que ve restando la hora actual a ese instante.

Dicho de otra forma, el estado de un reloj se reduce a muy pocas cosas:

```ts
type EstadoReloj =
  | { tipo: 'corriendo'; nivel: number; finDeNivel: number } // instante en ms
  | { tipo: 'pausado'; nivel: number; restanteMs: number }

function restanteMs(estado: EstadoReloj, ahora: number): number {
  if (estado.tipo === 'pausado') return estado.restanteMs
  return Math.max(0, estado.finDeNivel - ahora)
}
```

Fíjate en lo que ha pasado:

- **No hay nada que decrementar.** El valor mostrado es una función pura del estado y de la hora actual. Da igual si una pantalla se reinicia, se queda sin red o se abre por primera vez: calcula y ya está.
- **Todas las pantallas coinciden** porque comparten el mismo instante de fin de nivel. Si la pantalla del casino y el móvil de un jugador pintan 12:34 a la vez es porque ambos hacen la misma resta con el mismo dato.
- **Pausar y reanudar son dos transiciones simples.** Al pausar, calculas lo que quedaba y lo guardas. Al reanudar, sumas lo que quedaba a la hora actual y obtienes el nuevo instante de fin. Solo hay dos puntos donde se calcula algo, y los dos se pueden probar.

```ts
function pausar(estado: EstadoReloj, ahora: number): EstadoReloj {
  if (estado.tipo === 'pausado') return estado
  return { tipo: 'pausado', nivel: estado.nivel, restanteMs: restanteMs(estado, ahora) }
}

function reanudar(estado: EstadoReloj, ahora: number): EstadoReloj {
  if (estado.tipo === 'corriendo') return estado
  return { tipo: 'corriendo', nivel: estado.nivel, finDeNivel: ahora + estado.restanteMs }
}
```

Es el mismo truco que se usa en temporizadores de cocina bien hechos o en cualquier sistema donde "el tiempo pasa solo": no guardes lo que cambia solo, guarda **el punto fijo** a partir del cual se calcula.

## El motor es una función pura, y eso lo cambia todo

Con ese diseño, el reloj completo de Floorman es un **motor puro**: recibe el estado, una acción (subir nivel, pausar, ajustar tiempo...) y la hora, y devuelve un estado nuevo. No toca base de datos, no lee el reloj del sistema por su cuenta, no sabe nada de pantallas.

Eso trae tres ventajas muy concretas:

1. **Se testea con facilidad.** Simular un torneo de ocho horas con pausas, correcciones y cambios de nivel es llamar a una función con horas inventadas. No hay que esperar nada ni mockear temporizadores.
2. **Se comparte.** El mismo código corre en el servidor, en la pantalla pública y en la app del jugador, así que no hay dos implementaciones que puedan discrepar.
3. **Se puede recuperar.** Si una pantalla pierde la conexión, al volver pide el estado actual, aplica la función y listo. No necesita saber qué se perdió por el camino.

## La parte que sigue siendo difícil: la hora no es la misma en todas partes

Con el instante de fin guardado, queda una trampa que no se resuelve con arquitectura bonita: **cada dispositivo tiene su propia hora**. Si el móvil de un jugador va dos minutos adelantado, su reloj dirá que el nivel termina dos minutos antes.

La solución que uso es no fiarme de la hora del dispositivo para comparar con el instante del servidor. Al cargar, la pantalla pide la hora del servidor, calcula la diferencia con la suya y la aplica a partir de ese momento. No hace falta precisión de milisegundos (en un torneo de poker un segundo de diferencia es irrelevante), pero sí evitar errores de minutos.

Aquí aprendí una lección incómoda: **la pantalla pública del casino no es "un navegador cualquiera"**. Suele ser un televisor con un ordenador pequeño que lleva semanas encendido, con la hora que le haya tocado. Desde entonces trato la sincronización como una parte del producto, no como un detalle.

## Qué hace el director y qué hace el sistema

Este diseño tiene otra ventaja que no esperaba: separa muy bien **lo que decide una persona** de **lo que calcula el sistema**.

El director decide cuándo arranca, cuándo pausa, cuándo se pasa de nivel manualmente y cuándo se corrige un tiempo. Cada una de esas decisiones es una acción explícita que cambia el estado. Todo lo demás (cuánto queda, cuándo es el descanso, cuántos minutos faltan para la siguiente subida de ciegas) se **deriva** del estado sin que nadie tenga que mantenerlo.

Esto importa mucho en una sala real. El director no está mirando un panel técnico: está con la gente, resolviendo dudas, con el móvil en la mano. Si el sistema le exige mantener el reloj "bien cuadrado", acabará fallando. Si el reloj se cuadra solo y él solo corrige excepciones, funciona.

## Lo que haría diferente

Si empezara hoy el reloj desde cero, hay tres cosas que haría desde el primer día:

- **Escribir antes los tests de las transiciones raras.** Pausar justo al final de un nivel, retroceder un nivel con el reloj pausado, ajustar el tiempo por encima de la duración del nivel... Todos los bugs que he tenido estaban en esos bordes.
- **Registrar cada acción del director con su hora.** Con el motor puro, repetir la historia de un torneo para ver qué pasó es trivial, pero solo si guardaste las acciones.
- **Tratar la hora del dispositivo como dato no fiable desde el diseño**, no como parche posterior.

## Conclusión

Si tienes que mostrar un contador que muchos dispositivos deben ver igual, mi consejo es corto: **no guardes cuánto queda, guarda cuándo termina**. Casi todos los problemas del reloj ingenuo (derivas, pausas que acumulan error, pantallas que se descuadran) desaparecen cuando el valor que ves es una resta y no un estado que alguien tiene que mantener vivo.

Si te interesa ver cómo encaja esto con el resto de Floorman (el sorteo de mesas, las reentradas o el reparto de premios), tienes el caso de estudio en [Floorman](/proyectos/floorman/). Y si trabajas con tiempo real en tus proyectos, cuéntame qué enfoque usas: seguro que hay formas de hacerlo que no se me han ocurrido.
