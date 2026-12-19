---
title: 'RLS en Supabase: los errores que me han pasado en dos SaaS reales'
description: 'Row Level Security promete que cada usuario vea solo lo suyo, pero falla en silencio. Te cuento los fallos reales que he tenido en ResGes y MiBankroll: DELETE que no borra, roles que ya no existen, la service role y una lectura abierta que nadie notó.'
author: 'Fran Moreno'
heroImage: '/blog/covers/rls-supabase-errores-saas-reales-oscuro.jpg'
heroAlt: 'Políticas de Row Level Security de Supabase'
pubDate: '2027-01-22'
tags: ['Supabase', 'Seguridad', 'PostgreSQL', 'SaaS', 'Arquitectura']
draft: true
---

Cuando empecé con Supabase, Row Level Security me pareció casi magia: activas RLS en una tabla, escribes una política de una línea y la base de datos se encarga de que cada usuario vea solo lo suyo. Sin repetir comprobaciones en cada endpoint, sin olvidarte de un `WHERE user_id = ...` un viernes por la tarde.

Después de llevar dos SaaS reales a producción, [ResGes](/proyectos/resges/) y [MiBankroll](/proyectos/mi-bankroll/), mi opinión es más matizada: RLS es una gran idea, pero **falla en silencio**. Una política mal escrita no suele dar un error. Da un resultado que parece correcto y no lo es. En este artículo te cuento los fallos reales que me he encontrado y lo que haría distinto hoy.

## Dos modelos de acceso, dos niveles de dificultad

Mis dos proyectos son un buen contraste.

**MiBankroll** tiene el modelo más sencillo posible: un único propietario. Cada fila tiene un `user_id` y la política casi siempre es la misma:

```sql
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own sessions" ON sessions
  FOR ALL USING (auth.uid() = user_id);
```

Cada usuario ve y escribe solo lo suyo. Un detalle que conviene saber: en una política `FOR ALL` con solo `USING`, Postgres reutiliza esa condición como `WITH CHECK`, así que tampoco puedes insertar una fila con el `user_id` de otro.

**ResGes** es más complejo: un usuario puede tener varios negocios y dar acceso a otros usuarios (una gestoría, un encargado). Hay una tabla de membresía y las políticas tienen que resolver "¿eres el dueño, o miembro con permiso de escritura?":

```sql
CREATE POLICY expenses_business_members_update ON expenses
FOR UPDATE USING (
  EXISTS (
    SELECT 1 FROM businesses b
    WHERE b.id = expenses.business_id
      AND (b.owner_id = auth.uid()
        OR EXISTS (
          SELECT 1 FROM business_shared_access bsa
          WHERE bsa.business_id = b.id
            AND bsa.shared_user_id = auth.uid()
            AND bsa.access_level IN ('admin', 'operator')))));
```

Con un propietario único, RLS es casi trivial. Con membresías, **cada política es una pequeña pieza de lógica de negocio** y los errores empiezan a aparecer.

## Error 1: el DELETE que "funciona" y no borra

Este es mi favorito, porque es el que más desconcierta. Si una tabla tiene RLS activado y **no hay ninguna política de DELETE** para tu usuario, Postgres no devuelve un error: simplemente el borrado afecta a cero filas.

En ResGes me pasó dos veces. La primera, al revocar accesos compartidos. La segunda fue peor: un usuario invitado pulsaba "Borrar" en un gasto, la interfaz decía "Gasto borrado" y el gasto seguía ahí. Además, al editar un gasto yo borraba los pagos anteriores y volvía a insertar los nuevos; sin política de DELETE en los pagos, quedaban duplicados.

Lección: **después de cada borrado, comprueba cuántas filas se han afectado** y trata "cero" como un error, no como un éxito.

## Error 2: una política que habla de un valor que ya no existe

Los roles de los miembros de ResGes han cambiado tres veces: empezaron siendo `read` y `write`, pasaron a cuatro roles y acabaron en dos (`admin` y `operator`). Las políticas de algunas tablas seguían diciendo `access_level = 'write'`.

