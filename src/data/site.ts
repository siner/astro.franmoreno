export const NAV = [
  { label: 'blog', href: '/blog', match: ['/blog', '/tags'] },
  { label: 'proyectos', href: '/proyectos', match: ['/proyectos'] },
  { label: 'sobre-mi', href: '/sobre-mi', match: ['/sobre-mi'] },
  { label: 'cv', href: '/cv', match: ['/cv'] }
] as const

export const SOCIAL = [
  { label: 'github', href: 'https://github.com/siner' },
  { label: 'linkedin', href: 'https://www.linkedin.com/in/franmorenonavas/' },
  { label: 'rss', href: '/rss.xml' }
] as const

/** Quita la barra final (salvo en la raíz) para comparar rutas. */
export function normalizePath(pathname: string): string {
  return pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
}

/** ¿La ruta actual pertenece a esta entrada de navegación? */
export function isActive(
  item: { match: readonly string[] },
  pathname: string
): boolean {
  const path = normalizePath(pathname)
  return item.match.some((m) => path === m || path.startsWith(`${m}/`))
}
