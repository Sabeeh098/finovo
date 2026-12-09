// Bakes each page's rendered HTML into its built file, so search engines and
// visitors without JavaScript get the full content before the app loads.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const pages = [
  { path: '/', file: 'dist/index.html' },
  { path: '/pos-software-uae/', file: 'dist/pos-software-uae/index.html' },
  { path: '/mobile-app-development-uae/', file: 'dist/mobile-app-development-uae/index.html' },
]

const { render } = await import(pathToFileURL(resolve('dist-server/entry-server.js')).href)

for (const page of pages) {
  const html = await readFile(page.file, 'utf8')
  const slot = '<div id="root"></div>'
  if (!html.includes(slot)) throw new Error(`No empty root in ${page.file}`)
  await writeFile(page.file, html.replace(slot, `<div id="root">${render(page.path)}</div>`))
  console.log(`prerendered ${page.path} -> ${page.file}`)
}

await rm('dist-server', { recursive: true, force: true })
