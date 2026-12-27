const $=s=>document.querySelector(s), icon=n=>'<i data-lucide="'+n+'"></i>',esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
let demo=false,hi=localStorage.lang?localStorage.lang==='hi':true,plan=JSON.parse(localStorage.plan||'null'),d=plan?{...plan}:{sex:0,goal:0,area:0,months:3,days:3,level:0,place:0,diet:0,budget:5000,issues:[]},step=0,page=plan?1:0,photo='',status='',model,historyLog=JSON.parse(localStorage.logs||'[]')
const t=s=>s.split('|')[+hi]||s.split('|')[0],btn=(label,fn,c='',ic='')=>`<button type=button class="${c}" onclick="${fn}">${ic?icon(ic):''}${t(label)}</button>`,
field=(key,title,unit,min,max,placeholder,inc=1)=>`<label>${t(title)}<div class=field><input required type=number min=${min} max=${max} step=${inc} value="${d[key]??''}" placeholder="${placeholder}" oninput="d.${key}=this.value===''?'':+this.value"><span>${t(unit)}</span></div></label>`,
choice=(key,title,options,icons=[])=>`<h3>${t(title)}</h3><div class=choices>${options.map((o,i)=>btn(o,`choose('${key}',${i})`,'choice '+((key==='zones'?preferences(d).includes(i):key==='issues'?d.issues.includes(i):(d[key]??1)===i)?'selected':''),icons[i])).join('')}</div>`,
heading=(ic,title,desc='')=>`<h2>${icon(ic)}${t(title)}</h2><p>${t(desc)}</p>`,
steps=['Profile|प्रोफ़ाइल','Goals|लक्ष्य','Health|सेहत','Workout|वर्कआउट','Nutrition|आहार'],goals=['Lose fat|फैट घटाना','Build muscle|मसल बनाना','Stay fit|फिट रहना','Endurance|स्टैमिना'],areas=['Full body|पूरा शरीर','Core|पेट','Arms|बाँहें','Legs|पैर','Chest|छाती','Back|पीठ'],issues=['Knee pain|घुटने का दर्द','Back pain|कमर दर्द','Shoulder pain|कंधे का दर्द','Medical condition or injury|बीमारी या चोट','Pregnancy or recent delivery|गर्भावस्था या हाल में प्रसव'],diets=['Vegetarian|शाकाहारी','Non-vegetarian|मांसाहारी']
function choose(k,i){
 if(k==='zones'){
 const selected=preferences(d).filter(Boolean)
 d.zones=!i?[0]:selected.includes(i)?selected.filter(x=>x!==i):[...selected.slice(-1),i]
 if(!d.zones.length)d.zones=[0]
 }else if(k==='issues')d.issues=d.issues.includes(i)?d.issues.filter(x=>x!==i):[...d.issues,i];else d[k]=i;render()}
