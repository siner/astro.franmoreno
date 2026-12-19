---
title: 'Un reloj de torneo que todos ven igual: cómo lo resolví en Floorman'
description: 'El director pausa, sube de nivel y corrige tiempos mientras una pantalla gigante del casino y los móviles de los jugadores muestran lo mismo. Te cuento por qué guardo un punto de anclaje y no una cuenta atrás que alguien tenga que ir restando.'
author: 'Fran Moreno'
heroImage: '/blog/covers/reloj-de-torneo-poker-tiempo-real-floorman-oscuro.jpg'
heroAlt: 'Reloj de torneo de poker con nivel de ciegas y tiempo restante'
pubDate: '2027-01-08'
tags: ['Floorman', 'Tiempo real', 'Arquitectura', 'TypeScript', 'Poker']
draft: true
---

Si has jugado un torneo de poker en vivo, conoces el reloj: una pantalla enorme con el nivel de ciegas, el tiempo que queda para el siguiente nivel y, si hay suerte, la hora del próximo descanso. Parece lo más simple del mundo. Es un contador hacia atrás, ¿no?

Spoiler: no lo es. O mejor dicho, **sí lo es hasta que alguien lo toca**. En cuanto el director pausa por una discusión en una mesa, corrige un minuto que se pasó, retrocede un nivel porque se equivocó o la pantalla del casino se reinicia a mitad de la tarde, el contador ingenuo empieza a fallar. Y en una sala llena de gente que se juega dinero, un reloj que falla es el tipo de bug que te llaman por teléfono para contártelo.

En este artículo te cuento cómo está resuelto el reloj en [Floorman](/proyectos/floorman/), la plataforma que hago para gestionar torneos de poker en casinos y circuitos, y por qué la decisión más importante fue **dejar de guardar "cuánto queda" como un número que alguien tiene que ir bajando**.

## El enfoque ingenuo y por qué se rompe

La primera idea es guardar el tiempo restante del nivel y que un proceso lo decremente cada segundo. El servidor (o el navegador del director) resta, y las pantallas leen el valor.

Los problemas llegan todos a la vez:

- **Dependes de que nadie se pierda un tick.** Si una pantalla se queda sin red diez segundos, al volver no sabe si se ha perdido algo.
- **Cada pantalla acaba con su propio reloj.** Los `setInterval` del navegador no son precisos, derivan, y una pestaña en segundo plano los ralentiza. A los veinte minutos, la pantalla pública y el móvil del jugador ya no coinciden.
- **Pausar y reanudar es una fuente de errores.** Cada vez que alguien pausa hay que recalcular cuánto quedaba, y cada recálculo puede acumular un pequeño error.
- **No hay a quién creer.** Si dos relojes discrepan, no existe una referencia que diga cuál tiene razón.

La causa de fondo es siempre la misma: estás guardando un **valor que cambia solo con el paso del tiempo**, y por tanto necesitas que alguien lo actualice continuamente.

## La idea: guardar un ancla, no una cuenta atrás

En Floorman el reloj no se mantiene a base de restar. Lo que se guarda es una **foto fija**: en qué nivel estamos, cuántos segundos quedaban, si está pausado o corriendo y **a qué hora se tomó esa foto** (el ancla). Mientras corre, lo que ves es siempre una resta: segundos guardados menos lo transcurrido desde el ancla. Dicho de otra forma, equivale a guardar *cuándo termina el nivel* (el ancla más lo que quedaba), pero guardado de forma que pausar, corregir y avanzar son escrituras triviales.

En esencia:

```ts
type EstadoReloj = {
  nivel: number
  restanteSeg: number // lo que quedaba en el momento del ancla
  pausado: boolean
  ancla: number // instante en ms en que se guardó el estado
}

function restanteVivo(estado: EstadoReloj, ahora: number): number {
  if (estado.pausado) return estado.restanteSeg
  const transcurrido = Math.floor((ahora - estado.ancla) / 1000)
  return Math.max(0, estado.restanteSeg - transcurrido)
}
```

Fíjate en lo que ha pasado:

- **El valor mostrado es una función pura del estado y de la hora.** Da igual si una pantalla se reinicia, se queda sin red o se abre por primera vez: calcula y ya está.
- **Todas las pantallas coinciden** porque parten del mismo ancla. Si la pantalla del casino y el móvil de un jugador pintan 12:34 a la vez es porque hacen la misma resta con el mismo dato.
- **Pausar y reanudar son dos transiciones simples.** Al pausar, calculas lo que quedaba y lo guardas con el estado en pausa. Al reanudar, marcas que corre y guardas un ancla nueva. No hay recálculos que acumulen error.

```ts
function pausar(estado: EstadoReloj, ahora: number): EstadoReloj {
  if (estado.pausado) return estado
  return { ...estado, restanteSeg: restanteVivo(estado, ahora), pausado: true, ancla: ahora }
}

function reanudar(estado: EstadoReloj, ahora: number): EstadoReloj {
  if (!estado.pausado) return estado
  return { ...estado, pausado: false, ancla: ahora }
}
```

Es el mismo truco de los temporizadores bien hechos: no guardes lo que cambia solo, guarda **el punto fijo** a partir del cual se calcula.

## El motor es una función pura, y eso lo cambia todo

