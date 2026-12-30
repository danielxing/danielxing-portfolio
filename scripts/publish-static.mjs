// The reviewed bilingual production build lives in public/. Keep legacy PDF links.
import {cpSync, rmSync, readFileSync} from 'node:fs'
for (const path of ['', '/zh', '/case-study/china-market-entry', '/zh/case-study/china-market-entry']) {
  const html = readFileSync('public' + path + '/index.html', 'utf8')
  if (html.includes('noindex') || html.includes('/v2/')) throw Error('Preview metadata on ' + path)
}
rmSync('dist', {recursive: true, force: true})
cpSync('public','dist',{recursive:true})