function go(n){if(location.hash==='#sample'&&n!==3)history.replaceState(null,'',location.href.split('#')[0]);week=1;demo=n===3;page=demo?1:n;render();scrollTo(0,0)}
function change(i){step=i;render();$('.steps').scrollIntoView({block:'nearest'})}
function render(){
document.documentElement.lang=hi?'hi':'en'
$('header').innerHTML=`<div class=wrap><button class=brand onclick="go(0)"><svg style="width:39px;height:37px" viewBox="0 0 40 36" fill="#c0fc41"><path d="M11 2H40L35 10H17L6 34H0Z M18 14H33L29 22H22L16 34H9Z"/></svg>FIT<span>FORGE</span></button><nav>${['Plan Builder|प्लान बनाएँ','My Plan|मेरा प्लान','Progress|प्रगति'].map((x,i)=>btn(x,'go('+i+')',page===i?'active':'',['layout-grid','clipboard-list','chart-no-axes-combined'][i])).join('')}</nav>${btn(hi?'English':'हिंदी',"hi=!hi;localStorage.lang=hi?'hi':'en';render()",'pill','globe')}</div>`
$('main').innerHTML=page?`<section class="wrap panel top">${page===1?result():progress()}</section>`:`
<div class=hero><div class=wrap><small>${t('Personal fitness planner|पर्सनल फिटनेस प्लानर')}</small><h1>${t('BUILD YOUR<br><span>PERFECT PLAN.</span>|अपना फिटनेस<br><span>प्लान बनाएँ।</span>')}</h1><p>${t('Training and nutrition tailored to your body, goals and lifestyle.|आपके शरीर, लक्ष्य और दिनचर्या के अनुसार वर्कआउट और आहार।')}</p>${btn('View sample plan|नमूना प्लान देखें','go(3)','sample','eye')}</div></div>
<div class=wrap><div class=steps>${steps.map((s,i)=>(i?'<em></em>':'')+`<button class="${i<=step?'active':''}" onclick="change(${i})" ${i>step?'disabled':''}><i>${i<step?'✓':i+1}</i>${t(s)}</button>`).join('')}</div>
<form class=panel onsubmit="nextStep(event)">${forms[step]()}<div class=warn id=err></div><div class="row actions">${step?btn('Back|पीछे','change(step-1)','','arrow-left'):`<span class=hint>${t('Step 1 of 5|चरण 1 / 5')}</span>`}<button class=primary>${step===4?t('Create my plan|प्लान बनाएँ'):t('Continue|आगे बढ़ें')} ${icon('arrow-right')}</button></div></form></div>`
lucide.createIcons();playback()
}
const forms=[
()=>`<div class=split><div>${heading('user-round','Your profile|आपकी प्रोफ़ाइल','Let’s start with a few basics about you.|पहले अपनी बुनियादी जानकारी भरें।')}
<div class=grid>${field('age','Age|उम्र','yrs|वर्ष',18,100,'25')}${field('height','Height|लंबाई','cm|सेमी',100,250,'175',.1)}${field('weight','Current weight|वर्तमान वज़न','kg|किलो',30,350,'75',.1)}${field('target','Target weight|लक्ष्य वज़न','kg|किलो',30,350,'68',.1)}</div>
${choice('sex','Gender|लिंग',['Male|पुरुष','Female|महिला','Other|अन्य'],['mars','venus','non-binary'])}</div>
<div class=photo><div class=row><h2>${icon('scan-line')}${t('AI body scan|AI बॉडी स्कैन')}</h2><span class=badge>${t('Optional|वैकल्पिक')}</span></div><p>${t('Add a full-body photo for a posture check.|मुद्रा की जाँच के लिए पूरे शरीर की फोटो डालें।')}</p>
<div class=drop ondragover="event.preventDefault()" ondrop="event.preventDefault();scan(event.dataTransfer.files[0])">${photo?`<img src="${photo}" alt="Preview">${btn('Remove|हटाएँ','clearPhoto()','','trash-2')}`:icon('camera')+'<strong>'+t('Drop your photo here|यहाँ फोटो डालें')+'</strong><span class=hint>JPG, PNG • '+t('Up to 10 MB|10 MB तक')+'</span>'+btn('Upload photo|फोटो चुनें',"$('input[type=file]').click()",'outline','upload')}${status?'<p>'+t(status)+'</p>':''}<input hidden type=file accept="image/png,image/jpeg" onchange="scan(this.files[0])"></div>
<div class="flex privacy hint">${icon('lock-keyhole')}${t('Your photo stays on this device|फोटो इसी डिवाइस पर रहती है')}</div></div></div>`,
()=>heading('target','Your goals|आपके लक्ष्य','Choose your priority and timeline.|अपनी प्राथमिकता और समय चुनें।')+choice('goal','Main goal|मुख्य लक्ष्य',goals,['flame','dumbbell','heart','bike'])+(d.goal?choice('area','Training focus|किस हिस्से पर ध्यान देना है',areas):choice('zones','Where do you notice the most fat? Choose up to two areas.|आपको सबसे ज़्यादा फैट कहाँ लगता है? दो हिस्से तक चुनें।',zones))+'<p>'+t('Exercises strengthen specific muscles. Fat loss occurs across the body.|व्यायाम चुनी हुई मांसपेशियाँ मजबूत करता है। फैट पूरे शरीर से घटता है।')+'</p><div class=grid>'+field('months','Plan duration|प्लान की अवधि','mo|माह',1,12,3)+'</div>',
()=>heading('heart-pulse','Your health|आपकी सेहत','Select all that apply, or leave blank if none.|जो लागू हों वे सभी चुनें, वरना खाली छोड़ें।')+choice('issues','Limitations|समस्याएँ',issues)+`<br><label>${t('Describe your concerns in English or Hindi|अपनी समस्या हिंदी या English में लिखें')}<textarea maxlength=600 placeholder="${t('For example, knee pain when running…|जैसे दौड़ते समय घुटने में दर्द…')}" oninput="d.notes=this.value">${esc(d.notes)}</textarea></label><p>${t('Optional. Simple pain descriptions can adjust exercises. Unrecognized health details pause planning for review.|यह वैकल्पिक है। दर्द का सरल विवरण व्यायाम बदल सकता है। अनजान स्वास्थ्य जानकारी पर ऐप प्लान रोक देगा।')}</p>`,
()=>heading('dumbbell','Training preferences|वर्कआउट की पसंद')+choice('place','Where will you train?|कहाँ व्यायाम करेंगे?',['Gym|जिम','Home|घर'],['building-2','house'])+choice('length','Time available per session|एक सेशन के लिए समय',['30 min|30 मिनट','45 min|45 मिनट','60 min|60 मिनट'])+choice('level','Experience|अनुभव',['Beginner|शुरुआत','Intermediate|मध्यम','Advanced|अनुभवी'])+'<div class=grid>'+field('days','Days per week|हफ्ते में दिन','',2,6,3)+'</div>',
()=>heading('salad','Meal preferences|खाने की पसंद','Estimates for home cooking in India, per person.|भारत में घर के खाने का प्रति व्यक्ति अनुमान।')+choice('diet','Diet|आहार',diets,['leaf','drumstick'])+'<div class=grid>'+field('budget','Monthly food budget|मासिक भोजन बजट','₹',1,100000,5000)+'</div><br><p>'+t('Your plan and health notes will be saved in this browser. You can delete them in Progress.|प्लान और सेहत की जानकारी इस ब्राउज़र में सेव होगी। प्रगति में जाकर मिटा सकते हैं।')+'</p>'
]
function nextStep(e){e.preventDefault()
if(step===0&&status.startsWith('Checking'))return $('#err').textContent=t('Wait for the scan or remove the photo.|स्कैन पूरा होने दें या फोटो हटाएँ।')
if(step===1&&((!d.goal&&d.target>d.weight)||(d.goal===1&&d.target<d.weight))){
 $('#err').innerHTML=t('Your target weight and chosen goal point in different directions. Review the weight or change your goal.|चुना वज़न और लक्ष्य मेल नहीं खाते। वज़न जाँचें या लक्ष्य बदलें।')+btn('Review weight|वज़न जाँचें','change(0)','outline')
 return
}
if(step<4){change(step+1);$('.steps').scrollIntoView();return}
plan={...d};localStorage.plan=JSON.stringify(plan);step=0;go(1)}
function clearPhoto(){if(photo)URL.revokeObjectURL(photo);photo=status='';delete d.pose;render()}
async function scan(f){
if(!f)return
clearPhoto()
if(!['image/jpeg','image/png'].includes(f.type)||f.size>10485760){status='Use JPG or PNG up to 10 MB.|10 MB तक JPG या PNG चुनें।';return render()}
const url=photo=URL.createObjectURL(f),img=new Image();img.src=url;status='Checking pose…|मुद्रा की जाँच जारी है…';render()
try{await img.decode()
const {FilesetResolver,PoseLandmarker}=await import('./vision_bundle.mjs')
if(!model){
 const files=await FilesetResolver.forVisionTasks('./wasm')
 const response=await fetch(files.wasmBinaryPath+'.bin')
 if(!response.ok)throw new Error('Missing WebAssembly asset')
 const stream=response.body.pipeThrough(new DecompressionStream('gzip'))
 const bytes=await new Response(stream).arrayBuffer()
 const wasmURL=URL.createObjectURL(new Blob([bytes],{type:'application/wasm'}))
 try{
  model=await PoseLandmarker.createFromOptions({...files,wasmBinaryPath:wasmURL},{baseOptions:{modelAssetPath:'./pose.task'},numPoses:2})
 }finally{URL.revokeObjectURL(wasmURL)}
}
if(photo!==url)return
const poses=model.detect(img).landmarks,l=poses[0]
if(poses.length!==1||![11,12,23,24,27,28].every(i=>l[i].visibility>.6&&l[i].y<1&&l[i].y>0)){status='Try a clear front view, standing alone with ankles visible.|अकेले सामने खड़े होकर टखनों तक साफ़ फोटो लें।'}
else{d.pose=Math.abs(l[11].y-l[12].y)*img.height>Math.abs(l[11].x-l[12].x)*img.width*.1?2:1;status=poseText(d.pose)}
}catch(e){if(photo!==url)return;console.error(e);status='Scan unavailable. Try another photo or continue manually.|स्कैन नहीं हुआ। दूसरी फोटो लें या बिना फोटो आगे बढ़ें।'}
render()}
const poseText=n=>n===2?'Shoulders appear uneven in this frame. Camera angle can affect this. Try gentle shoulder rolls.|फोटो में कंधों की ऊँचाई अलग दिखती है। कैमरे का कोण वजह हो सकता है। हल्के से कंधे घुमाएँ।':'Shoulders appear roughly level in this frame. Keep a relaxed stance during warm-up.|फोटो में कंधे लगभग बराबर दिखते हैं। वार्मअप में सहज खड़े रहें।'
const days=['Monday|सोमवार','Tuesday|मंगलवार','Wednesday|बुधवार','Thursday|गुरुवार','Friday|शुक्रवार','Saturday|शनिवार','Sunday|रविवार']
function revise(i){
 d={...plan}
 step=i
 go(0)
 $('.steps').scrollIntoView()
}
function result(){
if(!demo&&!plan)return heading('clipboard-list','No plan yet|अभी प्लान नहीं है')+btn('Create a plan|प्लान बनाएँ','go(0)','primary top')
const p=demo?{age:30,weight:78,height:175,target:72,months:3,days:4,level:0,goal:0,place:0,area:1,zones:[1,3],issues:[],budget:5000,diet:0}:{...plan}
const note=(p.notes||'').trim()
const clearNote=/^(?:i (?:am |have )?)?(?:fine|healthy|normal|ok|fit|all good|no(?: medical| health| physical)? (?:issues?|problems?|conditions?|concerns?|limitations?|injuries|injury|restrictions?|pain)(?: at all)?|nothing|n\/a|na|nil|none|सब ठीक है|कुछ नहीं|कोई परेशानी नहीं है|कोई समस्या नहीं है|koi (?:problem|dikkat|samasya) nah[iy](?:n)?(?: hai)?)[.!। ]*$/i.test(note)
const goalNote=/^(?:(?:i (?:want|need) to )?(?:(?:lose|reduce|burn|remove|gain|build) )?(?:my )?(?:(?:belly|stomach|chest|arm|thigh|body|waist|excess|lower belly|upper body|back) )?(?:fat|weight|muscle)(?: loss| gain)?|weight loss|fat loss|पेट की चर्बी|पेट का फैट|वजन घटाना|वज़न घटाना)[.!। ]*$/i.test(note)
const n=clearNote||goalNote||/^(none|no|n\/a|nil|nothing|no (health )?(issues?|problems?|conditions?)|कोई (दिक्कत|परेशानी|बीमारी|समस्या) नहीं( है)?|नहीं|koi (problem|dikkat) nahi( hai)?)[.!। ]*$/i.test(note)?'':note
const limits=new Set(p.issues)
;[/knee|घुट|ghut/i,/\bback\b|कमर|पीठ|kamar/i,/shoulder|कंध|kandh/i,/blood pressure|hypertension|high bp|ब्लड प्रेशर|बीपी|रक्तचाप|थायर|thyroid|kidney|renal|allerg|एलर्जी|fracture|डायबिट|मधुमेह|diabet|heart|asthma|bp\b|injury|surgery|दिल|चोट|शुगर|दमा|मधुमेह/i,/pregnan|delivery|गर्भ|प्रसव/i].forEach((r,i)=>{if(r.test(n))limits.add(i)})
const simplePain=n.toLowerCase().replace(/[.!।]/g,'').split(/\s+/).every(word=>'i have a when running walking my in the pain left right lower upper knee knees back shoulder shoulders hurts mild sore while during exercise ghutna ghutne ghutno kamar kandha kandhe me mein dard hai mujhe mere मुझे मेरे मेरी घुटने घुटनों घुटना कमर पीठ कंधे कंधों में दर्द है हल्का दौड़ते चलने समय पर करते वक्त समय'.split(' ').includes(word))
const arm=limits.has(2)
const urgent=/chest pain|pain in (?:the |my )?chest|सीने|छाती में दर्द|faint|बेहोश/i.test(n)
const medical=limits.has(3)||limits.has(4)||limits.size>=2
const unclear=!!n&&(!simplePain||!limits.size)
const hold=urgent||medical||unclear
const original=p.target,weeks=p.months*4.35
const lowNow=p.weight/(p.height/100)**2<18.5
const risk=lowNow||original/(p.height/100)**2<18.5
const requested=(original-p.weight)/weeks
const tooFast=requested < -Math.min(.75,p.weight*.01)||requested>.5
if(tooFast&&!hold&&!risk){
 const pace=requested<0?-Math.min(.5,p.weight*.005):.25
 p.target=Math.round((p.weight+weeks*pace)*10)/10
}
const rate=(p.target-p.weight)/weeks
let html=`<div class=row>${heading('clipboard-check',demo?'Sample plan|नमूना प्लान':'My plan|मेरा प्लान')}${btn(demo?'Build my plan|अपना प्लान बनाएँ':'Edit plan|बदलें','step=0;go(0)','outline','pencil')}</div>
<p>${t(p.place?'Home|घर':'Gym|जिम')} · ${p.days} ${t('days a week|दिन प्रति सप्ताह')} · ${t(['Beginner|शुरुआत','Intermediate|मध्यम','Advanced|अनुभवी'][p.level])} · ${t(diets[p.diet])} · ₹${p.budget}</p>
<div class=box><b>${t(goals[p.goal])} · ${preferences(p).map(i=>t((p.goal?areas:zones)[i])).join(' + ')}</b> · ${p.months} ${t('months|महीने')} · ${p.weight} → ${p.target} kg<p>${risk?t('Pause this weight target. The pace or weight may be unsafe. Review it with a clinician before starting.|अभी इस वज़न लक्ष्य पर न चलें। गति या वज़न असुरक्षित हो सकता है। शुरू करने से पहले डॉक्टर से सलाह लें।'):t('Planned weekly change|हर हफ़्ते का नियोजित बदलाव')+' ≈ '+rate.toFixed(2)+' kg'}</p></div>
${n?'<p>'+t('Your notes|आपकी जानकारी')+' — '+esc(n)+'</p>':''}
${limits.size?'<p>'+[...limits].map(i=>t(issues[i])).join(' · ')+'</p>':''}
${p.pose&&!arm&&!hold?'<p>'+t(poseText(p.pose))+'</p>':''}`
if(goalNote)html+='<p>'+t('Your health note describes a fitness goal. The plan uses your selections in Goals.|आपने सेहत में फिटनेस लक्ष्य लिखा है। प्लान लक्ष्य के चरण में चुने विकल्पों के अनुसार बनेगा।')+'</p>'
if(hold||risk){
 html+='<div class="box" role="alert"><h3>'+t('Review before starting|शुरू करने से पहले जाँचें')+'</h3>'
 if(urgent)html+='<p class=warn>'+t('If you have chest pain or are fainting now, seek emergency medical help. Do not exercise.|अभी सीने में दर्द या बेहोशी हो तो आपातकालीन चिकित्सा सहायता लें। व्यायाम न करें।')+'</p>'
 if(medical||urgent)html+='<p>'+t('The selected or reported health concerns need individual review. Ask a clinician about suitable exercises and meal restrictions before starting.|आपकी बताई समस्याओं में व्यक्तिगत सलाह ज़रूरी है। शुरू करने से पहले डॉक्टर से उपयुक्त व्यायाम और आहार की सीमाएँ पूछें।')+'</p>'
 else if(unclear)html+='<p>'+t('We could not interpret the health note above. Check the matching health options and describe any pain briefly. If you have no health concerns, the note is optional. Keep any medical issues listed.|ऊपर लिखी सेहत की जानकारी समझ में नहीं आई। संबंधित विकल्प चुनें और दर्द का संक्षिप्त विवरण दें। कोई समस्या नहीं है तो विवरण वैकल्पिक है। बीमारी की जानकारी ज़रूर रखें।')+'</p>'
 if(risk)html+='<p>'+t(lowNow?'Your current weight is below the adult screening range for this height. Check your entries and consult a clinician.|आपकी लंबाई के अनुसार मौजूदा वज़न वयस्कों की सामान्य सीमा से नीचे है। जानकारी जाँचें और डॉक्टर से सलाह लें।':'Your target is below the adult screening range for this height. Check height in cm and weight in kg. Review the target with a clinician.|लंबाई के अनुसार लक्ष्य वज़न सामान्य सीमा से नीचे है। लंबाई सेमी और वज़न किलो में जाँचें। लक्ष्य पर डॉक्टर की सलाह लें।')+'</p>'
 html+='<div class="actions row">'+(hold?btn('Review health|सेहत जाँचें','revise(2)','primary'):'')+(risk?btn('Review weight|वज़न जाँचें','revise(0)','outline'):'')+'</div></div>'
 return html
}
else{
if(tooFast)html+='<div class=box role=status><b>'+t('Interim goal|पहला लक्ष्य')+' · '+p.target+' kg</b><p>'+t('Your requested pace was too fast for this planner. Your original goal is still saved.|चुने समय में वज़न बदलने की गति बहुत तेज़ थी। आपका मूल लक्ष्य सेव है।')+' ('+original+' kg). '+t('The schedule below uses a slower pace. Results vary.|नीचे का प्लान धीमी गति पर आधारित है। परिणाम अलग हो सकते हैं।')+'</p>'+btn('Change duration|अवधि बदलें','revise(1)','outline')+'</div>'
html+=training(p,limits)+milestones(p)+meals(p)
}
return html+'<div class="actions row">'+btn(demo?'Build my plan|अपना प्लान बनाएँ':'Track progress|प्रगति देखें',demo?'go(0)':'go(2)','primary','chart-line')+btn('Print / PDF|प्रिंट / PDF',"document.querySelectorAll('details').forEach(x=>x.open=true);print()",'outline','printer')+'</div>'
}
function meals(p){
let tier=p.budget>=(p.diet?4942:4702)?2:p.budget>=(p.diet?3986:3746)?1:0,
breakfast=['Vegetable poha + curd|वेज पोहा और दही','Besan chilla + chutney|बेसन चीला और चटनी','Milk oats + banana|दूध ओट्स और केला','Vegetable upma + curd|वेज उपमा और दही'],
dal=['Rajma|राजमा','Moong dal|मूंग दाल','Chana|चना','Masoor dal|मसूर दाल'],
protein=p.diet?['2 eggs|2 अंडे','Chicken (120 g)|चिकन (120 ग्राम)','Fish (120 g)|मछली (120 ग्राम)']:['Soy chunks (40 g dry)|सोया बड़ी (40 ग्राम सूखी)','Paneer (100 g)|पनीर (100 ग्राम)','Tofu (150 g)|टोफू (150 ग्राम)'],
sum=0,rows=days.map((day,i)=>{
const j=i%(tier+1),cost=[20+tier*7,32+tier*5,13+tier*10,28+j*23+p.diet*8],total=cost.reduce((a,b)=>a+b)
sum+=total
const items=[t(breakfast[i%4]),t(dal[i%4])+t(' + rice + salad| + चावल + सलाद'),t(['Fruit + roasted chana|फल और भुना चना','Fruit + curd|फल और दही','Fruit + almonds + curd|फल, बादाम और दही'][tier]),t(protein[j])+t(' + roti + vegetables| + रोटी + सब्ज़ी')]
return '<details '+(!i?'open':'')+'><summary>'+t(day)+' · ₹'+total+'</summary>'+items.map((m,k)=>'<p>'+t(['Breakfast|नाश्ता','Lunch|दोपहर','Snack|शाम','Dinner|रात'][k])+' — '+m+' · ₹'+cost[k]+'</p>').join('')+'</details>'
}).join(''),monthly=Math.ceil(sum*30/7)
return '<br>'+heading('salad','Weekly meals|साप्ताहिक भोजन',diets[p.diet])+'<div class=box><b>≈ ₹'+monthly+' / 30 '+t('days|दिन')+'</b> · '+t('Budget|बजट')+' ₹'+p.budget+(monthly>p.budget?'<p class=warn>'+t('Over budget by|बजट से अधिक')+' ₹'+(monthly-p.budget)+'. '+t('Check local prices. Avoid skipping meals.|स्थानीय दाम जाँचें। खाना न छोड़ें।')+'</p>':'')+'</div><p>'+t('Sample portions — 1 bowl each of breakfast, cooked dal and rice, or 2 rotis. Fill half the main plate with vegetables. Adjust for hunger, activity and allergies. Prices vary by city.|उदाहरण के लिए नाश्ता, पकी दाल और चावल एक-एक कटोरी या 2 रोटियाँ लें। आधी प्लेट सब्ज़ियाँ रखें। भूख, गतिविधि और एलर्जी अनुसार बदलें। शहर के अनुसार कीमतें बदलती हैं।')+'</p><p>'+t(['Choose water over sugary drinks.|मीठे पेय की जगह पानी लें।','Include protein at breakfast, such as curd or sprouts.|नाश्ते में दही या अंकुरित अनाज जैसा प्रोटीन लें।','Rotate seasonal vegetables.|मौसमी सब्ज़ियाँ बदलकर लें।','Time your fruit snack before training.|फल का नाश्ता व्यायाम से पहले लें।'][p.goal])+'</p>'+rows
}
function progress(){return heading('chart-line','Progress|प्रगति','Weekly weight check-in|साप्ताहिक वज़न रिकॉर्ड')+`<form onsubmit="event.preventDefault();historyLog.unshift([new Date().toLocaleDateString('en-IN'),+this.elements[0].value]);localStorage.logs=JSON.stringify(historyLog);render()"><div class=grid>${field('log','Weight|वज़न','kg|किलो',30,350,70,.1)}<button class="primary top">${t('Save|सेव करें')}</button></div></form>`+historyLog.map(([date,w])=>'<div class="box row">'+esc(date)+'<b>'+esc(w)+' kg</b></div>').join('')+'<div class=actions>'+btn('Delete all local records|सभी स्थानीय रिकॉर्ड मिटाएँ','erase()','outline','trash-2')+'</div>'}
function erase(){if(confirm(t('Delete plan, health notes and progress?|प्लान, सेहत की जानकारी और प्रगति मिटाएँ?'))){localStorage.removeItem('plan');localStorage.removeItem('logs');location.reload()}}
if(location.hash==="#sample"){demo=true;page=1}
render()

function milestones(p){
return '<details><summary>'+t('Monthly check-ins|हर महीने की समीक्षा')+'</summary><p>'+t('These are reference points for your chosen goal. Adjust the timeline if needed. Weight can fluctuate.|ये आपके चुने लक्ष्य के अनुसार अनुमान हैं। ज़रूरत हो तो समय बदलें। वज़न में उतार-चढ़ाव सामान्य है।')+'</p>'+Array.from({length:p.months},(_,i)=>'<p>'+t('Month|महीना')+' '+(i+1)+' · '+(p.weight+(p.target-p.weight)*(i+1)/p.months).toFixed(1)+' kg · '+t(i===0?'Check form and comfort|तकनीक और सहजता जाँचें':i===p.months-1?'Review progress and recovery|प्रगति और आराम की समीक्षा करें':'Review reps and energy|रेप और ऊर्जा देखें')+'</p>').join('')+'</details>'
}
