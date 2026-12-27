const {chromium}=require('playwright'),assert=require('node:assert/strict'),fs=require('fs')
;(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox']})
try{
const p=await b.newPage({viewport:{width:360,height:820}})
const errors=[]
p.on('pageerror',e=>errors.push(e.message));p.setDefaultTimeout(5000)
await p.goto('http://localhost:3000')
const summary=await p.evaluate(()=>{
let runs=0
const cases=[[0],...Array.from({length:7},(_,j)=>[j+1])]
for(let j=1;j<=7;j++)for(let k=j+1;k<=7;k++)cases.push([j,k])
const need=(x,p)=>{if(!x)throw Error(JSON.stringify(p))}
for(const place of [0,1])for(let days=2;days<=6;days++)for(let goal=0;goal<4;goal++)
for(let level=0;level<3;level++)for(let length=0;length<3;length++)
for(const zones of (goal?cases.slice(0,6):cases))for(const issue of [-1,0,1,2])for(const w of [1,2,4,13,52]){
 const p={age:32,days,place,level,goal,length,months:12,zones,area:zones[0]}
 const q=prescription(p,new Set(issue<0?[]:[issue]),w),s=q.schedule.filter(Boolean)
 need(s.length===days&&q.sets>=1&&q.sets<=4,p)
 let prev=false
 for(let day of q.schedule){
 const lift=!!day?.lifts.length
 need(!prev||!lift,p);prev=lift
 if(!day)continue
 need(day.time>=5&&day.duration<=q.cap&&drills[day.cardio],p)
 const ids=day.lifts.map(x=>x.id)
 need(ids.every(id=>drills[id]&&venue[place].includes(id))&&new Set(ids).size===ids.length,p)
 if(issue===0)need(!ids.some(x=>['press','squat','bend','bridge','side'].includes(x)),p)
 if(issue===2)need(!ids.some(x=>['chest','wall','row','pull','w','incline'].includes(x)),p)
 }
 const lifts=s.flatMap(x=>x.lifts)
 need(!zones[0]||q.skipped.length===zones.length||lifts.some(x=>x.focus),p)
 if(issue===-1)need(venue[place].slice(0,3).every(id=>lifts.some(x=>x.id===id)),{p,w,lifts})
 runs++
}
return runs
})
console.log('schedule cases',summary)
const names=await p.evaluate(()=>{document.head.insertAdjacentHTML('beforeend','<style>.motion{width:80px;display:inline-block}</style>');document.body.innerHTML=Object.keys(drills).map(diagram).join('');return Object.keys(drills)})
const frames=()=>p.evaluate(()=>Array.from(document.querySelectorAll('svg'),s=>Array.from(s.querySelectorAll('path'),p=>getComputedStyle(p).d).join(':')))
const seek=ts=>p.evaluate(ts=>document.querySelectorAll('.motion').forEach(s=>{s.pauseAnimations();s.setCurrentTime(ts)}),ts)
await seek(0);const first=await frames();await seek(1.42);const after=await frames()
assert.equal(names.length,19);for(let i=0;i<19;i++)assert.notEqual(first[i],after[i],names[i])
console.log('animations',names.length)
await p.reload()
await p.click('.primary');assert.equal(await p.locator('input:invalid').count(),4)
for(let [i,v] of ['17','170','78','72'].entries())await p.locator('input').nth(i).fill(v)
await p.click('.primary');assert.equal(await p.locator('input:invalid').count(),1)
await p.locator('input').first().fill('35');await p.click('.primary')
const button=name=>p.getByRole('button',{name,exact:true}).click()
await button('पेट');await button('बाँहें');await button('English')
await button('Stay fit');assert.equal(await p.getByText('Belly').count(),0);await button('Lose fat')
await button('Continue');await button('Continue');await button('Home');await button('30 min')
await p.fill('input','7');await button('Continue');assert.equal(await p.locator('input:invalid').count(),1)
await p.fill('input','2');await button('Continue');await button('Create my plan')
assert.match(await p.innerText('main'),/Belly \+ Upper arms/)
await p.selectOption('.week select','2')
assert(await p.locator('.priority[data-id=bottle]').count())
await p.click('#playback');assert(await p.evaluate(()=>document.querySelector('.motion').animationsPaused()))
for(const width of [320,375,768,1280]){
 await p.setViewportSize({width,height:900});assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth),String(width))
}
await p.route('http://localhost:3000/offline',r=>r.fulfill({path:'FitForge.html',contentType:'text/html'}))
await p.goto('http://localhost:3000/offline');assert(await p.locator('.motion').count()>0)
await p.emulateMedia({reducedMotion:'reduce'})
await p.goto('http://localhost:3000/#sample')
assert(await p.locator('.motion').first().evaluate(s=>s.animationsPaused()))
await p.click('#playback')
await p.waitForFunction(()=>document.querySelector('.motion').getCurrentTime()>.3)
await p.click('.outline')
assert.equal(p.url(),'http://localhost:3000/')
assert.deepEqual(errors,[]);console.log('UI and bundle OK')
}finally{await b.close()}
})()
