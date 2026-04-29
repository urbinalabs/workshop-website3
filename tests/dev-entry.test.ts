import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { loadSiteConfig } from '../src/content'
import { siteTitle } from '../src/site-title'

describe('dev entrypoint', () => {
  it('uses a relative module path so path-prefixed dev proxies can load the app', () => {
    const html = readFileSync('index.html', 'utf8')

    expect(html).toContain('src="src/main.ts"')
    expect(html).not.toContain('src="/src/main.ts"')
  })

  it('formats the browser title from the student profile', () => {
    expect(siteTitle(loadSiteConfig())).toBe(
      'Bertram Gilfoyle | Systems Architect | Pied Piper Hacker Hostel',
    )
  })
})
