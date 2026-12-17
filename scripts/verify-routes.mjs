import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'

const url=process.env.PREVIEW_URL||'http://127.0.0.1:4746'
if(!['localhost','127.0.0.1'].includes(new URL(url).hostname))throw Error('Local preview only')
const browser=await chromium.launch({executablePath:process.env.CHROME_BIN||'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'})
const issues=[]
try{
 const map=await (await fetch(url+'/sitemap.xml')).text()
 const paths=[...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]).pathname)
 assert(!paths.some(d=>/^\/(workspace|console|support|search)/.test(d)))
 paths.push('/workspace','/search','/support','/support/new','/support/tickets','/support/pricing')
 const targets=new Set()
 await Promise.all([390,1366].map(async width=>{
  const p=await browser.newPage({viewport:{width,height:880}})
  p.setDefaultTimeout(6500)
  p.on('pageerror',e=>issues.push([p.url(),e.message]))
  p.on('response',r=>{if(r.status()>=400)issues.push([r.url(),r.status()])})
  for(const path of paths){
   try{
    const response=await p.goto(url+path,{waitUntil:'load'})
    assert.equal(response.status(),200)
    await p.locator('h1').first().waitFor()
    await p.waitForFunction(()=>document.body.dataset.theme)
    assert.equal(new URL(p.url()).pathname,path)
    if(path!=='/')await p.locator('.v-crumb strong').waitFor()
    const audit=await p.evaluate(()=>{
     const links=[...document.links].filter(a=>a.origin===location.origin).map(a=>a.pathname+a.hash)
     const overflow=[...document.querySelectorAll('main h1,main h2,.v-bar,.fm-panel,main article,main section,.v-footer')].filter(el=>el.getBoundingClientRect().right>innerWidth+3).map(el=>el.className)
     return {links,overflow}
    })
    audit.links.forEach(link=>targets.add(link))
    if(audit.overflow.length)issues.push([width,path,audit.overflow.slice(0,2)])
    if(['/','/knowledge','/support','/posts/http-cache','/learning-guide/linux','/sitemap'].includes(path))
      await p.screenshot({path:'artifacts/v3-'+width+path.replaceAll('/','-')+'.png'})
    const again=await p.reload({waitUntil:'load'})
    assert.equal(again.status(),200)
    await p.locator('h1').first().waitFor()
    assert.equal(new URL(p.url()).pathname,path)
   }catch(e){issues.push([width,path,e.message.slice(0,135)])}
  }
  await p.goto(url+'/',{waitUntil:'networkidle'})
  if(width===390)await p.getByLabel('切换导航').click()
  await p.getByLabel('学习中心子菜单').click()
  await p.locator('#primary-navigation a[href="/articles"]').click()
  await p.waitForURL('**/articles')
  await p.getByRole('button',{name:'工程实践',exact:true}).click()
  await p.waitForURL('**/articles?category=*')
  await p.reload({waitUntil:'networkidle'})
  assert.equal(await p.getByRole('button',{name:'工程实践',exact:true}).getAttribute('aria-pressed'),'true')
  assert.equal(await p.locator('.v-item.active>a').innerText(),'学习中心')
  await p.keyboard.press('Control+k')
  await p.waitForURL('**/search')
  await p.getByRole('searchbox').fill('Nginx')
  await p.getByRole('button',{name:'搜索',exact:true}).click()
  await p.locator('a.fm-card[href="/tools/nginx"]').waitFor()
  await p.locator('.fm-row a').filter({hasText:'开发工具'}).first().click()
  await p.waitForURL('**/search?*group=*')
  await p.goBack()
  await p.locator('a.fm-card[href="/tools/nginx"]').waitFor()
  for(const [from,to] of Object.entries({'/projects':'/cases','/frontend-playbook':'/tools','/learning-guide/frontend':'/learning-guide/vue3','/development-process':'/knowledge/process','/#process-map':'/knowledge/process','/support?tab=lookup':'/support/tickets','/support?stage=deploy':'/support/new','/support?tool=nginx':'/support/new','/support?from=workspace':'/support/new'})){
   await p.goto(url+from,{waitUntil:'networkidle'})
   assert.equal(new URL(p.url()).pathname,to,from)
  }
  console.log(width,paths.length,'routes, reloads and legacy links checked')
 }))
 const tablet=await browser.newPage({viewport:{width:1031,height:800}})
 await tablet.goto(url+'/',{waitUntil:'networkidle'})
 for(const name of ['建站指南','学习中心','开发工具','技术支持']){
   await tablet.getByLabel(name+'子菜单').click()
   const box=await tablet.locator('.v-fly:visible').boundingBox()
   assert(box&&box.x>=0&&box.x+box.width<=1031,name)
 }
 const missing=paths.filter(p=>!targets.has(p))
 if(missing.length)issues.push(['unlinked',missing])
 console.log('links',targets.size,'issues',JSON.stringify(issues.slice(0,25)))
 assert.equal(issues.length,0)
}finally{await browser.close()}
