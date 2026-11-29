const assert=require('node:assert/strict'),h=require('./browser-utils.cjs');
(async()=>{const b=await h.launch(),c=await b.newContext({serviceWorkers:'block',viewport:{width:390,height:844},reducedMotion:'reduce',timezoneId:'Asia/Kuala_Lumpur'});
 const at=(d,hm)=>Date.parse(d+'T'+hm+':00+08:00');
 const p=await h.page(c,{penang_timeline_authors:{defaultName:'五月',names:['五月']},penang_timeline_diary:[
  {id:'same',date:'2026-11-28',text:'寻牙医的一天。\n这次确实比上回清洁得更深入、更彻底了些，至于效果如何，就交给时间慢慢验证吧。',source:'五月',tags:['日常'],createdAt:at('2026-11-28','21:36')},
  {id:'place',date:'2026-11-28',text:'午后落了一场小雨。',source:'五月',tags:['日常'],location:{name:'西湖 · 断桥'.repeat(6),url:''},createdAt:at('2026-11-28','09:05')},
  {id:'later',date:'2026-11-26',text:'补记：那天去看了海。',source:'五月',tags:[],createdAt:at('2026-11-28','09:00')},
  {id:'old',date:'2026-07-01',text:'很早的日记',source:'五月',tags:[],createdAt:1}]});
 const time=id=>p.locator(`[data-entry-id="${id}"] .entry-time`);
 assert.equal(await time('same').textContent(),'21:36');assert.equal(await time('place').textContent(),'09:05');
 assert.equal(await time('later').count(),0,'a diary written later for an earlier day shows no time');assert.equal(await time('old').count(),0,'no time without a real creation time');
 for(const id of ['same','place']){const card=await p.locator(`[data-entry-id="${id}"] .entry-card`).boundingBox(),t=await time(id).boundingBox(),text=await p.locator(`[data-entry-id="${id}"] .entry-content`).boundingBox();
  assert.ok(t.x+t.width<=card.x+card.width&&t.y+t.height<=card.y+card.height,id+': time stays inside the card');assert.ok(t.y>=text.y+text.height-1,id+': time sits below the text');}
 const place=await p.locator('[data-entry-id="place"] .entry-location').boundingBox(),pt=await time('place').boundingBox();
 assert.ok(Math.abs((pt.y+pt.height/2)-(place.y+place.height-10))<12,'time shares the place line');const textRight=await p.evaluate(()=>{const r=document.createRange(),el=document.querySelector('[data-entry-id="place"] .entry-location');r.selectNodeContents(el);return Math.max(...[...r.getClientRects()].map(x=>x.right));});assert.ok(textRight<=pt.x+1,'a long place name does not run under the time');
 console.log('PASS: written time shows as a small postmark (same line as the place), hidden for diaries added later or without a creation time.');await b.close();
})().catch(e=>{console.error(e);process.exit(1)});
