// Prints question counts, card overflow at three sizes, and shuffle/undo/saved-deck behaviour. Needs Playwright.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const PAGE=path.join(__dirname,'..','index.html');
(async()=>{const src=fs.readFileSync(PAGE,'utf8');
const blocks=[...src.matchAll(/`\n([\s\S]*?)`\]/g)].map(m=>m[1].split('\n'));
console.log(blocks.map(b=>b.length),'bad',blocks.flat().filter(l=>l.split('|').length!==2),'uniqQ',new Set(blocks.flat().map(l=>l.split('|')[0])).size);
const b=await chromium.launch();
for(const [w,h] of [[390,700],[360,600],[720,850]]){const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+PAGE);await p.waitForTimeout(500);
const over=await p.evaluate(()=>[document.documentElement.scrollWidth,[...document.querySelectorAll('.card')].filter(c=>c.scrollHeight>c.clientHeight+1).length,Math.max(...[...document.querySelectorAll('.card')].map(c=>c.scrollHeight-c.clientHeight))]);
await p.click('#next');await p.waitForTimeout(900);await p.keyboard.press('2');await p.keyboard.press('5');
console.log(w,h,over,await p.textContent('#count'),await p.locator('.on').count());
if(w==390){await p.reload();await p.waitForTimeout(300);console.log('resume',await p.textContent('#count'));await p.click('#shuffle');console.log(await p.textContent('#count'));await p.click('#shuffle');console.log('undo',await p.textContent('#count'))}}
const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file://'+PAGE);const o=[...Array(50).keys()].reverse();const saved=await p.evaluate(o=>{localStorage.setItem('sixes-v1',JSON.stringify({order:o,at:12}))},o);await p.reload();await p.waitForTimeout(400);console.log('old save',await p.textContent('#count'),await p.evaluate(()=>{const s=JSON.parse(localStorage.getItem('sixes-v1'));return [s.order.slice(0,3),s.order.length,Math.min(...s.order.slice(50)),new Set(s.order).size,s.at]}));await b.close()})()
