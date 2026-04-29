declare module 'virtual:site-content' {
  import type { Post, SiteConfig } from './content'

  export const site: SiteConfig
  export const posts: Post[]
}
