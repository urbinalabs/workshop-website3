import { describe, expect, it } from 'vitest'
import { routeForPath } from '../src/dev-routing'
import type { Post } from '../src/content'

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

describe('dev routing', () => {
  it('routes friendly post URLs to the matching post view', () => {
    expect(routeForPath('/posts/week-0-personal-website.html', posts)).toEqual({
      view: 'post',
      post: posts[0],
    })
  })

  it('routes unknown paths to the home view', () => {
    expect(routeForPath('/posts/missing.html', posts)).toEqual({ view: 'home' })
  })
})
