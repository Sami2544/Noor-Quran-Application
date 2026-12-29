(()=>{
const modes=[
 ['Gradual recall','Reveal one word at a time'],
 ['Word meaning','Choose the English meaning'],
 ['Write from memory','Type the ayah in Arabic'],
 ['Missing word','Fill in the blank'],
 ['Translate & build','Rebuild from English'],
 ['Word order','Arrange the Arabic words'],
 ['Find the position','Locate a word in the ayah'],
 ['Listen & identify','Match audio to an opening'],
 ['Continue the ayah','Find the next opening'],
 ['Ayah sequence','Order consecutive ayahs']
]
let list,index,mode,stream,rec,url,attempted
const stats=get('practice',{total:0,right:0,seen:[],days:{}})
const day=()=>new Date().toLocaleDateString('sv-SE')
const add=(parent,tag,cls,label)=>{const n=el(tag,cls,label);parent.append(n);return n}
const div=(cls='',parent=modal,txt)=>add(parent,'div',cls,txt)
const btn=(p,label,f,c='')=>{let b=add(p,'button',c,label);b.onclick=f;return b}
const shuffle=a=>{a=[...a];for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const sample=a=>a[Math.floor(Math.random()*a.length)]
const words=v=>v[4].map(w=>w[1])
const opening=v=>words(v).slice(0,4).join(' ')
const ar=(str,parent=modal)=>{let a=div('arab',parent,str);a.lang='ar';return a}
function cleanup(){
 stop();if(rec){rec.onstop=null;if(rec.state==='recording')rec.stop();rec=null}
 stream?.getTracks().forEach(t=>t.stop());stream=null
 if(url)URL.revokeObjectURL(url);url=null
}
dialog.addEventListener('close',()=>{if(dialog.classList.contains('study')){cleanup();dialog.classList.remove('study')}})
$('practice').onclick=()=>{dialog.classList.add('study');openPanel('Practice');home()}
function reset(title){cleanup();$('heading').textContent=title;modal.replaceChildren();dialog.scrollTop=0}
function hero(label,title,sub){
 const h=div('hero');add(h,'small','',label);add(h,'h2','',title);div('',h,sub);return h
}
function home(){
 reset('Practice')
 let count=stats.days[day()]||0
 let h=hero('Daily goal · '+count+' / 10','Memorization studio',stats.seen.length+' ayahs practiced   ·   '+stats.right+' of '+stats.total+' correct on first try')
 let progress=add(h,'progress','');progress.max=10;progress.value=count
 let options=div('tray'),start=add(options,'select',''),length=add(options,'select','')
 start.setAttribute('aria-label','Start at ayah');length.setAttribute('aria-label','Number of ayahs')
 for(let v of pages[page])start.add(new Option(chapters[v[0].split(':')[0]-1][0]+' · '+v[0],v[0]))
 start.value=current||pages[page][0][0]
 for(let n of [1,3,5,10])length.add(new Option(n+' ayah'+(n===1?'':'s'),n))
 length.value=5
 const info=div('result')
 function range(){
 let i=verses.indexOf(byKey.get(start.value));list=verses.slice(i,i+Number(length.value))
 info.textContent='Practice '+list[0][0]+' – '+list.at(-1)[0]+' · Page '+page
 }
 start.onchange=length.onchange=range;range()
 let grid=div('grid')
 modes.forEach(([name,desc],i)=>{
 let b=btn(grid,'',()=>{mode=i;index=0;round()},'tile')
 add(b,'b','',String(i+1).padStart(2,'0'));b.append(name);add(b,'span','',desc)
 })
 div('',modal,'Progress stays in this browser. Voice recordings are temporary.')
}
function round(){
 reset(modes[mode][0]);attempted=false
 if(index===list.length){
 hero('Session complete',list.length+' exercises finished',stats.days[day()]+' exercises today')
 let t=div('tray');btn(t,'Repeat',()=>{index=0;round()});btn(t,'Choose practice',home,'primary');return
 }
 const v=list[index],vi=verses.indexOf(v),ws=words(v),pos=Math.floor(Math.random()*ws.length),target=ws[pos]
 const h=hero('Exercise '+(index+1)+' / '+list.length,chapters[v[0].split(':')[0]-1][0]+' · '+v[0],modes[mode][1])
 const t=div('tray');btn(t,'All modes',home)
 const feedback=div('result');feedback.setAttribute('role','status')
 const area=div()
 function wrong(){attempted=true;feedback.textContent='Try again or review the answer.'}
 function done(ok=true){
 cleanup();area.replaceChildren();let pass=ok&&!attempted
 stats.total++;if(pass)stats.right++
 if(!stats.seen.includes(v[0]))stats.seen.push(v[0])
 stats.days[day()]=(stats.days[day()]||0)+1;save('practice',stats)
 feedback.textContent=pass?'Well done':ok?'Correct after review':'Review this passage'
 for(let x of answers){let c=div('card',area);add(c,'small','',x[0]);ar(words(x).join(' '),c);add(c,'p','',x[3])}
 let next=btn(div('tray',area),index===list.length-1?'Finish':'Next exercise',()=>{index++;round()},'primary')
 dialog.scrollTop=0;next.focus({preventScroll:true})
 }
 let answers=[v]
 const listen=btn(t,'Listen',()=>{stop();playKey(v[0],[v[0]]);audio.onerror=()=>{stop();feedback.textContent='Audio unavailable. Check your connection.'}})
 btn(t,'Review answer',()=>done(false))
 const card=div('card',area)
 function choices(answer,pool,arab=true){
 let grid=div('grid',area)
 for(let x of shuffle([answer,...shuffle([...new Set(pool)].filter(a=>a&&a!==answer)).slice(0,3)])){
 let b=btn(grid,x,()=>{if(x===answer)done();else{b.disabled=true;wrong()}},arab?'arab':'')
 if(arab)b.lang='ar'
 }
 }
 const nearby=verses.slice(Math.max(0,vi-10),vi+11)
 const bank=nearby.flatMap(x=>x[4])
 if(mode===0){
 let n=0,line=ar('',card),tools=div('tray',area)
 function update(){line.textContent=ws.map((x,i)=>i<n?x:'﹍').join(' ')}
 update();btn(tools,'Reveal word',()=>{n++;update()});btn(tools,'Reveal all',()=>{n=ws.length;update()})
 btn(tools,'I remembered',()=>done(),'primary')
 recorder(area,feedback)
 }else if(mode===1){
 ar(target,card);add(card,'p','', 'Word '+(pos+1)+' of '+ws.length)
 choices(v[4][pos][2],bank.map(w=>w[2]),false)
 }else if(mode===2){
 add(card,'p','',v[3]);let input=add(area,'input','arab');input.placeholder='اكتب الآية';input.lang='ar'
 btn(div('tray',area),'Check spelling',()=>norm(input.value)===norm(ws.join(' '))?done():wrong(),'primary')
 }else if(mode===3){
 ar(ws.map((x,i)=>i===pos?' ◯ ':x).join(' '),card);choices(target,bank.map(w=>w[1]))
 }else if([4,5,9].includes(mode)){
 let order=ws
 if(mode===9){answers=verses.slice(Math.min(vi,verses.length-3),Math.min(vi,verses.length-3)+3);order=answers.map(opening);div('',card,'Order these three openings · '+answers[0][0]+' – '+answers[2][0])}
 else if(mode===4)add(card,'p','',v[3])
 else div('',card,'Tap each word in recitation order')
 let line=ar('',card),i=0
 function group(){
 let tray=div('tray',area);tray.dir='rtl'
 const end=Math.min(i+8,order.length)
 for(let x of shuffle(order.slice(i,end))){
 let b=btn(tray,x,()=>{if(x!==order[i])return wrong()
 b.disabled=true;b.style.opacity=.3;i++;line.textContent=order.slice(0,i).join(mode===9?' · ':' ')
 if(i===order.length)done();else if(i===end){tray.remove();group()}
 },'arab')
 }
 }
 group()
 }else if(mode===6){
 ar(target,card);div('',card,'Which position from the start?')
 const tray=div('tray',area)
 ws.forEach((x,i)=>btn(tray,i+1,()=>x===target?done():wrong()))
 }else if(mode===7){
 div('',card,'Listen, then choose the opening words.');choices(opening(v),nearby.map(opening));listen.click()
 }else{
 let first=vi===verses.length-1?vi-1:vi;answers=verses.slice(first,first+2)
 ar(words(answers[0]).join(' '),card);choices(opening(answers[1]),nearby.map(opening))
 }
}
function recorder(area,msg){
 if(!window.MediaRecorder||!navigator.mediaDevices?.getUserMedia)return
 let box=div('tray',area)
 const b=btn(box,'Record my recitation',async()=>{
 if(rec?.state==='recording'){rec.stop();return}
 b.disabled=true
 try{
 const mic=await navigator.mediaDevices.getUserMedia({audio:true})
 if(!box.isConnected||!dialog.open){mic.getTracks().forEach(t=>t.stop());return}
 stop();stream=mic;rec=new MediaRecorder(mic);let chunks=[]
 rec.ondataavailable=e=>chunks.push(e.data)
 rec.onstop=()=>{
 mic.getTracks().forEach(t=>t.stop());b.textContent='Record again'
 box.querySelector('audio')?.remove();if(url)URL.revokeObjectURL(url)
 const a=add(box,'audio','');a.controls=true;a.src=url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}))
 }
 rec.start();b.textContent='Stop recording'
 }catch{cleanup();msg.textContent='Microphone unavailable. Check site permissions.'}
 finally{b.disabled=false}
 })
}
})()
