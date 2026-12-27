const zones=['Overall|पूरा शरीर','Belly|पेट','Upper arms|बाँहें','Thighs|जाँघें','Chest|छाती','Back|पीठ','Waist & sides|कमर और साइड','Hips|कूल्हे']
let week=1,paused=matchMedia('(prefers-reduced-motion: reduce)').matches
function preferences(p){return p.goal===0?(p.zones||[p.area]):[p.area]}
function prescription(p,limits,wk){
 const knee=limits.has(0),back=limits.has(1),shoulder=limits.has(2),easy=limits.size>0||p.age>=65
 const short=p.length===0,cap=[30,45,60][p.length??1],total=Math.round(4.35*p.months)
 const light=wk===total||wk%4===0,initial=wk===1
 const sets=easy||initial?1:Math.min(short?2:4,2+p.level,1+Math.floor((wk+2)/4))-(light?1:0)
 const reps=easy?'6–8':initial||light?'8':p.goal===1?'8–10':p.goal===3?'12–15':'10–12'
 const rest=easy||p.goal===1?90:60
 const all=venue[p.place],allowed=all.filter(x=>!knee&&!back&&!shoulder||
 knee&&['chest','row','curl','pull','w','bottle','wall'].includes(x)||
 back&&['chest','row','curl','bend','wall','bottle','w'].includes(x)||
 shoulder&&['press','squat','bend','bridge','heel'].includes(x))
 const priorities=p.place?[[],['heel','bird'],['bottle'],['squat','bridge'],['incline','wall'],['bird','w'],['bird','heel'],['side','bridge']]:[[],['heel'],['curl'],['bend','press'],['chest','wall'],['pull','row'],['side','heel'],['bridge','side']]
 const targets=preferences(p).filter(Boolean)
 const picks=targets.map(z=>priorities[z].filter(x=>allowed.includes(x)))
 const skipped=targets.filter((z,i)=>!picks[i].length)
 const cardio=knee?(p.place?'swing':'crank'):(p.place?'walk':'belt')
 const strengthDays=p.days===2?[0,3]:p.days===3||p.days>=5?[0,2,4]:[0,3]
 const active=[[],[],[0,3],[0,2,4],[0,1,3,5],[0,1,2,4,5],[0,1,2,3,4,5]][p.days]
 const schedule=days.map((day,i)=>{
 if(!active.includes(i))return null
 const index=strengthDays.indexOf(i),lift=index>=0
 const bases=p.place?[['squat','wall','w','bridge','heel'],['bridge','w','incline','squat','bird'],['squat','wall','bird','w','heel']]:[['press','chest','row','heel','bend'],['bend','pull','chest','bridge','press'],['press','row','wall','bend','heel']]
 const base=bases[(Math.max(index,0)+Math.floor((wk-1)/4))%3].filter(x=>allowed.includes(x))
 // Alternate priorities when time is short so push, pull and legs still fit.
 const available=picks.filter(a=>a.length)
 const focused=(short||easy||cap===45&&sets*2.5>7.5)&&available.length>1?[available[index%available.length]]:available
 const focus=!lift?[]:focused.map((a,j)=>a[(index+wk+j-1)%a.length])
 const per=sets*(rest===90?2.5:2),max=Math.min(easy?3:short?3:cap===45?4:5,Math.floor((cap-15)/per))
 const primary=p.place?['squat','wall','w']:['press','chest','row']
 const pair=(lift?[primary[index%3],primary[(index+1)%3]]:[]).filter(x=>allowed.includes(x))
 const order=[...new Set([...pair.slice(0,max-focus.length),...focus,...base,...allowed])].slice(0,max)
 const lifts=lift?order.map(id=>({id,focus:focus.includes(id)})):[]
 const minutes=Math.ceil(lifts.length*per)
 const aerobic=easy?8:Math.max(5,(lift?[15,6,10,18]:[25,16,20,30])[p.goal]+p.level*3+Math.min(8,Math.floor((wk-1)/2)*2)-(light?5:initial?3:0))
 const time=Math.min(cap-10-minutes,aerobic)
 return {lifts,time,duration:10+minutes+time,cardio}
 })
 return {schedule,sets,reps,rest,cap,total,initial,light,skipped,allowed}
}
function playback(){
 document.querySelectorAll('.motion').forEach(svg=>paused?svg.pauseAnimations():svg.unpauseAnimations())
 const b=$('#playback')
 if(b)b.textContent=paused?t('▶ Play demos|▶ चलाएँ'):t('Ⅱ Pause demos|Ⅱ रोकें')
}
function movement(id,dose,label,highlight=false){
 const [name,guide]=drills[id]
 const muscle=Object.entries({
 'Legs|पैर':['squat','press','bend'],'Chest|छाती':['wall','chest','incline'],'Back|पीठ':['w','row','pull'],'Core|कोर':['heel','bird'],'Arms|बाँहें':['bottle','curl'],'Hips|कूल्हे':['bridge','side']
 }).find(([,list])=>list.includes(id))
 if(muscle)label+=' · '+t(muscle[0])
 return `<li class="move ${highlight?'priority':''}" data-id="${id}"><div class=figure>${diagram(id)}</div><div><div class=kicker>${label}${highlight?t(' · Focus| · फ़ोकस'):''}</div><strong>${t(name)}</strong><div class=dose>${dose}</div><p>${t(guide)}</p></div></li>`
}
function training(p,limits){
 week=Math.max(1,Math.min(week,Math.round(p.months*4.35)))
 const q=prescription(p,limits,week),min=t(' min| मिनट'),sec=t(' sec| सेकंड')
 const phase=q.initial?'Learn the movements|तकनीक सीखें':q.light?'Lighter week|हल्का हफ्ता':'Build consistency|नियमित अभ्यास'
 let html=`<div class="row training">${heading('dumbbell','Weekly training|साप्ताहिक वर्कआउट')}<button type=button id=playback class=outline onclick="paused=!paused;playback()"></button></div>
 <div class="week row"><label>${t('Week|हफ़्ता')} <select onchange="week=+this.value;render();$('.training').scrollIntoView()">${Array.from({length:q.total},(_,i)=>`<option value="${i+1}" ${week===i+1?'selected':''}>${i+1} / ${q.total}</option>`).join('')}</select></label><b>${t(phase)}</b><span>${t('Up to |अधिकतम ')}${q.cap}${min} · ${p.days} ${t('days|दिन')}</span></div>
 <p>${t('Use a light load and leave two comfortable reps in reserve. Stop if you feel pain. Times are estimates. Finish early if you need extra rest.|हल्का वज़न चुनें। दो रेप और कर सकने की क्षमता रहते सेट रोकें। दर्द होने पर रुकें। समय अनुमानित है। आराम की ज़रूरत हो तो सेशन जल्दी खत्म करें।')}</p>`
 if(!p.goal)html+='<p>'+t('Cardio supports overall fat loss. Focus movements train nearby muscles. You cannot choose where fat comes off first.|कार्डियो पूरे शरीर का फैट घटाने में मदद करता है। फ़ोकस अभ्यास चुनी मांसपेशियाँ मज़बूत करते हैं। फैट पहले कहाँ से घटेगा यह तय नहीं किया जा सकता।')+'</p>'
 if(limits.size)html+='<p class=warn>'+t('Use this modified routine only after physiotherapy clearance. Skip any painful movements.|बदली गई दिनचर्या फिजियोथेरेपिस्ट की अनुमति से ही अपनाएँ। दर्द वाले व्यायाम छोड़ें।')+'</p>'
 if(q.skipped.length)html+='<p class=warn>'+t('Focus skipped due to limitations — |समस्या के कारण इन हिस्सों का अभ्यास हटाया गया — ')+q.skipped.map(z=>t(zones[z])).join(', ')+'</p>'
 html+=q.schedule.map((session,i)=>{
 const title=t(days[i])
 if(!session)return `<details><summary>${title} · ${t('Recovery|आराम')}</summary><p>${t('Rest today. Prioritize sleep and recovery.|आज आराम करें। नींद और रिकवरी पर ध्यान दें।')}</p></details>`
 const {cardio,time,duration,lifts}=session
 return `<details class=work ${i?'':'open'}><summary>${title} · ${t(lifts.length?'Strength + cardio|स्ट्रेंथ और कार्डियो':'Cardio|कार्डियो')} · ~${duration}${min}</summary>
 <ol>${movement(cardio,'5'+min+' · '+t('Easy pace|धीमी गति'),t('Warm-up|वार्मअप'))}
 ${lifts.map(({id,focus},j)=>movement(id,q.sets+t(' sets × | सेट × ')+q.reps+t(' reps| रेप')+(drills[id][2]?t(' each side| हर तरफ़'):'')+' · '+t('Rest |आराम ')+q.rest+sec,'0'+(j+1)+' / '+t('Strength|स्ट्रेंथ'),focus)).join('')}
 ${movement(cardio,time+min+' · '+t('Conversational pace|बात कर सकने की गति'),t('Cardio|कार्डियो'))}
 ${movement(cardio,'5'+min+' · '+t('Gradually slow down|धीरे-धीरे गति कम करें'),t('Cool-down|कूल डाउन'))}</ol></details>`
 }).join('')
 return html+heading('calendar-days','Progression & recovery|प्रगति और आराम')+'<p>'+t('Select each week above. Repeat the previous week if needed. Increase load only after all reps feel controlled. Keep every fourth and final week easy. Aim for 7–9 hours of sleep.|ऊपर से हफ़्ता चुनें। ज़रूरत हो तो पिछला हफ़्ता दोहराएँ। सभी रेप नियंत्रण में होने पर ही वज़न बढ़ाएँ। हर चौथा और आखिरी हफ़्ता हल्का रखें। 7–9 घंटे नींद लें।')+'</p>'
}
