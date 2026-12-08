import { readFile, rename, writeFile } from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import { headerFields } from '../src/content/headerFields.js'

const contentFile = fileURLToPath(new URL('../src/content/header.json', import.meta.url))

function reply(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(data))
}

function headerApi(req, res, next) {
  const path = req.url?.split('?')[0]
  if (path !== '/api/header' && path !== '/api/header/login') return next()

  async function handle() {
    if (req.method === 'GET' && path === '/api/header') {
      return reply(res, 200, JSON.parse(await readFile(contentFile, 'utf8')))
    }
    const expectedMethod = path === '/api/header/login' ? 'POST' : 'PUT'
    if (req.method !== expectedMethod) return reply(res, 405, { error: 'Unsupported method.' })
    if (!req.headers.origin || new URL(req.headers.origin).host !== req.headers.host) {
      return reply(res, 403, { error: 'Open the editor from the site to continue.' })
    }

    // The starter password is available only to a browser on this machine.
    const localHosts = ['localhost', '127.0.0.1', '[::1]']
    const localEdit = localHosts.includes(new URL(req.headers.origin).hostname)
      && ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(req.socket.remoteAddress)
    const password = process.env.HEADER_ADMIN_PASSWORD || (localEdit ? '12345' : '')
    if (!password) return reply(res, 403, { error: 'Set HEADER_ADMIN_PASSWORD on the server to enable remote editing.' })
    const expected = 'Basic ' + Buffer.from('admin:' + password).toString('base64')
    if (req.headers.authorization !== expected) return reply(res, 401, { error: 'Incorrect username or password.' })
    if (path === '/api/header/login') return reply(res, 200, { ok: true })

    let body = ''
    req.setEncoding('utf8')
    for await (const chunk of req) {
      body += chunk
      if (Buffer.byteLength(body) > 4096) return reply(res, 413, { error: 'Header content is too long.' })
    }
    let values
    try {
      values = JSON.parse(body)
    } catch {
      return reply(res, 400, { error: 'Invalid header content.' })
    }
    const header = {}
    for (const field of headerFields) {
      const value = values?.[field.name]
      if (typeof value !== 'string' || !value.trim() || value.length > field.maxLength
        || (field.pattern && !new RegExp('^(?:' + field.pattern + ')$').test(value.trim()))) {
        return reply(res, 400, { error: 'Check the ' + field.label.toLowerCase() + ' field.' })
      }
      header[field.name] = value.trim()
    }
    const temporary = contentFile + '.' + randomUUID() + '.tmp'
    await writeFile(temporary, JSON.stringify(header, null, 2) + '\n', 'utf8')
    await rename(temporary, contentFile)
    return reply(res, 200, header)
  }
  handle().catch(() => reply(res, 500, { error: 'Could not access the header content file.' }))
}

export default function headerAdmin() {
  return {
    name: 'header-admin',
    configureServer(server) { server.middlewares.use(headerApi) },
    configurePreviewServer(server) { server.middlewares.use(headerApi) },
  }
}
