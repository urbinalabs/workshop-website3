import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import matter from 'gray-matter'
import MarkdownIt from 'markdown-it'

export type SiteConfig = {
  name: string
  role: string
  location: string
  bio: string
  avatar: string
  github: string
  linkedin: string
}

export type Post = {
  title: string
  slug: string
  date: string
  status: string
  summary: string
  url: string
  html: string
}

const rootDir = process.cwd()
const markdown = new MarkdownIt({ html: false })

export function renderMarkdown(content: string): string {
  return markdown.render(content)
}

function normalizeDate(value: unknown): string {
  if (value instanceof Date) {
    return value.toISOString().slice(0, 10)
  }

  return String(value)
}

export function loadSiteConfig(): SiteConfig {
  const configPath = join(rootDir, 'site.config.json')
  const config = JSON.parse(readFileSync(configPath, 'utf8')) as SiteConfig

  return config
}

export function loadPosts(): Post[] {
  const postsDir = join(rootDir, 'src', 'posts')

  if (!existsSync(postsDir)) {
    return []
  }

  return readdirSync(postsDir)
    .filter((fileName) => fileName.endsWith('.md'))
    .map((fileName) => {
      const raw = readFileSync(join(postsDir, fileName), 'utf8')
      const parsed = matter(raw)
      const data = parsed.data as Omit<Post, 'url' | 'html'>

      const date = normalizeDate(data.date)

      return {
        title: data.title,
        slug: data.slug,
        date,
        status: data.status,
        summary: data.summary,
        url: `/posts/${data.slug}.html`,
        html: renderMarkdown(parsed.content),
      }
    })
    .sort((left, right) => right.date.localeCompare(left.date))
}

export function loadPost(slug: string): Post | undefined {
  return loadPosts().find((post) => post.slug === slug)
}
