// Run after npm run build from the project root.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'

const read = path => readFileSync(path,'utf8')
const pageFiles = readdirSync('out',{recursive:true}).map(f=>f.replaceAll('\\','/'))
  .filter(f=>f.endsWith('index.html') && !/^(hi|404|_not-found)\//.test(f))
assert.ok(pageFiles.length)
for (const file of pageFiles) {
  const path = '/' + file.slice(0,-10)
  const routes = { en:path, hi:'/hi'+path }
  for(const [lang,route] of Object.entries(routes)){
    const html = read('out'+route+'index.html').replace(/<script[\s\S]*?<\/script>/g,'')
    assert.ok(html.includes('<html lang="'+lang+'"'),route)
    const title = html.match(/<title>([^<]+)</)?.[1]
    const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1]
    const expected = lang==='hi'? /[\u0900-\u097f]/ : /[a-z]/i
    assert.ok(title && description && expected.test(title) && expected.test(description),route)
    for(const [rel,target] of Object.entries({...routes,'x-default':path})){
      const href = html.match(new RegExp('<link rel="alternate" hreflang="'+rel+'" href="([^"]+)"','i'))?.[1]
      assert.ok(href && new URL(href).pathname===target,route+' alternate '+rel)
    }
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
    assert.ok(canonical && new URL(canonical).pathname===route,route+' canonical')
    for(const [tag,href] of html.matchAll(/<a [^>]*?href="(\/[^"]*)"/g)){
      const destination = href.split(/[?#]/)[0]
      assert.ok(existsSync('out'+destination+'index.html'),route+' broken link '+href)
      if(!/hrefLang=/i.test(tag)) assert.equal(destination.startsWith('/hi/'),lang==='hi',route+' '+href)
    }
    for(const [,src] of html.matchAll(/<img [^>]*?src="(\/[^"]*)"/g)) assert.ok(existsSync('out'+src),src)
    if(lang==='hi'){
      const copy = [...html.replace(/<[^>]*>/g,'|').split('|'),
        ...Array.from(html.matchAll(/(?:alt|placeholder|aria-label)="([^"]+)"/g),x=>x[1])]
      for(const text of copy) assert.ok(text.trim()==='EN' || /^[^ @]+@[^ @]+$/.test(text.trim()) || !/[a-z]{2}/i.test(text.replaceAll(/&\w+;/g,'')),route+' '+text)
    }
  }
}
console.log('Verified '+pageFiles.length+' English/Hindi page pairs.')
