const {chromium}=require('playwright');
(async()=>{const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try{
const p=await browser.newPage({viewport:{width:375,height:812}})
p.setDefaultTimeout(4000)
const assert=require('node:assert/strict')
p.on('pageerror',e=>console.error(e))
await p.goto('http://localhost:3000')
await p.click('.sample');assert.equal(await p.locator('details').count(),15);await p.click('.outline');await p.click('.pill');for(let [i,v] of ['30','175','78','72'].entries())await p.locator('input').nth(i).fill(v)
for(let i=0;i<5;i++){assert(await p.evaluate(()=>document.body.scrollWidth<=375));await p.click('.primary')}
assert.equal(await p.locator('details').count(),15)
await p.reload();assert.equal(await p.locator('details').count(),15)
await p.click('.pill');assert.match(await p.innerText('main'),/साप्ताहिक/)
await p.click('nav button:last-child');await p.fill('input','77');await p.click('.primary');await p.reload();await p.click('nav button:last-child');assert.match(await p.innerText('main'),/77 kg/)
const tests=await p.evaluate(()=>{
hi=false
const base=JSON.parse(localStorage.plan),errors=[];let count=0
function check(test,msg){count++;if(!test)errors.push(msg)}
function run(o){plan={...base,...o};let el=document.createElement('div');el.innerHTML=result();return el}
for(let place of [0,1])for(let days=2;days<=6;days++)for(let goal=0;goal<4;goal++)for(let diet of [0,1]){
let x=run({place,days,goal,diet,target:goal===1?81:72})
check(x.querySelectorAll('details').length===15,'days')
check([...x.querySelectorAll('details')].slice(0,7).filter(e=>!e.textContent.includes('Recovery')).length===days,'schedule')
check(/eggs/.test(x.textContent)===!!diet,'diet')
check(/machine/.test(x.textContent)===!place,'gym')
}
for(let notes of ['no issues','कोई समस्या नहीं','none','knee pain','घुटने में दर्द','back pain','shoulder pain'])check(run({notes}).querySelector('li'),notes)
for(let notes of ['thyroid','chest pain','diabetes','pregnancy','knee and back pain','knee pain and high blood pressure'])check(!run({notes}).querySelector('li'),notes)
check(!run({target:45}).querySelector('li'),'unsafe')
check(!run({notes:'knee pain'}).textContent.includes('Leg press'),'knee')
check(run({budget:900}).textContent.includes('Over budget'),'low')
check(!run({budget:4200,diet:1}).textContent.includes('Over budget'),'4200')
check(!run({budget:6300,diet:1}).textContent.includes('Over budget'),'6300')
for (hi of [false,true]) {
 const fast = run({weight:85,target:70,months:3})
 check(fast.querySelectorAll('details').length===15 && fast.querySelector('[role=status]'),'interim schedule')
 check(plan.target===70 && fast.textContent.includes('79.5 kg'),'original goal preserved')
 check(run({notes:'belly fat'}).querySelector('li'),'goal in health notes')
 check(run({notes:'no medical conditions'}).querySelector('li'),'clear note')
 check(run({target:45}).querySelector('button[onclick="revise(0)"]'),'weight review')
 check(run({notes:'high BP'}).querySelector('button[onclick="revise(2)"]'),'health review')
}
return {count,errors}
});console.log(tests);assert.deepEqual(tests.errors,[])
}finally{await browser.close()}})()
