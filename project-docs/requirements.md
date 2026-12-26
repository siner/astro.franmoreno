# Requisitos y Características del Blog

## Estructura de Posts

Cada post del blog debe seguir esta estructura en el frontmatter:

```markdown
---
title: 'Título del Post' # obligatorio
description: 'Descripción breve del post' # obligatorio
pubDate: '2027-01-08' # obligatorio
heroImage: '/blog/covers/<slug>-oscuro.jpg' # obligatorio
tags: ['Astro'] # por defecto ['otros']
author: 'Fran Moreno' # valor por defecto
modDate: '2027-01-10' # opcional
altImage: 'Texto alternativo' # opcional
featured: false # opcional
draft: true # opcional: solo visible en pnpm dev
---
```

El schema está en `src/content.config.ts`.

### Requisitos de Posts

- Los archivos deben estar en formato Markdown
- Ubicación: `src/content/blog/`
- Nombre de archivo: kebab-case descriptivo
- Imágenes destacadas: portadas en `/public/blog/covers/`, generadas con `scripts/generate-covers.mjs`
- Se permite la publicación de artículos personales y de bienestar, como el nuevo post sobre jardinería y crecimiento personal

## Características del Blog

- Listado de posts ordenados por fecha
- Páginas individuales para cada post
- Soporte para imágenes y código resaltado
- Optimización SEO
- Diseño responsive
