// Genera las portadas del blog (estilo Consola) en public/blog/covers/.
// Uso: node scripts/generate-covers.mjs   (requiere playwright resoluble: NODE_PATH=$(npm root -g) si está global)
import { mkdirSync } from 'node:fs'
import { createRequire } from 'node:module'

const { chromium } = createRequire(import.meta.url)('playwright')

const OUT = new URL('../public/blog/covers/', import.meta.url).pathname
mkdirSync(OUT, { recursive: true })

// [tipo, texto]: o = ok (verde), e = acento (naranja), n = neutro
const items = [
  ['3-herramientas-desarrollo-fullstack-2025', 'which cursor supabase nextjs', '3 herramientas que me hacen más productivo', ['Herramientas', 'Productividad', 'IA'],
    [['o', '✓ cursor ...... editor'], ['o', '✓ supabase ..... backend'], ['o', '✓ next.js ..... front'], ['n', '3 / 3 instaladas']]],
  ['comenzando-custom-post-types-wordpress', 'wp scaffold post-type', 'Comenzando con Custom Post Types en WordPress', ['WordPress', 'PHP', 'CMS'],
    [['n', "register_post_type("], ['e', "  'proyecto',"], ['n', "  ['public' => true]"], ['n', ');']]],
  ['como-la-ia-ha-cambiado-mi-forma-de-programar', 'claude "refactoriza esto"', 'Cómo la IA ha cambiado mi forma de programar', ['IA', 'Productividad', 'Cursor'],
    [['o', '+ const plan = await ask(ia)'], ['o', '+ review(plan)'], ['e', '- copiarDeStackOverflow()'], ['o', '✓ tests pasan']]],
  ['como-organizo-mi-semana-desarrollador-kit-gtd', 'cat semana.md', 'Cómo organizo mi semana como desarrollador', ['GTD', 'Todoist', 'Notion'],
    [['o', '[x] inbox a cero'], ['o', '[x] revisión semanal'], ['n', '[ ] proyecto A'], ['n', '[ ] proyecto B']]],
  ['de-codigo-a-cultivo', 'git commit -m "riego"', 'De código a cultivo: mi pasión por las plantas', ['Vida personal', 'Jardinería'],
    [['n', 'luz ......... 6 h'], ['n', 'riego ....... 2 / sem'], ['o', '✓ brote nuevo'], ['n', 'deploy: balcón']]],
  ['desplegando-nextjs-app-router-server-actions-cloudflare-pages', 'wrangler pages deploy', 'Next.js con Server Actions en Cloudflare Pages', ['Next.js', 'Cloudflare', 'Despliegue'],
    [['n', 'build ........ ok'], ['n', 'functions ... 4'], ['o', '✓ deployed'], ['n', '→ *.pages.dev']]],
  ['experiencia-nextjs-vs-astro-proyectos-personales', 'diff nextjs astro', 'Cuándo elijo Next.js y cuándo Astro', ['Astro', 'Next.js', 'Frameworks'],
    [['e', '- app/ (next)'], ['o', '+ src/pages (astro)'], ['n', 'js enviado: 0 kB'], ['n', 'elige según el caso']]],
  ['flujo-gtd-semanal-desarrollador', 'gtd review --semanal', 'Mi flujo GTD semanal como desarrollador', ['GTD', 'Notion', 'Todoist'],
    [['o', '✓ capturar'], ['o', '✓ aclarar'], ['o', '✓ organizar'], ['n', '→ revisar']]],
  ['gestionar-vida-notion-metodologia-gtd', 'notion new vida.db', 'Gestionar tu vida con Notion y GTD', ['GTD', 'Notion', 'Productividad'],
    [['n', 'bandeja ..... 12'], ['n', 'proyectos ... 5'], ['n', 'próximas ..... 9'], ['o', '✓ sincronizado']]],
  ['introduccion-a-cloudflare-workers', 'wrangler init hola-worker', 'Introducción a Cloudflare Workers', ['Cloudflare', 'Serverless'],
    [['n', 'export default {'], ['n', '  fetch() {'], ['o', "    return new Response('hola')"], ['n', '}}']]],
  ['moss-your-virtual-sysadmin', 'moss deploy --php', 'Moss.sh, tu sysadmin virtual', ['SysAdmin', 'Hosting', 'DevOps'],
    [['o', '✓ servidor creado'], ['o', '✓ php 7.4 + nginx'], ['o', '✓ parches al día'], ['n', 'uptime ... 99.9%']]],
  ['moviendo-mis-side-projects-a-cloudflare', 'git push cloudflare', 'Moviendo mis side projects a Cloudflare', ['Cloudflare', 'Hosting', 'Side Projects'],
    [['e', '- vercel.app'], ['o', '+ pages.dev'], ['n', 'builds ..... rápidos'], ['o', '✓ migrado']]],
  ['objetivos-personales-y-profesionales-2023', 'cat objetivos-2023.md', 'Objetivos personales y profesionales para 2023', ['Objetivos', 'GTD'],
    [['o', '[x] ordenar proyectos'], ['n', '[ ] lanzar producto'], ['n', '[ ] leer 12 libros'], ['n', '[ ] más deporte']]],
  ['opennext-cloudflare-limites-reales-parte-1', 'wrangler deploy', 'OpenNext en Cloudflare: los límites reales (1)', ['Next.js', 'OpenNext', 'Workers'],
    [['n', 'worker size ... 3 MiB'], ['n', 'cpu time ...... 10 ms'], ['e', '✗ limit exceeded'], ['o', '✓ fallback ok']]],
  ['opennext-cloudflare-limites-reales-parte-2', 'wrangler tail --cache', 'OpenNext en Cloudflare: caché e ISR (2)', ['Next.js', 'ISR', 'Cache'],
    [['n', 'cache ...... HIT'], ['e', 'isr ........ STALE'], ['n', 'revalidate: 60'], ['o', '✓ regenerado']]],
  ['web-development-technologies-learn-2021', 'npm i react tailwind', 'Web technologies I want to learn in 2021', ['Aprendizaje', 'React', 'Tailwind'],
    [['n', 'react ....... [ ]'], ['n', 'tailwind .... [ ]'], ['n', 'jamstack .... [ ]'], ['o', '→ 2021.todo']]],
  ['reloj-de-torneo-poker-tiempo-real-floorman', 'floorman clock --nivel 7', 'Un reloj de torneo que todos ven igual', ['Floorman', 'Tiempo real', 'Arquitectura'],
    [['n', 'fin de nivel .. 21:40:00'], ['n', 'ahora ......... 21:27:26'], ['o', '✓ quedan 12:34'], ['e', '✗ ya no hay tick']]],
  ['rediseno-mi-web-con-ia-en-una-manana', 'git log --oneline --merges', 'He rediseñado mi web con IA en una mañana', ['IA', 'Astro', 'Diseño'],
    [['o', '✓ T01 tokens y fuentes'], ['o', '✓ T04..T10 páginas (x7)'], ['e', '↻ home: rehacer tabla'], ['o', '✓ 19 PRs fusionados']]],
  ['repaso-2026-propositos-2027', 'git log --since=2026 --until=2027', 'Repaso de 2026 y lo que le pido a 2027', ['Objetivos', '2027'],
    [['o', '✓ trabajo nuevo'], ['o', '✓ floorman crece'], ['e', '✗ blog: sin constancia'], ['n', '[ ] más ejercicio']]],
  ['rls-supabase-errores-saas-reales', 'psql -c "DELETE FROM expenses"', 'RLS en Supabase: los errores de dos SaaS reales', ['Supabase', 'Seguridad', 'PostgreSQL'],
    [['n', 'DELETE 0'], ['e', '✗ 0 filas afectadas'], ['n', 'política: sin DELETE'], ['o', '✓ test de aislamiento']]],
  ['workers-ai-cloudflare-evaluacion-arquitectura', 'ai.run("@cf/llama")', 'Workers AI: compite por un sitio en tu arquitectura', ['Workers AI', 'Arquitectura'],
    [['n', 'modelo ..... edge'], ['n', 'latencia ... baja'], ['o', '✓ cabe en la arq.'], ['e', '? no reemplaza a OpenAI']]]
]

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;')
const html = ([slug, cmd, title, tags, art], dark) => {
  const c = dark
    ? { bg: '#0b1622', card: '#12202f', ink: '#e8eef4', mut: '#9fb0c1', line: '#25384c', acc: '#ff8f55', ok: '#6fd3a0', grid: '#25384c55' }
    : { bg: '#f6f7f9', card: '#ffffff', ink: '#14263a', mut: '#51606f', line: '#d5dbe2', acc: '#c2410c', ok: '#1d6b45', grid: '#d5dbe288' }
  const col = { o: c.ok, e: c.acc, n: c.ink }
  return `<style>*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;font-family:'JetBrains Mono','DejaVu Sans Mono',monospace;background:${c.bg};color:${c.ink};position:relative;overflow:hidden;
background-image:linear-gradient(${c.grid} 1px,transparent 1px),linear-gradient(90deg,${c.grid} 1px,transparent 1px);background-size:40px 40px}
.l{position:absolute;left:70px;top:90px;width:560px}
.cmd{font-size:20px;color:${c.mut};margin-bottom:26px}.cmd s{text-decoration:none;color:${c.ok}}
h1{font-size:44px;line-height:1.2;font-weight:700}h1 u{text-decoration:none;color:${c.acc}}
.win{position:absolute;right:70px;top:90px;width:430px;background:${c.card};border:1px solid ${c.line};border-radius:10px}
.bar{display:flex;gap:7px;padding:12px 14px;border-bottom:1px solid ${c.line};align-items:center;font-size:13px;color:${c.mut}}
.bar i{width:10px;height:10px;border-radius:50%;background:${c.line}}
pre{padding:22px;font-size:18px;line-height:1.7;font-family:inherit;white-space:pre-wrap}
.t{position:absolute;left:70px;bottom:60px;font-size:20px;color:${c.acc}}
.f{position:absolute;right:70px;bottom:60px;font-size:20px;color:${c.mut}}</style>
<div class=l><div class=cmd><s>$</s> ${esc(cmd)}</div><h1>${esc(title)}<u>_</u></h1></div>
<div class=win><div class=bar><i></i><i></i><i></i><span style="margin-left:8px">${slug.slice(0, 28)}.log</span></div>
<pre>${art.map(([k, t]) => `<span style="color:${col[k]}">${esc(t)}</span>`).join('\n')}</pre></div>
<div class=t>${tags.map((t) => '#' + esc(t)).join('  ')}</div><div class=f>franmoreno.com</div>`
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const item of items) {
  for (const dark of [true, false]) {
    await page.setContent(html(item, dark))
    await page.screenshot({ path: `${OUT}${item[0]}-${dark ? 'oscuro' : 'claro'}.jpg`, type: 'jpeg', quality: 88 })
  }
}
await browser.close()
console.log(`${items.length * 2} portadas generadas`)
