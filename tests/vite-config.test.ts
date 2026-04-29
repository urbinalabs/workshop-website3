// @vitest-environment node

import { describe, expect, it } from 'vitest'
import { loadPosts, loadSiteConfig } from '../src/content'
import { loadSiteContentModule, normalizeBase, reloadSiteContent } from '../vite.config'

describe('vite config', () => {
  it('normalizes doubled slashes in proxy base paths', () => {
    expect(normalizeBase('/namespace//bae271f//')).toBe('/namespace/bae271f/')
  })

  it('keeps relative base paths unchanged for static builds', () => {
    expect(normalizeBase('./')).toBe('./')
  })

  it('serves site config and posts through a virtual module during dev', () => {
    const code = loadSiteContentModule()
    const site = loadSiteConfig()
    const posts = loadPosts()

    expect(code).toContain(`export const site = ${JSON.stringify(site)}`)
    expect(code).toContain(`export const posts = ${JSON.stringify(posts)}`)
    expect(posts.map((post) => post.slug)).toEqual(['week-0-personal-website'])
  })

  it('reloads the browser when site content files change during dev', () => {
    const sentMessages: unknown[] = []

    reloadSiteContent({
      file: '/project/site.config.json',
      server: { ws: { send: (message: unknown) => sentMessages.push(message) } },
    })

    reloadSiteContent({
      file: '/project/src/posts/week-0-personal-website.md',
      server: { ws: { send: (message: unknown) => sentMessages.push(message) } },
    })

    expect(sentMessages).toEqual([{ type: 'full-reload' }, { type: 'full-reload' }])
  })
})
