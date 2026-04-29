import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { renderMarkdown, loadPost, loadPosts, loadSiteConfig } from '../src/content'

describe('content loading', () => {
  it('loads the student profile from site.config.json', () => {
    const configPath = join(process.cwd(), 'site.config.json')
    const config = JSON.parse(readFileSync(configPath, 'utf-8'))
    const site = loadSiteConfig()

    expect(site).toEqual(config)
    expect(site.name).toEqual(expect.any(String))
    expect(site.role).toEqual(expect.any(String))
    expect(site.location).toEqual(expect.any(String))
    expect(site.bio).toEqual(expect.any(String))
    expect(site.github).toEqual(expect.stringMatching(/^https:\/\/github\.com\/.+/))
    expect(site.linkedin).toEqual(expect.stringMatching(/^https:\/\/www\.linkedin\.com\/in\/.+/))
    expect(existsSync(join(process.cwd(), 'public', site.avatar))).toBe(true)
  })

  it('loads markdown posts sorted newest first with static html urls', () => {
    const posts = loadPosts()

    expect(posts).toHaveLength(1)
    expect(posts.map((post) => post.slug)).toEqual(['week-0-personal-website'])
    expect(posts[0]).toMatchObject({
      title: 'Week 0: Personal Website',
      status: 'Completed',
      url: '/posts/week-0-personal-website.html',
    })
    expect(posts[0].html).toContain('<h1>Goals</h1>')
  })

  it('finds a post by slug', () => {
    expect(loadPost('week-0-personal-website')?.title).toBe('Week 0: Personal Website')
    expect(loadPost('cloud-resume')).toBeUndefined()
    expect(loadPost('missing-post')).toBeUndefined()
  })

  it('renders markdown with raw html disabled', () => {
    const html = renderMarkdown(
      '# Safe title\n\n<script>alert("x")</script>\n\n<section>raw</section>',
    )

    expect(html).toContain('<h1>Safe title</h1>')
    expect(html).not.toContain('<script>')
    expect(html).not.toContain('<section')
    expect(html).toContain('&lt;script&gt;')
    expect(html).toContain('&lt;section&gt;')
  })
})
