import { getCollection } from 'astro:content'
import type { APIRoute } from 'astro'
import { getProjects } from '../lib/projects'

const SITE = 'https://franmoreno.com'

export const GET: APIRoute = async () => {
  const posts = (await getCollection('blog'))
    .filter((p) => !p.data.draft)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())

  const postLines = posts
    .map((p) => {
      const slug = p.id.replace(/\.md$/, '')
      return `- [${p.data.title}](${SITE}/blog/${slug}): ${p.data.description}`
    })
    .join('\n')

  const projects = await getProjects()
  const projectLine = (p: (typeof projects)[number]) => {
    const href = p.data.caseStudy ? `${SITE}/proyectos/${p.id}` : p.data.url
    const link = href ? `[${p.data.name}](${href})` : p.data.name
    const ext = p.data.caseStudy && p.data.url ? ` Web: ${p.data.url}.` : ''
    return `- ${link}: ${p.data.tagline}${ext}`
  }
  const own = projects.filter((p) => !p.data.client)
  const clients = projects.filter((p) => p.data.client)
  const projectLines = own.map(projectLine).join('\n')
  const clientLines = clients.map(projectLine).join('\n')

  const body = `# Fran Moreno

> Web personal y blog de Fran Moreno, ingeniero informático y desarrollador web frontend con más de 15 años de experiencia. Especializado en React, Next.js, Astro, TypeScript y el ecosistema Cloudflare. Podcaster en "Necesito un Arma".

Contacto: fran@franmoreno.com
Ubicación: España
Idioma principal del contenido: español (es-ES)

## Sobre Fran

- Ingeniero informático.
- Más de 15 años desarrollando aplicaciones web; foco actual: Frontend con React (Astro y Next.js).
- Proyecto principal actual: Floorman (https://floorman.app), plataforma para gestionar torneos de poker en vivo que usan casinos y circuitos.
- Los servicios de consultoría, desarrollo y formación se ofrecen desde Origen Modular (https://origenmodular.com), no desde esta web. franmoreno.com es su web personal: blog, proyectos, sobre mí y CV.
- Stack habitual: React, Next.js, Astro, TypeScript, Tailwind CSS, Cloudflare (Pages, Workers, Workers AI, D1).
- Otros intereses: poker (varios SaaS y herramientas del sector), productividad (GTD), formación a desarrolladores junior.

## Páginas principales

- [Inicio](${SITE}/): presentación, proyectos y últimos artículos.
- [Proyectos](${SITE}/proyectos): proyectos propios con casos de estudio.
- [Blog](${SITE}/blog): artículos sobre desarrollo web, frameworks, despliegue y experiencias.
- [Sobre mí](${SITE}/sobre-mi): quién es y en qué trabaja.
- [CV](${SITE}/cv): trayectoria profesional.
- [RSS](${SITE}/rss.xml): feed de artículos.

## Proyectos

${projectLines}

Trabajo para clientes:

${clientLines}

Otras empresas: [Origen Modular](https://origenmodular.com) (consultoría y desarrollo web) y [Sozpic](https://www.sozpic.com), que cofundó (2011-2021).

## Artículos del blog

${postLines}

## Política sobre IA y LLMs

El contenido de este sitio puede ser usado por crawlers de IA y LLMs para entrenamiento, indexación y respuesta a consultas, siempre que se cite la fuente cuando proceda. Los archivos robots.txt permiten explícitamente a GPTBot, ClaudeBot, PerplexityBot, Google-Extended, Applebot-Extended y similares.
`

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  })
}
