# Analítica (Umami)

Umami autoalojado en `umami.franmoreno.com`. El script está en `src/components/Analytics.astro`, que carga `Layout.astro` (todas las páginas). Solo registra en `franmoreno.com` y `www.franmoreno.com`: localhost y las previews quedan fuera. Mide páginas vistas, Core Web Vitals y los eventos de abajo. Sin replays ni mapas de calor.

## Eventos

Cada clic genera como mucho un evento, en este orden de prioridad:

| Evento | Propiedades | Cuándo |
| --- | --- | --- |
| `cv_download` | `location` | Botón «descargar pdf» de /cv |
| `contact_click` | `location`, `method` (`email`) | Cualquier enlace `mailto:` |
| `outbound_click` | `url` (sin query ni hash), `location` | Cualquier enlace a otra web |
| `cta_click` | `location`, `label` | Botones principales con `data-cta` |

- `label`: `ver-proyectos`, `ver-blog`, `ver-cv`, `caso-destacado`, `volver-inicio`.
- `location`: el `data-track-location` del contenedor más cercano; si no hay, `header`, `footer` o `content`. La ruta de la página la añade Umami.

Un botón principal que lleva a otra web cuenta como `outbound_click`, no como `cta_click`.

Para medir un botón nuevo, ponle `data-cta="etiqueta"`. Los enlaces externos y de correo no necesitan nada.
