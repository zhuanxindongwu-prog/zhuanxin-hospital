import { createServer } from 'vite'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory, createRouter } from 'vue-router'
import { doctors } from '../src/data/doctors.js'

// Use the same production SFC scope IDs as the client build so the initial
// HTML is fully styled before Vue mounts, without maintaining a second layout.
export async function renderPublicPages(root) {
  const previousNodeEnv = process.env.NODE_ENV
  process.env.NODE_ENV = 'production'
  let server
  try {
    server = await createServer({
      root,
      mode: 'production',
      server: { middlewareMode: true, hmr: false, watch: null },
      appType: 'custom',
      cacheDir: 'node_modules/.vite-static-pages',
      optimizeDeps: { noDiscovery: true, include: [] }
    })
    const { default: Homepage } = await server.ssrLoadModule('/src/components/homepage/Homepage.vue')
    const { default: DoctorDetail } = await server.ssrLoadModule('/src/components/DoctorDetil.vue')
    const { default: OHTrust } = await server.ssrLoadModule('/src/components/OHTrust.vue')
    const { default: MobileContactBar } = await server.ssrLoadModule('/src/components/MobileContactBar.vue')
    const productApp = createSSRApp({
      render: () => [h(OHTrust), h(MobileContactBar)]
    })
    const router = createRouter({
      history: createMemoryHistory(),
      routes: [
        { path: '/', component: Homepage },
        { path: '/doctor/:id', component: DoctorDetail },
        { path: '/ohtrust', component: OHTrust },
        { path: '/products', component: { render: () => null } }
      ]
    })
    productApp.use(router)
    await router.push('/ohtrust')
    await router.isReady()

    const homepageHtml = await renderToString(createSSRApp(Homepage))
    const ohtrustHtml = await renderToString(productApp)
    const doctorPages = new Map()
    for (const doctor of doctors) {
      const path = `/doctor/${doctor.id}`
      await router.push(path)
      doctorPages.set(path, await renderToString(createSSRApp(DoctorDetail).use(router)))
    }
    return { homepageHtml, ohtrustHtml, doctorPages }
  } finally {
    await server?.close()
    if (previousNodeEnv === undefined) delete process.env.NODE_ENV
    else process.env.NODE_ENV = previousNodeEnv
  }
}

export function pageStyles(manifest, entryPoint) {
  const styles = new Set()
  const visited = new Set()
  const visit = (key) => {
    if (visited.has(key)) return
    visited.add(key)
    const entry = manifest[key]
    if (!entry) throw new Error(`Missing page manifest entry: ${key}`)
    for (const css of entry.css || []) styles.add(`/${css}`)
    for (const dependency of entry.imports || []) visit(dependency)
  }
  visit(entryPoint)
  return [...styles]
}
