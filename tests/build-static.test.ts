// @vitest-environment node

import { describe, expect, it } from 'vitest'
import { buildPages, injectAppHtml, pageShellForPath } from '../scripts/build-static'
import { siteTitle } from '../src/site-title'
import type { Post, SiteConfig } from '../src/content'

const site: SiteConfig = {
  name: 'Bertram Gilfoyle',
  role: 'Systems Architect',
  location: 'Pied Piper Hacker Hostel',
  bio: 'Learning pipelines and cloud infrastructure.',
  avatar: '',
  github: 'https://github.com/bertram-gilfoyle',
  linkedin: 'https://www.linkedin.com/in/bertram-gilfoyle',
}

const posts: Post[] = [
  {
    title: 'Week 0: Personal Website',
    slug: 'week-0-personal-website',
    date: '2026-04-24',
    status: 'Completed',
    summary: 'A short post explaining why this static personal website exists.',
    url: '/posts/week-0-personal-website.html',
    html: '<h1>Goals</h1>',
  },
]

describe('static build helpers', () => {
  it('injects rendered html into the vite app root', () => {
    const html = injectAppHtml('<div id="app"></div>', '<main>Rendered</main>')

    expect(html).toContain('<div id="app"><main>Rendered</main></div>')
  })

  it('injects the configured student title into the html shell', () => {
    const shell = '<title>Student Cloud Portfolio</title><div id="app"></div>'
    const html = injectAppHtml(shell, '<main>Rendered</main>', siteTitle(site))

    expect(html).toContain(
      '<title>Bertram Gilfoyle | Systems Architect | Pied Piper Hacker Hostel</title>',
    )
  })

  it('builds static pages for the home page and posts', async () => {
    const pages = await buildPages(site, posts)

    expect(pages.map((page) => page.path)).toEqual([
      'index.html',
      'posts/week-0-personal-website.html',
    ])
    expect(pages[0].html).toContain('/posts/week-0-personal-website.html')
    expect(pages[0].html).not.toContain('/config.json')
    expect(pages[1].html).toContain('Week 0: Personal Website')
  })

  it('rewrites relative shell assets for nested post pages', () => {
    const shell = [
      '<script type="module" crossorigin src="./assets/app.js"></script>',
      '<link rel="stylesheet" crossorigin href="./assets/app.css">',
    ].join('')

    const html = pageShellForPath(shell, 'posts/week-0-personal-website.html')

    expect(html).toContain('src="../assets/app.js"')
    expect(html).toContain('href="../assets/app.css"')
  })
})
