import type { Post } from './content'

export type AppRoute = { view: 'home'; post?: undefined } | { view: 'post'; post: Post }

export function routeForPath(pathname: string, posts: Post[]): AppRoute {
  const post = posts.find((entry) => entry.url === pathname)

  if (post) {
    return { view: 'post', post }
  }

  return { view: 'home' }
}
