# franmoreno.com

Web personal de Fran Moreno: proyectos con casos de estudio, blog, sobre mí y CV. Astro 7, Tailwind CSS 4, MDX, desplegada como sitio estático en Cloudflare Pages.

## Estructura

```
src/
├── components/
│   ├── ui/        # piezas del sistema "Consola" (Button, PromptLine, SectionTitle, TerminalCard, Tag, PageTitle)
│   ├── blog/      # PostList, TagChips
│   └── header, footer, ThemeToggle, Comments
├── content/
│   ├── blog/      # artículos (Markdown/MDX)
│   └── projects/  # proyectos y casos de estudio (un .md por proyecto)
├── data/          # site.ts, resume.ts
├── layouts/       # Layout.astro (meta, OG, JSON-LD)
├── lib/           # posts.ts, projects.ts, format.ts
├── pages/         # index, blog, blog/[slug], tags/[tag], proyectos, proyectos/[slug], sobre-mi, cv, 404, rss.xml, llms.txt
└── styles/        # globals.css (tokens de color y tipografías)
public/            # _headers, _redirects, site.webmanifest, imágenes del blog
project-docs/      # documentación del proyecto
```

El diseño ("Consola"): JetBrains Mono + Inter autoalojadas, tokens `bg`, `card`, `ink`, `mut`, `line`, `acc`, `ok`, `btn` en claro y oscuro (clase `.dark` en `<html>`). Las redirecciones (`/productos` → `/proyectos`, `/servicios` → Origen Modular) están en `public/_redirects`.

## Comandos

| Comando                   | Acción                                           |
| :------------------------ | :----------------------------------------------- |
| `pnpm install`            | Instala dependencias (Node ≥ 22)                 |
| `pnpm dev`                | Servidor de desarrollo                           |
| `pnpm build`              | Genera `./dist/`                                 |
| `pnpm typecheck`          | `astro check`                                    |
| `pnpm preview-cloudflare` | Sirve `./dist` con `wrangler pages dev`          |

## Contenido

- Artículo nuevo: `src/content/blog/<slug>.md` (schema en `src/content.config.ts`).
- Proyecto nuevo: `src/content/projects/<slug>.md`. Con `caseStudy: true` genera `/proyectos/<slug>`. Ningún texto puede contener huecos entre corchetes (el build falla).
