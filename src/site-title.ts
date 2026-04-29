import type { SiteConfig } from './content'

export function siteTitle(site: SiteConfig): string {
  return `${site.name} | ${site.role} | ${site.location}`
}
