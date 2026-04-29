import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import { loadPosts, loadSiteConfig } from './src/content'

type ReloadContext = {
  file: string
  server: {
    ws: {
      send: (message: { type: 'full-reload' }) => void
    }
  }
}

export function normalizeBase(base: string): string {
  if (base === './' || base === '') {
    return base
  }

  return base.replace(/\/{2,}/g, '/')
}

export function createSiteContentPlugin(): Plugin {
  const virtualModuleId = 'virtual:site-content'
  const resolvedVirtualModuleId = `\0${virtualModuleId}`

  return {
    name: 'site-content',
    resolveId(id) {
      if (id === virtualModuleId) {
        return resolvedVirtualModuleId
      }
    },
    load(id) {
      if (id !== resolvedVirtualModuleId && id !== virtualModuleId) {
        return
      }

      return loadSiteContentModule()
    },
    handleHotUpdate(context) {
      if (reloadSiteContent(context)) {
        return []
      }
    },
  }
}

export function isSiteContentFile(file: string): boolean {
  return file.endsWith('/site.config.json') || /\/src\/posts\/.+\.md$/.test(file)
}

export function reloadSiteContent(context: ReloadContext): boolean {
  if (!isSiteContentFile(context.file)) {
    return false
  }

  context.server.ws.send({ type: 'full-reload' })
  return true
}

export function loadSiteContentModule(): string {
  return [
    `export const site = ${JSON.stringify(loadSiteConfig())}`,
    `export const posts = ${JSON.stringify(loadPosts())}`,
  ].join('\n')
}

export default defineConfig({
  base: normalizeBase(process.env.VITE_BASE ?? './'),
  plugins: [createSiteContentPlugin(), vue()],
})
