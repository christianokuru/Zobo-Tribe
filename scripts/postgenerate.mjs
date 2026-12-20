// Copy the prerendered catch-all page over Nuxt's empty SPA 404 shell.
import { copyFileSync, existsSync } from 'node:fs'
const src = '.output/public/__not-found/index.html'
if (!existsSync(src)) throw new Error(`${src} missing: is /__not-found in nitro.prerender.routes?`)
copyFileSync(src, '.output/public/404.html')
console.log('postgenerate: 404.html ← __not-found')
