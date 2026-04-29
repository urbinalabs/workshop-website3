import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import App from '../src/App.vue'
import type { Post, SiteConfig } from '../src/content'

const site: SiteConfig = {
  name: 'Bertram Gilfoyle',
  role: 'Systems Architect',
  location: 'Pied Piper Hacker Hostel',
  bio: 'I am learning to summon pipelines, tame containers, and keep cron jobs from developing opinions in production.',
  avatar: '/assets/martin-starr-2016.jpg',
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
    html: '<h1>Goals</h1><p>Build a personal website.</p>',
  },
]

describe('App', () => {
  it('renders the home page with header, avatar, links, posts, and footer', () => {
    const wrapper = mount(App, {
      props: { view: 'home', site, posts },
      global: { stubs: ['font-awesome-icon'] },
    })

    expect(wrapper.text()).toContain('Bertram Gilfoyle')
    expect(wrapper.text()).toContain('Systems Architect')
    expect(wrapper.text()).toContain('Pied Piper Hacker Hostel')
    expect(wrapper.find('header[aria-labelledby="profile-title"]').exists()).toBe(true)
    expect(wrapper.find('.profile-meta').text()).toBe(
      'Systems Architect · Pied Piper Hacker Hostel',
    )
    expect(wrapper.text()).toContain('Biography')
    expect(wrapper.text()).toContain('Posts')
    expect(wrapper.text()).toContain('cron jobs')
    expect(wrapper.find('img[alt="Bertram Gilfoyle avatar"]').attributes('src')).toBe(site.avatar)
    const homeLink = wrapper.find('a[aria-label="Home"]')
    expect(homeLink.attributes('href')).toBe('/')
    expect(homeLink.attributes('title')).toBe('cd ~')
    expect(wrapper.find('a[href="https://github.com/bertram-gilfoyle"]').exists()).toBe(true)
    expect(wrapper.find('a[href="https://www.linkedin.com/in/bertram-gilfoyle"]').exists()).toBe(
      true,
    )
    expect(wrapper.find('a[href="/posts/week-0-personal-website.html"]').exists()).toBe(true)
    expect(wrapper.text()).not.toContain('path:')
    expect(wrapper.text()).toContain('Made with Codex in 🇧🇴')
  })

  it('renders initials when avatar is empty', () => {
    const wrapper = mount(App, {
      props: { view: 'home', site: { ...site, avatar: '' }, posts },
      global: { stubs: ['font-awesome-icon'] },
    })

    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.text()).toContain('BG')
  })

  it('renders a post page', () => {
    const wrapper = mount(App, {
      props: { view: 'post', site, posts, post: posts[0] },
      global: { stubs: ['font-awesome-icon'] },
    })

    expect(wrapper.text()).toContain('Week 0: Personal Website')
    expect(wrapper.text()).toContain('Completed')
    expect(wrapper.html()).toContain('<h1>Goals</h1>')
    expect(wrapper.find('.post-page a[href="/"]').exists()).toBe(false)
    expect(wrapper.text()).toContain('Made with Codex in 🇧🇴')
  })
})
