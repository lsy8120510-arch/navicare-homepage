// dist/index.html 의 <!--app-html--> 자리에 서버 렌더링 결과를 채워 넣습니다.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const htmlPath = path.join(root, 'dist/index.html')
const { render } = await import(pathToFileURL(path.join(root, 'dist-ssr/entry-server.js')).href)

const html = fs.readFileSync(htmlPath, 'utf8')
if (!html.includes('<!--app-html-->')) throw new Error('index.html 에 <!--app-html--> 자리가 없습니다')
fs.writeFileSync(htmlPath, html.replace('<!--app-html-->', render()))
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log('prerendered dist/index.html')