Resultado: ningún miembro compartido podía crear gastos pendientes, subir archivos en bloque ni guardar ficheros en el bucket, aunque la aplicación se lo permitía. Ningún error visible, ningún log. Los usuarios lo encontraron antes que yo.

La causa de fondo es que **el mismo bloque `EXISTS` estaba copiado en muchas tablas**. Cambiar los roles significaba acordarse de cambiarlo en todas. Hoy lo centralizaría en una función helper, algo como `has_business_role(business_id, roles)`, para que los roles vivan en un único sitio.

## Error 3: lo que el rol autenticado no puede leer

Una política de invitaciones consultaba `auth.users` para comparar emails. Funcionaba en mis pruebas con el rol de administración y fallaba para los usuarios reales: el rol `authenticated` no puede leer esa tabla. Hubo que reescribirla contra una tabla propia, `profiles`.

Cuando pruebes políticas, **hazlo siempre con el rol y el usuario que las usarán de verdad**, no con el panel de administración, que se salta todo.

## Error 4: la service role y la suplantación

Hay cosas para las que RLS no sirve. Los webhooks de Stripe, la cola de correos, los procesos programados o el panel de administración no tienen un usuario detrás, así que usan la **service role**, que se salta RLS por completo. En ResGes hay decenas de sitios que la usan.

La suplantación de usuarios para soporte lo complica más: cuando un administrador "se hace pasar" por un cliente, `auth.uid()` sigue siendo el administrador, así que RLS ya no protege nada y hay que usar el cliente de servicio. Las reglas que me he puesto:

- **El permiso se comprueba antes de crear el cliente con service role**, nunca después.
- Con ese cliente, **toda consulta lleva filtros explícitos**, porque RLS ya no está.
- Si el modo suplantación se activa con una cookie, **se revalida en cada lectura** que quien la envía es administrador. La cookie la controla el navegador, y no te puedes fiar de ella.

## Error 5: el IDOR que RLS no te evita

Otra sorpresa: tener RLS no significa que tu aplicación esté a salvo de los accesos indebidos a objetos. Tuve un caso con las URLs firmadas de Storage: la función comprobaba la pertenencia de una forma distinta al listado, y dejaba fuera a administradores, suplantación y miembros. La rehíce para usar **exactamente la misma lógica de acceso** que el listado y añadí un test con el caso "este archivo no pertenece a este gasto".

## Error 6: la política que lo dejaba todo abierto (y por qué nadie lo notó)

Este es el más serio, y el que más me ha enseñado. Revisando ResGes con calma descubrí que varias tablas con datos de clientes tenían una política de lectura con `USING (true)`, abierta a cualquiera, y que el rol anónimo tenía permisos sobre ellas. Con la clave pública de Supabase, que va en el código del navegador, se podía leer todo.

Lo curioso es **por qué existía y por qué nadie lo notó**. Esa política no estaba en ninguna migración: alguien (yo, en algún momento) la creó a mano desde el panel de Supabase. Y la aplicación funcionaba perfectamente, porque las políticas "buenas" solo cubrían al dueño del negocio, así que **los miembros invitados leían los datos gracias a esa política abierta**, no porque hubiera una regla para ellos. La app filtraba por negocio en el servidor y todo parecía correcto. El "funciona" tapaba el agujero.

El arreglo fue quitar las políticas abiertas y los permisos del rol anónimo, y escribir lecturas explícitas para el dueño y para los miembros. Después lo comprobé en la base con un miembro simulado: ve solo lo suyo, y el rol anónimo recibe un `permission denied`.

Y tuvo un efecto colateral instructivo. Al cerrar la lectura abierta, descubrí que tres rutas de la aplicación **solo funcionaban al suplantar a un usuario porque esa política dejaba ver todo**. Usaban el cliente normal con un identificador que no era el de la sesión, y RLS no sabe quién eres "de verdad" en ese caso. Hay que decidir explícitamente, ruta por ruta, si va con la sesión o con el cliente de servicio y filtros propios. Ahora hay un único punto de entrada para obtener el cliente.

La lección, en una frase: **si tus miembros dependen de una política abierta, tu modelo de acceso real vive en una excepción, no en tus reglas**.

