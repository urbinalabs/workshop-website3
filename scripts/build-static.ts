import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { library } from '@fortawesome/fontawesome-svg-core'
import { faGithub, faLinkedin } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { createServer } from 'vite'
import type { ViteDevServer } from 'vite'
import { createSSRApp } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { loadPosts, loadSiteConfig, type Post, type SiteConfig } from '../src/content'
import { siteTitle } from '../src/site-title'

export type StaticPage = {
  path: string
  html: string
}

library.add(faGithub, faLinkedin)

export function injectAppHtml(html: string, appHtml: string, title?: string): string {
  const withApp = html.replace('<div id="app"></div>', `<div id="app">${appHtml}</div>`)

  if (!title) {
    return withApp
  }

  return withApp.replace(/<title>.*<\/title>/, `<title>${title}</title>`)
}

export function pageShellForPath(shell: string, pagePath: string): string {
  const depth = pagePath.split('/').length - 1

  if (depth === 0) {
    return shell
  }

  const prefix = '../'.repeat(depth)

  return shell
    .replaceAll('src="./assets/', `src="${prefix}assets/`)
    .replaceAll('href="./assets/', `href="${prefix}assets/`)
}

async function renderWithServer(
  server: ViteDevServer,
  props: {
    view: 'home' | 'post'
    site: SiteConfig
    posts: Post[]
    post?: Post
  },
): Promise<string> {
  const module = await server.ssrLoadModule('/src/App.vue')
  const app = createSSRApp(module.default, props)
  app.component('font-awesome-icon', FontAwesomeIcon)

  return renderToString(app)
}

export async function buildPages(site: SiteConfig, posts: Post[]): Promise<StaticPage[]> {
  const server = await createServer({
    appType: 'custom',
    server: { middlewareMode: true, hmr: false },
    optimizeDeps: { entries: [], noDiscovery: true },
    logLevel: 'error',
  })

  try {
    const homeHtml = await renderWithServer(server, { view: 'home', site, posts })
    const pages: StaticPage[] = [{ path: 'index.html', html: homeHtml }]

    for (const post of posts) {
      pages.push({
        path: `posts/${post.slug}.html`,
        html: await renderWithServer(server, { view: 'post', site, posts, post }),
      })
    }

    return pages
  } finally {
    await server.close()
  }
}

/* v8 ignore start -- exercised by npm run build rather than unit tests */
async function writeStaticSite(): Promise<void> {
  const rootDir = dirname(fileURLToPath(import.meta.url))
  const projectRoot = join(rootDir, '..')
  const distDir = join(projectRoot, 'dist')
  const shell = readFileSync(join(distDir, 'index.html'), 'utf8')
  const site = loadSiteConfig()
  const posts = loadPosts()
  const pages = await buildPages(site, posts)

  for (const page of pages) {
    const outputPath = join(distDir, page.path)
    mkdirSync(dirname(outputPath), { recursive: true })
    writeFileSync(
      outputPath,
      injectAppHtml(pageShellForPath(shell, page.path), page.html, siteTitle(site)),
    )
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  await writeStaticSite()
}
/* v8 ignore stop */
