import { createServer } from 'node:http'
import { readFile, realpath } from 'node:fs/promises'
import { extname, join, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('./', import.meta.url))
const dir = resolve(root, 'site')
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json' }
const host = '127.0.0.1'
const port = Number(process.argv[2] ?? 4173)
if (!Number.isInteger(port) || port < 1024 || port > 65535)
  throw Error('1024〜65535 のポート番号を指定してください。')
const address = host + ':' + port
const files = /^\/(index\.html|index\.json|style\.css|search\.js|texts\/[a-z][a-z0-9-]*\.html)$/
const server = createServer(async (req, res) => {
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Content-Security-Policy', "default-src 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'")
  if (req.headers.host !== address) return res.writeHead(403).end()
  if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405, { Allow: 'GET, HEAD' }).end()
  const path = req.url.split('?')[0]
  const name = path === '/' ? '/index.html' : path
  if (!files.test(name)) return res.writeHead(404).end()
  try {
    const file = join(dir, name)
    if (await realpath(file) !== file || !file.startsWith(dir + sep)) return res.writeHead(404).end()
    const bytes = await readFile(file)
    res.writeHead(200, { 'Content-Type': types[extname(file)] + '; charset=utf-8' })
    res.end(req.method === 'HEAD' ? undefined : bytes)
  } catch {
    res.writeHead(404).end()
  }
})
server.on('error', error => {
  if (error.code !== 'EADDRINUSE') throw error
  console.error(`ポート ${port} は使用中です。node serve.mjs ${port === 54981 ? 54982 : 54981} などを試してください。`)
  process.exitCode = 1
})
server.listen(port, host, () => console.log('http://' + address + '/  終了は Ctrl+C'))