## Error 7: RLS filtra filas, no columnas

En MiBankroll el modelo es el más simple posible (un propietario por fila), y aun así una auditoría de las migraciones me sacó los colores. Cosas que estaban mal y ya están corregidas:

- **La tabla de perfiles se podía leer entera**, con datos que no tenían por qué ser públicos. RLS decide qué *filas* ves, no qué *columnas*, así que "solo datos básicos" no existe si la política deja pasar la fila.
- **El usuario podía modificar su propia fila**, y con ella campos que solo debería tocar el servidor, como el rol o el plan. Lo mismo pasaba con las tablas de suscripción y uso: eran escribibles desde el cliente.
- **Varias políticas de UPDATE no tenían `WITH CHECK`**, con lo que se comprobaba qué fila podías tocar, pero no en qué la podías convertir.
- **Había funciones `SECURITY DEFINER` que recibían un identificador de usuario** y no comprobaban que fuera el tuyo.

Lo corregí todo en una migración: lecturas más estrechas, `WITH CHECK` donde faltaba, `search_path` fijo en las funciones y un **trigger que protege las columnas sensibles** para que un cliente no las pueda cambiar aunque la política le deje actualizar la fila. Las políticas ahora usan `(select auth.uid())`, y añadí los índices por `user_id` que faltaban. Hay un detalle que me hizo gracia: parte de esto no lo pude comprobar contra producción desde las migraciones, así que la auditoría debe hacerse también sobre `pg_policies` y no solo sobre el repositorio.

La lección: **las políticas protegen filas; para proteger columnas necesitas un trigger, permisos por columna o mover esos datos a otra tabla**.

## Lo que me faltaba: tests de aislamiento

Aquí viene la parte incómoda. Hoy no tengo tests automáticos de las políticas en ninguno de los dos proyectos (está apuntado como tarea pendiente en los dos). Tengo tests de la lógica de permisos de la aplicación, con Supabase simulado, y eso no prueba nada de lo que hace Postgres. Los fallos 1 y 2 los encontraron los usuarios en producción.

Si empezara hoy, lo primero sería un test de CI con dos usuarios y dos negocios, que ejecute las mismas consultas con la sesión de cada uno y compruebe que **A no ve nada de B**. Y otro que falle si una tabla de `public` no tiene RLS o no tiene políticas.

## Lo que haría distinto hoy

- **Nunca crear políticas ni permisos a mano en el panel.** Todo en migraciones, incluido el esquema base, y que el CI compare las políticas reales con las del repo.
- **Una regla de CI contra `USING (true)`** en tablas con datos de clientes, y revisar qué puede ver el rol anónimo en cada PR.
- **Escribir primero la política del miembro y después la del dueño.** Si los miembros dependen de una política abierta, algo va mal.
- **Decidir pronto cómo se suplanta a un usuario**, con un único punto de entrada para obtener el cliente.
- **Separar los datos públicos de los privados del perfil** y proteger las columnas sensibles desde el principio.
- **Una función helper única** para el acceso por negocio y rol, con `SECURITY DEFINER` y `search_path` fijo.
- **`(select auth.uid())` en las políticas**, para que Postgres evalúe la función una vez por consulta y no por fila, y medir con `EXPLAIN` sobre datos reales.
- **Revisar los avisos de seguridad de Supabase** (`get_advisors`) en cada despliegue.
- Una plantilla para las funciones `SECURITY DEFINER`: `search_path` fijo, comprobación explícita de `auth.uid()` y permisos de ejecución solo a quien toca.
- **Migraciones numeradas sin duplicados.** Parece un detalle, pero cuando una función se ha reescrito cinco veces, saber cuál es la vigente importa.

## Conclusión

RLS es una buena red de seguridad, pero no lo es si no la pruebas. Mi resumen sería: **escribe las políticas como si fueran código de negocio, centralízalas, y testea el aislamiento entre usuarios desde el principio**. Lo que no testeas, lo acabará descubriendo un usuario.

Si usas Supabase en un proyecto real, ¿qué fallos de RLS te has encontrado tú? Seguro que hay alguno que no se me ha ocurrido.
