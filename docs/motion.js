// Joint positions in a 180 × 128 exercise frame. Each pose has a head,
// shoulder, hip, elbow, hand, knee and ankle. Far limbs are drawn first.
const drills={
 squat:['Chair squat|कुर्सी स्क्वाट','Keep heels down. Sit back to tap a stable chair, then stand.|एड़ियाँ टिकाएँ। कूल्हे पीछे ले जाकर स्थिर कुर्सी छुएँ और खड़े हों।'],
 wall:['Wall push-up|वॉल पुश-अप','Hands at chest level. Keep the body straight as elbows bend, then press away.|हाथ छाती की ऊँचाई पर रखें। शरीर सीधा रखकर कोहनियाँ मोड़ें और दीवार से दूर धकेलें।'],
 w:['Standing W squeeze|स्टैंडिंग W स्क्वीज़','Raise bent arms into a W. Gently draw shoulder blades together, then lower.|मुड़ी बाँहें W के आकार में उठाएँ। कंधों को हल्का पीछे खींचें और बाँहें नीचे लाएँ।'],
 heel:['Heel slide|हील स्लाइड','Lie on your back with knees bent. Brace gently and slide one heel out and back. Alternate.|पीठ के बल घुटने मोड़कर लेटें। पेट हल्का कसें और बारी-बारी से एक एड़ी आगे सरकाकर वापस लाएँ।',1],
 bottle:['Bottle curl|बोतल कर्ल','Use equal filled bottles. Keep elbows by your sides and lower slowly.|बराबर भरी बोतलें लें। कोहनियाँ बगल में टिकाकर बोतलें उठाएँ और धीरे नीचे लाएँ।'],
 bridge:['Glute bridge|ग्लूट ब्रिज','Press through heels. Lift hips in line with thighs without arching your back.|एड़ियों पर ज़ोर देकर कूल्हे जाँघों की सीध तक उठाएँ। कमर न मोड़ें।'],
 incline:['Counter push-up|काउंटर पुश-अप','Use a fixed counter. Bring chest toward the edge and push back in one line.|मज़बूत स्थिर काउंटर पर हाथ टिकाएँ। शरीर सीधा रखकर छाती पास लाएँ और वापस जाएँ।'],
 bird:['Bird dog|बर्ड डॉग','From hands and knees extend opposite arm and leg. Keep hips level. Alternate.|हथेलियों और घुटनों पर आएँ। विपरीत हाथ और पैर फैलाएँ। कूल्हे बराबर रखकर साइड बदलें।',1],
 press:['Leg press machine|लेग प्रेस मशीन','Keep hips against the pad. Press through both feet without locking knees. Return slowly.|कूल्हे पैड पर टिकाएँ। दोनों पैरों से प्लेट धकेलें। घुटने लॉक किए बिना धीरे लौटें।'],
 chest:['Chest press machine|चेस्ट प्रेस मशीन','Set grips at mid-chest. Keep back supported and push forward, then return slowly.|हैंडल छाती के बीच की ऊँचाई पर रखें। पीठ टिकाकर आगे धकेलें और धीरे लौटें।'],
 row:['Seated row machine|सीटेड रो मशीन','Keep chest on pad. Pull handles toward ribs, elbows close, then reach forward.|छाती पैड पर रखें। कोहनियाँ पास रखकर हैंडल पसलियों तक खींचें और धीरे छोड़ें।'],
 curl:['Dumbbell curl|डंबल कर्ल','Keep wrists straight and elbows still. Curl up without swinging, then lower.|कलाई सीधी और कोहनी स्थिर रखें। बिना झूले डंबल उठाएँ और नीचे लाएँ।'],
 bend:['Seated leg curl machine|सीटेड लेग कर्ल मशीन','Align knees with pivot. Pull the ankle pad down and back, then release slowly.|घुटने मशीन की धुरी की सीध में रखें। टखने का पैड नीचे और पीछे खींचें, धीरे छोड़ें।'],
 pull:['Lat pulldown machine|लैट पुलडाउन मशीन','Secure thighs. Draw elbows down and bring bar toward upper chest, never behind neck.|जाँघें पैड में टिकाएँ। कोहनियाँ नीचे खींचकर बार ऊपरी छाती की ओर लाएँ, गर्दन के पीछे नहीं।'],
 side:['Standing side raise|खड़े होकर पैर बगल में उठाना','Hold a fixed rail. Lift one leg sideways without tilting your trunk. Repeat both sides.|मज़बूत सहारा पकड़ें। धड़ झुकाए बिना एक पैर बगल में उठाएँ। दोनों तरफ़ करें।',1],
 walk:['Brisk walk|तेज़ चाल','Walk tall with short steps at a pace that allows conversation.|सीधे रहें और छोटे कदम लें। गति ऐसी रखें कि बात कर सकें।'],
 belt:['Flat treadmill walk|समतल ट्रेडमिल पर चाल','Clip the safety key on. Start slowly at zero incline and keep eyes ahead.|सेफ़्टी क्लिप लगाएँ। शून्य ढलान पर धीरे शुरू करें और सामने देखें।'],
 swing:['Seated arm swings|बैठकर बाँहें झुलाना','Sit tall on a stable chair and swing bent arms alternately, gently.|स्थिर कुर्सी पर सीधे बैठकर मुड़ी बाँहें बारी-बारी से हल्के से झुलाएँ।'],
 crank:['Arm cycle|आर्म साइकिल','Align the crank with shoulders. Turn both handles smoothly with low resistance.|धुरी कंधों की सीध में रखें। हल्के प्रतिरोध पर दोनों हैंडल आराम से घुमाएँ।']
}
const venue=[['press','chest','row','heel','curl','bend','wall','pull','bridge','side'],['squat','wall','w','heel','bottle','bridge','incline','bird','side']]
function frame(id,u,a){
const cos=Math.cos,sin=Math.sin,pi=Math.PI
let head=[85,18],s=[85,34],h=[85,68],e=[88,54],w=[90,73],k=[87,92],f=[86,116],far=[],gear=[],front=false,weight=''
function bar(x,y,X,Y,r=5,c='#626e7b'){gear.push([x,y,X,Y,r,c])}
function seat(){bar(60,69,111,69,8);bar(72,70,72,116);bar(61,116,92,116);bar(64,67,62,30,7);head=[75,19];s=[75,34];h=[75,64];k=[107,67];f=[110,112]}
function polar(p,l,r){return [p[0]+l*cos(r),p[1]+l*sin(r)]}
function mirror(p){return [170-p[0],p[1]]}
const stride=cos(a)
switch(id){
case 'squat':
bar(33,88,79,88,7);bar(40,88,40,116);bar(73,88,73,116)
h=[92-24*u,62+20*u];s=[93-10*u,31+23*u];head=[95-4*u,16+24*u];k=[94+7*u,89-5*u];f=[93,116];e=[s[0]+20,s[1]+2];w=[s[0]+39,s[1]];break
case 'incline':case 'wall':{
let low=id==='incline'
if(low){bar(121,73,164,73,8);bar(152,74,152,116,12)}else bar(139,10,139,117,6)
let r=(low?-.78:-1.23)+u*(low?.22:.26)
f=[low?37:65,116];k=polar(f,27,r);h=polar(f,54,r);s=polar(f,87,r);head=polar(f,102,r);w=low?[132,67]:[135,42]
let dx=w[0]-s[0],dy=w[1]-s[1],l=Math.hypot(dx,dy),m=Math.sqrt(Math.max(0,21**2-l*l/4))
e=[s[0]+dx/2-dy*m/l,s[1]+dy/2+dx*m/l];break}
case 'w':case 'side':
front=true;k=[94,92];f=[98,116];far=[null,null,mirror(k),mirror(f)]
if(id==='w'){e=[96+17*u,54-11*u];w=[110+15*u,41-16*u];far[0]=mirror(e);far[1]=mirror(w)}
else{bar(45,49,45,117);e=[103,51];w=[96,64];far[0]=[59,49];far[1]=[45,49];k=polar(h,25,1.42-u*.51);f=polar(h,49,1.42-u*.51)}
break
case 'heel':case 'bridge':
head=[27,107];s=[44,110];h=id==='bridge'?[87-8*u,110-24*u]:[87,110];e=[63,113];w=[82,114];k=[110,80];f=[130,115]
if(id==='heel'){far=[null,null,k,f];f=[130+31*u,115];let mid=(87+f[0])/2;k=[mid,112-Math.sqrt(Math.max(0,37**2-(mid-87)**2))]}else k=[110-1*u,78-10*u]
break
case 'bird':
head=[130,72];s=[113,63];h=[74,64];far=[[113,90],[113,116],[74,92],[47,94]]
e=polar(s,27,1.57-1.72*u);w=polar(e,26,1.57-1.72*u);k=polar(h,28,1.57+1.57*u);f=polar(k,27,3.14);break
case 'curl':case 'bottle':
w=polar(e,21,1.45-2.45*u);weight=id;break
case 'press':
seat();bar(88,116,168,85);k=[94+16*u,33+6*u];f=[120+29*u,57-21*u];e=[78,53];w=[91,64]
bar(f[0]-8,f[1]-17,f[0]+12,f[1]+17,7,'#94a0ae');bar(f[0]+10,f[1]+14,f[0]+17,f[1]+51)
break
case 'bend':
seat();e=[78,52];w=[95,64];f=polar(k,43,.09+1.72*u);bar(...k,...f,5);bar(f[0],f[1],f[0]+1,f[1],15,'#93a3b5');bar(90,58,103,58,7);break
case 'row':case 'chest':{
seat();let pull=id==='row',v=pull?1-u:u
bar(149,22,149,115,8);bar(131,114,162,114)
if(pull){bar(87,34,87,53,7);w=[94+28*v,48-10*v];e=[62+36*v,57-13*v]}else{w=[90+32*v,38];e=[69+29*v,55-16*v]}
bar(...w,149,pull?42:91,3);bar(w[0],w[1]-6,w[0],w[1]+6,5,'#bcc9ce');break}
case 'pull':
seat();front=true;head=[85,44];s=[85,58];h=[85,87];e=[108+8*u,36+43*u];w=[121,14+44*u];k=[100,94];f=[100,116];far=[mirror(e),mirror(w),mirror(k),mirror(f)];gear=[];bar(59,92,112,92,8);bar(85,92,85,116);bar(66,85,105,85);bar(85,0,85,w[1],2);bar(39,w[1],131,w[1],5,'#b2bdc7');break
case 'crank':case 'swing':{
seat();let cycle=id==='crank'
if(cycle){bar(111,39,139,60);bar(139,60,139,117);bar(111,39,111,39,19)}
function arm(r){let bend=[79+14*cos(r),54-6*cos(r)],hand=cycle?polar([111,39],10,r):[bend[0]+17,bend[1]-12];if(cycle){let dx=hand[0]-75,dy=hand[1]-34,l=Math.hypot(dx,dy),m=Math.sqrt(Math.max(0,24**2-l*l/4));bend=[75+dx/2-dy*m/l,34+dy/2+dx*m/l];bar(111,39,...hand,3,'#a7b7c8')}return [bend,hand]}
;[e,w]=arm(a);far=arm(a+pi);break}
default:{
if(id==='belt'){bar(40,120,131,120,8);bar(131,120,145,47,6);bar(118,55,145,47)}
let y=2*stride*stride;head=[88,16+y];s=[86,31+y];h=[84,64+y]
function leg(r){let knee=polar(h,26,1.47-.39*cos(r));return [knee,polar(knee,26,1.62-.34*cos(r)+.65*Math.max(0,-sin(r)))]}
;[k,f]=leg(a);e=polar(s,20,1.58+.54*stride);w=polar(e,19,.52+.46*stride);let elbow=polar(s,20,1.58-.54*stride);far=[elbow,polar(elbow,19,.52-.46*stride),...leg(a+pi)]
}}
return {head,s,h,e,w,k,f,far,gear,front,weight}
}
const drawings=new Map()
function diagram(id){
if(drawings.has(id))return drawings.get(id)
const loop=['belt','walk','crank','swing'].includes(id)
let poses=Array.from({length:25},(_,i)=>{let a=i*Math.PI/12;return frame(id,(1-Math.cos(a))/2,a)})
function line(points,width,color){
let values=poses.map(p=>'M'+points(p).map(pair=>pair.map(Math.round).join(' ')).join(' L'))
return `<path stroke="${color}" stroke-width="${width}" d="${values[0]}">${values.every(x=>x===values[0])?'':`<animate attributeName="d" dur="${loop?1.9:3.6}s" repeatCount="indefinite" values="${values.join(';')}"/>`}</path>`
}
const off=(p,x,y)=>[p[0]+x,p[1]+y],lime='#bafd48',light='#e2eaf1',dark='#768493'
let svg='<svg class="motion" aria-hidden="true" viewBox="0 0 180 128" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M10 121H170" stroke="#45505b"/>'
poses[0].gear.forEach((g,i)=>svg+=line(p=>[p.gear[i].slice(0,2),p.gear[i].slice(2,4)],g[4],g[5]))
for(let back of [true,false]){
const get=(p,i)=>back?p.far[i]:[p.e,p.w,p.k,p.f][i],start=p=>off(p.s,p.front?(back?-9:9):0,0)
if(!back){
svg+=line(p=>[p.h,p.s],15,'#54636d')+line(p=>[p.s,p.head],7,light)+line(p=>[p.head,p.head],17,light)
if(poses[0].front)svg+=line(p=>[off(p.s,-10,0),off(p.s,10,0)],10,light)
}
if(get(poses[0],2)){
svg+=line(p=>[p.h,get(p,2),get(p,3)],8,back?dark:light)
svg+=line(p=>[get(p,3),off(get(p,3),['press','bird','heel','bridge'].includes(id)?0:8,['press','heel','bridge'].includes(id)?-8:id==='bird'?7:0)],6,back?dark:lime)
}
if(get(poses[0],0))svg+=line(p=>[start(p),get(p,0),get(p,1)],7,back?dark:lime)
}
if(id==='curl')svg+=line(p=>[p.w,p.w],14,'#8898ab')+line(p=>[p.w,p.w],5,'#19242c')
if(id==='bottle')svg+=line(p=>[off(p.w,-3,-6),off(p.w,3,6)],8,'#7cd4ff')
svg+='</svg>';drawings.set(id,svg);return svg
}
