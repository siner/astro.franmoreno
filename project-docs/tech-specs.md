# Especificaciones Técnicas

## Stack Tecnológico

### Core

- **Framework**: [Astro 7](https://astro.build)
  - Framework web moderno enfocado en rendimiento y contenido estático
  - Sin islas de React: todo es Astro estático

### Estilos y UI

- **CSS Framework**: Tailwind CSS 4 (`@tailwindcss/vite`, sin tailwind.config)
  - Plugin de tipografía (@tailwindcss/typography)
  - Diseño responsive y mobile-first
  - Modo oscuro implementado
  - Tokens de color en `src/styles/globals.css` (`bg`, `card`, `ink`, `mut`, `line`, `acc`, `ok`, `btn`), tipografías JetBrains Mono e Inter autoalojadas

### Contenido y Data

- **Formato de Contenido**: Markdown (las colecciones solo cargan `.md`; `@astrojs/mdx` está instalado, sin uso)
  - Colección `blog` y colección `projects` (casos de estudio)
  - El RSS convierte el contenido con markdown-it y lo sanea con sanitize-html
- **RSS Feed**: @astrojs/rss

### Desarrollo

- **Lenguaje**: TypeScript
- **Herramientas de Desarrollo**:
  - Prettier con soporte Astro (prettier-plugin-astro)
  - Wrangler para desarrollo con Cloudflare

### Despliegue

- **Plataforma**: Cloudflare Pages (sitio estático, sin Functions)
  - Despliegue automático desde `main` y preview por rama
  - Build `pnpm run build`, salida `dist` (panel de Cloudflare)
  - Versión de Node en `.nvmrc` / `.node-version`
  - Cabeceras de caché y redirecciones en `public/_headers` y `public/_redirects`

## Estándares de Codificación

### Generales

- Nombres de archivos en kebab-case
- Tipado estricto con TypeScript
- Comentarios descriptivos en español
- Código y variables en inglés

### Componentes

- Componentes Astro para UI estática
- Props tipadas y documentadas
- Estilos con Tailwind, organizados por layout, componentes y utilidades

### Contenido

- Markdown (`.md`) para contenido de blog
- Frontmatter para metadata
- Imágenes optimizadas para web
- Rutas de archivos consistentes

## Estructura de Directorios

```
src/
  ├── content/
  │   ├── blog/          # Posts del blog
  │   └── projects/      # Proyectos y casos de estudio
  ├── components/        # Componentes Astro
  │   ├── ui/           # Componentes de interfaz reutilizables
  │   └── blog/         # Componentes específicos del blog
  ├── layouts/          # Plantillas de página
  ├── pages/            # Rutas y páginas
  │   └── ...
  └── styles/           # Estilos globales y configuración Tailwind
public/
  ├── blog/             # Imágenes y assets de los posts
  └── assets/           # Assets globales
```

## Convenciones de Nombrado

### Archivos

- Posts: `tema-descriptivo.md`
- Imágenes: `nombre-descriptivo.{webp|jpg}`
- Componentes Astro: `ComponentName.astro` (Header/footer en minúscula por herencia)

### Código

- Componentes: PascalCase
- Funciones y variables: camelCase
- Constantes: UPPER_SNAKE_CASE
- Tipos TypeScript: PascalCase con prefijo T o I (interfaces)

## Optimizaciones

- Imágenes servidas en formato WebP cuando sea posible
- Lazy loading de imágenes y componentes pesados
- Prefetch de rutas comunes
- Minificación de assets en producción
- Cache-Control headers optimizados