Con ese diseño, el reloj de Floorman es un **motor puro**: recibe un estado y una acción (avanzar nivel, retroceder, pausar, reanudar, parar, ajustar tiempo, fijar tiempo) y devuelve el estado nuevo junto con una lista de **efectos** descritos como datos: "ha subido de nivel", "empieza un descanso", "se ha completado la estructura". El motor no toca la base de datos ni envía nada a las pantallas; eso lo hace la capa que lo usa, que es quien ejecuta los efectos.

Los estados son pocos: un reloj **corre** o está **pausado**, y cada nivel puede ser de juego o **descanso**. Las reglas de borde están escritas y probadas:

- Al llegar a cero, el nivel de juego salta al siguiente con su duración completa.
- Al llegar a cero en un **descanso**, el reloj se **pausa** y espera al director, que decide cuándo se reanuda el juego.
- Al llegar a cero en el **último nivel**, también se pausa.
- No se puede retroceder desde el primer nivel ni avanzar más allá del último.
- Los ajustes de tiempo son acumulativos y nunca bajan de cero.

Eso trae tres ventajas muy concretas:

1. **Se testea con facilidad.** Simular un torneo de ocho horas con pausas, correcciones y cambios de nivel es llamar a funciones con horas inventadas. No hay que esperar nada ni mockear temporizadores.
2. **Se comparte.** La misma aritmética, en un paquete común, la usan el servidor y el modo sala del navegador. Aun así, hay más de una app por encima del motor, con su propia capa de transporte, y ahí es donde hay que vigilar que no diverjan.
3. **Se recupera.** Si una pantalla pierde la conexión, al volver recibe el ancla actual y recalcula. Incluso si se ha pasado un cambio de nivel mientras estaba desconectada, el motor sabe ponerse al día aplicando las transiciones que correspondían.

## La parte que sigue siendo difícil: la hora no es la misma en todas partes

Con el ancla guardada queda una trampa que no se resuelve con arquitectura bonita: **cada dispositivo tiene su propia hora**. Si el móvil de un jugador va dos minutos adelantado, su reloj dirá que el nivel termina dos minutos antes.

La solución es no fiarse de la hora del dispositivo. Cada mensaje que manda el servidor lleva su propia hora, y el cliente calcula la diferencia con la suya (`horaServidor - Date.now()`) y la aplica en sus cálculos. Esa diferencia **se vuelve a medir con cada mensaje que llega**, así que si el reloj del equipo se desvía poco a poco, se corrige solo. Además, si la pantalla pasa un rato sin recibir nada, la interfaz lo detecta y avisa de que está sin conexión en lugar de seguir pintando una hora que ya no es de fiar.

Aquí aprendí una lección incómoda: **la pantalla pública del casino no es "un navegador cualquiera"**. Suele ser un televisor con un ordenador pequeño que lleva semanas encendido, con la hora que le haya tocado. Desde entonces trato la sincronización como parte del producto, no como un detalle.

Un matiz de honestidad: hoy no todas las pantallas están al mismo nivel. El modo pensado para la sala usa esta sincronización con la hora del servidor; otras vistas se apoyan en un ancla local más sencilla. Es el siguiente paso natural unificarlo todo.

## Qué hace el director y qué hace el sistema

Este diseño tiene otra ventaja que no esperaba: separa muy bien **lo que decide una persona** de **lo que calcula el sistema**.

El director decide cuándo arranca, cuándo pausa, cuándo se pasa de nivel manualmente y cuándo se corrige un tiempo. Cada una de esas decisiones es una acción explícita que cambia el estado. Todo lo demás (cuánto queda, cuándo es el descanso, cuántos minutos faltan para la siguiente subida de ciegas) se **deriva** del estado sin que nadie lo mantenga.

Esto importa en una sala real. El director no está mirando un panel técnico: está con la gente, resolviendo dudas, con el móvil en la mano. Si el sistema le exige mantener el reloj "bien cuadrado", acabará fallando. Si el reloj se cuadra solo y él solo corrige excepciones, funciona.

## Lo que haría diferente

Si empezara hoy el reloj desde cero, hay tres cosas que haría desde el primer día:

- **Escribir antes los tests de las transiciones raras.** Pausar justo al final de un nivel, retroceder un nivel con el reloj pausado, ajustar el tiempo por encima de la duración del nivel, qué pasa en un descanso que termina... Casi todos los bugs que he tenido estaban en esos bordes.
- **Registrar cada acción del director con su hora.** Con un motor puro, repetir la historia de un torneo para ver qué pasó es trivial, pero solo si guardaste las acciones. Hoy el sistema guarda el estado actual, no el historial de acciones, y es una carencia que reconozco.
- **Tratar la hora del dispositivo como dato no fiable desde el diseño**, no como un parche posterior.

## Conclusión

Si tienes que mostrar un contador que muchos dispositivos deben ver igual, mi consejo es corto: **no guardes un número que alguien tenga que ir restando; guarda un punto fijo y calcula el resto**. Casi todos los problemas del reloj ingenuo (derivas, pausas que acumulan error, pantallas que se descuadran) desaparecen cuando el valor que ves es una resta y no un estado que alguien tiene que mantener vivo.

Si te interesa ver cómo encaja esto con el resto de Floorman (el sorteo de mesas, las reentradas o el reparto de premios), tienes el caso de estudio en [Floorman](/proyectos/floorman/). Y si trabajas con tiempo real en tus proyectos, cuéntame qué enfoque usas: seguro que hay formas de hacerlo que no se me han ocurrido.
