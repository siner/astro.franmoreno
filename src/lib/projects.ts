import { getCollection, type CollectionEntry } from 'astro:content'

export type Project = CollectionEntry<'projects'>

const BRACKET_PLACEHOLDER = /\[[^\]]+\]/

/** Todos los proyectos publicados, ordenados por `order`. */
export async function getProjects(): Promise<Project[]> {
  const entries = await getCollection('projects', ({ data }) => !data.draft)
  for (const entry of entries) {
    if (entry.body && BRACKET_PLACEHOLDER.test(entry.body)) {
      throw new Error(`Hueco entre corchetes en el cuerpo de proyectos/${entry.id}`)
    }
  }
  return entries.sort((a, b) => a.data.order - b.data.order)
}

/** Proyectos con página de caso de estudio. */
export async function getCaseStudies(): Promise<Project[]> {
  return (await getProjects()).filter((p) => p.data.caseStudy)
}

/** Proyectos propios sin caso de estudio. */
export async function getOtherProjects(): Promise<Project[]> {
  return (await getProjects()).filter((p) => !p.data.caseStudy && !p.data.client)
}

/** Trabajo para clientes. */
export async function getClientWork(): Promise<Project[]> {
  return (await getProjects()).filter((p) => p.data.client)
}
