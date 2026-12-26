# franmoreno.com

Web personal de Fran Moreno: proyectos con casos de estudio, blog, sobre mí y CV. Astro 7, Tailwind CSS 4, Markdown, desplegada como sitio estático en Cloudflare Pages.

## Estructura

```
src/
├── components/
│   ├── ui/        # piezas del sistema "Consola" (Button, PromptLine, SectionTitle, TerminalCard, Tag, PageTitle)
│   ├── blog/      # Cover, PostList, TagChips
│   └── header, footer, ThemeToggle, Comments
├── content/
│   ├── blog/      # artículos (solo .md)
│   └── projects/  # proyectos y casos de estudio (un .md por proyecto)
├── data/          # site.ts, resume.ts
├── layouts/       # Layout.astro (meta, OG, JSON-LD)
├── lib/           # posts.ts, projects.ts, format.ts
├── pages/         # index, blog, blog/[slug], tags/[tag], proyectos, proyectos/[slug], sobre-mi, cv, 404, rss.xml, llms.txt
└── styles/        # globals.css (tokens de color y tipografías)
public/            # _headers, _redirects, site.webmanifest, imágenes del blog
scripts/           # generate-covers.mjs (portadas del blog)
project-docs/      # documentación del proyecto
```

El diseño ("Consola"): JetBrains Mono + Inter autoalojadas, tokens `bg`, `card`, `ink`, `mut`, `line`, `acc`, `ok`, `btn` en claro y oscuro (clase `.dark` en `<html>`). Las redirecciones (`/productos` → `/proyectos`, `/servicios` → Origen Modular) están en `public/_redirects`.

## Comandos

| Comando                   | Acción                                           |
| :------------------------ | :----------------------------------------------- |
| `pnpm install`            | Instala dependencias (Node: ver abajo)           |
| `pnpm dev`                | Servidor de desarrollo                           |
| `pnpm build`              | Genera `./dist/`                                 |
| `pnpm typecheck`          | `astro check`                                    |
| `pnpm preview-cloudflare` | Sirve `./dist` con `wrangler pages dev`          |

## Node y despliegue

Cloudflare Pages construye `main` y genera una preview por rama, con `pnpm run build` y salida `dist` (configurado en el panel de Cloudflare; no hay `wrangler.toml`). La versión de Node sale de `.nvmrc` / `.node-version`; `engines` en `package.json` marca el mínimo.

## Contenido

- Artículo nuevo: `src/content/blog/<slug>.md` (solo `.md`; schema en `src/content.config.ts`).
- Portada: añade el artículo en `scripts/generate-covers.mjs` y ejecútalo; `heroImage` apunta a la versión `-oscuro.jpg`.
- `draft: true` deja el artículo visible solo en `pnpm dev`. Para publicarlo hay que quitarlo y desplegar.
- Proyecto nuevo: `src/content/projects/<slug>.md`. Con `caseStudy: true` genera `/proyectos/<slug>`. Ningún texto puede contener huecos entre corchetes (el build falla).
