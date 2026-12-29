'use strict';
const $=id=>document.getElementById(id), all=(sel,el=document)=>Array.from(el.querySelectorAll(sel));
const paths={
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 bookmark:'M6 21V5q0-2 2-2h8q2 0 2 2v16l-6-4z',
 moon:'M21 14A9.5 9.5 0 0 1 10 3a9.2 9.2 0 1 0 11 11Z',
 settings:'M3 6h3m4 0h11M3 12h10m4 0h4M3 18h5m4 0h9M6 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m7 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m-5 6a2 2 0 1 0 4 0 2 2 0 1 0-4 0',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
 panel:'M3 5h18v14H3zM14 5v14',wide:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5',
 right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',down:'m6 9 6 6 6-6',play:'M6 4 19 12 6 20Z',pause:'M7 5h3v14H7zM14 5h3v14h-3Z',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v5m0-9v.4',close:'M6 6l12 12M6 18 18 6',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1'
};
const icon=n=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="${n==='pause'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[n]}"/></svg>`;
all('[data-i]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.i)));
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem('noor1.'+k))??d}catch{return d}};
const save=(k,v)=>{try{localStorage.setItem('noor1.'+k,JSON.stringify(v))}catch{notify('Browser storage unavailable')}};
const el=(tag,cls,txt)=>{const e=document.createElement(tag);e.className=cls;if(txt!=null)e.textContent=txt;return e};
const num=n=>String(n).replace(/\d/g,x=>'٠١٢٣٤٥٦٧٨٩'[x]);
const pages=Array.from({length:611},()=>[]), byKey=new Map(), juz=[], starts=[];
for(const v of verses){
 const [key,p,j]=v,s=+key.split(':')[0];
 pages[p].push(v);byKey.set(key,v);juz[j]??=v;starts[s]??=v
}
let page=1,current='',marks=new Set(get('marks',[])),size=get('size',17),timer,audio=null,playing='',sequence=[],reciter=get('reciter',0),wide=false;
const reciters=[['Mishary Alafasy','Alafasy_128kbps'],['Mahmoud Khalil Al-Husary','Husary_128kbps'],['Abdul Basit','Abdul_Basit_Murattal_64kbps']];
function notify(msg){$('status').textContent=msg;$('status').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('status').hidden=true,3200)}
function theme(d){document.body.classList.toggle('dark',d);$('night').innerHTML=icon(d?'sun':'moon');save('dark',d)}
theme(get('dark',false));$('night').onclick=()=>theme(!document.body.classList.contains('dark'));
document.body.style.setProperty('--size',size+'px');
const rosette=`<svg viewBox="-18 -18 36 36" aria-hidden="true" fill="none" stroke="currentColor">${Array.from({length:4},(_,i)=>`<rect x="-12.5" y="-12.5" width="25" height="25" rx="3" stroke-width=".85" transform="rotate(${i*22.5})"/>`).join('')}<circle r="12"/></svg>`;
function ornament(id){
 const flower=`<g fill="var(--art)" stroke="var(--gold)" stroke-width=".7">${Array.from({length:8},(_,i)=>`<path transform="rotate(${45*i})" d="M0 0Q-9-8 0-17Q9-8 0 0" />`).join('')}<circle r="4" fill="var(--linegold)"/></g>`;
 const wing=`<g fill="none" stroke="var(--gold)" stroke-width="1.1"><path d="M1 50 Q60-36 119 50 T237 50 M1 50 Q60 136 119 50 T237 50"/><path d="M16 50Q60 0 104 50Q60 100 16 50M136 50Q178 0 220 50Q178 100 136 50" stroke="var(--art)"/>${[60,178].map(x=>`<g transform="translate(${x},50)">${flower}<path d="M-16 0q-12-15-23 0 11 15 23 0M16 0q12-15 23 0-11 15-23 0" fill="var(--linegold)"/></g>`).join('')}${[10,119,226].map(x=>[19,81].map(y=>`<g transform="translate(${x},${y}) scale(.6)">${flower}</g>`).join('')).join('')}<g transform="translate(119,50) scale(.65)">${flower}</g></g>`;
 return `<svg viewBox="0 0 800 100" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="p${id}" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 0H24V24H0ZM12 0 24 12 12 24 0 12Z" stroke="var(--art)" stroke-width=".85" opacity=".18" fill="none"/></pattern></defs><rect width="800" height="100" fill="var(--veil)"/><rect width="800" height="100" fill="url(#p${id})" stroke="var(--gold)" stroke-width="3"/>${wing}<g transform="translate(800) scale(-1,1)">${wing}</g><path d="M212 50Q246 37 246 10H365Q400 -7 435 10H554Q554 37 588 50Q554 63 554 90H435Q400 107 365 90H246Q246 63 212 50Z" fill="var(--paper)" stroke="var(--art)" stroke-width="3"/><path d="M228 50Q252 39 252 16H548Q548 39 572 50Q548 61 548 84H252Q252 61 228 50Z" fill="none" stroke="var(--linegold)" stroke-width="2"/></svg>`
}
function word(w,key){
 const b=el('button','word',w[1]);b.dataset.key=key;
 b.onclick=()=>{hideTip();select(key);b.classList.add('hot');const t=$('tip');t.replaceChildren(el('small','',key+'  ·  '+w[3]),el('b','',w[2]));t.hidden=false;
 const r=b.getBoundingClientRect();t.style.left=Math.max(7,Math.min(innerWidth-t.offsetWidth-7,r.left+r.width/2-t.offsetWidth/2))+'px';
 t.style.top=(r.top>t.offsetHeight+12?r.top-t.offsetHeight-8:r.bottom+8)+'px'};
 return b
}
function hideTip(){$('tip').hidden=true;document.querySelector('.hot')?.classList.remove('hot')}
document.addEventListener('pointerdown',hideTip);window.addEventListener('scroll',hideTip);$('tip').setAttribute('role','status');
function buildSheet(){
 const sheet=$('sheet'),lines=Array.from({length:16},()=>el('div','line'));
 sheet.replaceChildren();sheet.classList.toggle('opening',page<3);
 for(const [key,p,j,txt,words,end] of pages[page]){
  const [s,n]=key.split(':').map(Number);
  for(const w of words)lines[w[0]].append(word(w,key));
  const b=el('button','end'+(n>99?' long':''));b.innerHTML=rosette+'<span>'+num(n)+'</span>';b.setAttribute('aria-label','Ayah '+key);b.dataset.key=key;b.onclick=()=>{select(key);if(innerWidth<=760&&!wide)$('aside').scrollIntoView({behavior:'smooth'})};lines[end].append(b)
 }
 for(let s=1;s<=114;s++){
  const v=starts[s],index=(v[1]-1)*15+v[4][0][0]-1;
  function place(pos,bism){
   if(Math.ceil(pos/15)!==page)return;
   const i=(pos-1)%15+1;if(lines[i].children.length)return;
   if(bism){lines[i].classList.add('center');for(const w of verses[0][4])lines[i].append(word(w,v[0]))}
   else{lines[i].className='band';lines[i].innerHTML=ornament(s);lines[i].append(el('span','','سورة '+chapters[s-1][1]))}
  }
  if(s!==1&&s!==9){place(index,true);place(index-1,false)}else place(index,false)
 }
 for(let i=page===1?8:page===2?8:1;i<=15;i++){
  const l=lines[i];if(l.classList.contains('line')&&(page===1&&i===9||page===610&&i===10||lines[i+1]?.className==='band'))l.classList.add('center');
  sheet.append(l)
 }
 sheet.style.setProperty('--rows',sheet.children.length-1);fit()
}
function fit(){
 const sheet=$('sheet'),width=sheet.clientWidth;
 for(const b of all('.band',sheet))b.style.fontSize=(width*(page<=2?.069:.052))+'px';
 const ls=all('.line',sheet);for(const l of ls){l.style.fontSize='32px';l.style.transform=''}
 const widths=ls.map(l=>Array.from(l.children).reduce((a,b)=>a+b.getBoundingClientRect().width,0)/32+(l.children.length-1)*(l.classList.contains('center')?.23:.105));
 const target=width*(page<=2?.071:.0495);
 ls.forEach((l,i)=>{const max=width/Math.max(1,widths[i]);l.style.fontSize=Math.min(target,max*.994)+'px';if(widths[i]*target<width*.57)l.classList.add('center')})
}
new ResizeObserver(()=>{hideTip();fit()}).observe($('sheet'));
document.fonts.ready.then(fit);
function select(key){
 current=key;
 all('article').forEach(a=>{a.classList.toggle('active',a.id===key);
 if(a.id===key){const r=a.getBoundingClientRect(),t=$('translations'),box=t.getBoundingClientRect();if(r.top<box.top||r.bottom>box.bottom)t.scrollTop+=r.top-box.top-8}});
}
let arMode=false;
$('language').onclick=async()=>{
 if(typeof tafsir==='undefined'){
  const script=document.createElement('script');
  script.src='tafsir.js';$('language').disabled=true;
  script.onload=()=>{$('language').disabled=false;$('language').click()};
  script.onerror=()=>{$('language').disabled=false;notify('Arabic explanation could not load. Try again.')};
  document.head.append(script);return
 }
 arMode=!arMode;translations();select(current)
};
function translations(){
 $('language').lang=arMode?'en':'ar';
 $('language').textContent=arMode?'English':'العربية';
 $('translationTitle').textContent=arMode?'التفسير الميسر':'Translation';
 $('sourceTitle').textContent=arMode?'Arabic · Tafsir al-Muyassar':'English · Saheeh International';
 const t=$('translations');t.replaceChildren();
 for(const [key,,,txt] of pages[page]){
  const a=el('article',''),row=el('div','controls');a.id=key;
  const play=el('button',''),mark=el('button','');
  const sync=()=>{mark.innerHTML=icon('bookmark');mark.classList.toggle('marked',marks.has(key));mark.setAttribute('aria-label',(marks.has(key)?'Remove bookmark ':'Bookmark ')+key);mark.setAttribute('aria-pressed',marks.has(key))};
  sync();mark.onclick=()=>{if(marks.has(key))marks.delete(key);else marks.add(key);save('marks',[...marks]);sync();notify(marks.has(key)?'Ayah bookmarked':'Bookmark removed')};
  play.dataset.sound=key;play.onclick=()=>playKey(key,[key]);
  row.append(el('strong','',key),el('div','spacer'),play,mark);
  const [s,n]=key.split(':').map(Number);
  const body=el('p','',arMode?tafsir[s-1][n-1]:txt);
  if(arMode){body.lang='ar';body.dir='rtl'}
  a.append(row,body);a.onclick=e=>{if(!e.target.closest('button')){select(key);showArabic(key)}};t.append(a)
 }
 t.scrollTop=0;updatePlay()
}
function showArabic(key){
 const bs=all('.line button').filter(x=>x.dataset.key===key);bs.forEach(x=>x.animate([{background:'var(--tint)'},{background:'transparent'}],1800));
 if(bs.length)bs[0].scrollIntoView({block:'center',behavior:'smooth'})
}
function updatePlay(){
 $('play').innerHTML=icon(playing?'pause':'play')+(playing?'Stop audio':'Play page');
 $('play').setAttribute('aria-label',playing?'Stop audio':'Play page');
 all('[data-sound]').forEach(b=>{const on=playing===b.dataset.sound;b.classList.toggle('playing',on);b.innerHTML=icon(on?'pause':'play');b.setAttribute('aria-label',(on?'Stop ':'Play ')+b.dataset.sound)})
}
function stop(){if(audio){audio.onended=null;audio.onerror=null;audio.pause();audio=null}playing='';updatePlay()}
function playKey(key,queue){
 const again=playing===key;stop();if(again)return;
 sequence=queue;playing=key;select(key);updatePlay();
 const file=key.split(':').map(n=>n.padStart(3,'0')).join('');
 const player=audio=new Audio('https://everyayah.com/data/'+reciters[reciter][1]+'/'+file+'.mp3');
 player.onended=()=>{stop();if(queue.length>1)playKey(queue[1],queue.slice(1))};
 const failed=()=>{if(audio===player){stop();notify('Could not stream audio. Check your connection.')}};
 player.onerror=failed;player.play().catch(failed)
}
$('play').onclick=()=>playing?stop():playKey(pages[page][0][0],pages[page].map(v=>v[0]));
function render(p,key){
 page=p;stop();hideTip();save('page',p);const list=pages[p],v=byKey.get(key)||list[0],s=+v[0].split(':')[0];
 $('surah').innerHTML=icon('book')+chapters[s-1][0]+icon('down');$('juz').innerHTML='Juz '+v[2]+icon('down');
 $('page').innerHTML='Page '+p+' <span>/ 610</span>';$('pageNum').textContent=num(p);
 $('prev').disabled=p===1;$('next').disabled=p===610;
 document.title=chapters[s-1][0]+' · Page '+p+' — Noor';
 buildSheet();translations();select(v[0]);window.scrollTo(0,0);if(key)showArabic(key)
}
function route(){const hash=location.hash.slice(1),v=byKey.get(hash),p=v?.[1]||Number(hash.replace(/^p/,''));render(pages[p]?.length?p:pages[get('page',1)]?.length?get('page',1):1,v?.[0])}
function go(hash){dialog.close();if(location.hash==='#'+hash)route();else location.hash=hash}
const dialog=document.querySelector('dialog'),modal=$('modal');
window.onhashchange=route;$('prev').onclick=()=>go('p'+(page-1));$('next').onclick=()=>go('p'+(page+1));
$('read').onclick=()=>{if(wide)toggleWide();window.scrollTo(0,0)};
function toggleWide(){wide=!wide;document.body.classList.toggle('wide',wide);$('focusMode').innerHTML=icon(wide?'panel':'wide');$('focusMode').title=wide?'Show translation':'Expand Mushaf';fit()}
$('hide').onclick=$('focusMode').onclick=toggleWide;
function openPanel(title){hideTip();$('heading').textContent=title;modal.replaceChildren();dialog.showModal()}
$('close').onclick=()=>dialog.close();dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
function row(ref,label,sub,ar,hash){
 const r=el('button','row'),t=el('span','',label);if(sub)t.append(el('small','',sub));r.append(el('b','',ref),t);if(ar){let arab=el('i','',ar);arab.lang='ar';r.append(arab)}
 r.onclick=()=>go(hash);return r
}
const norm=t=>t.toLowerCase().normalize('NFD').replace(/\p{M}|[\s'’ـ-]/gu,'').replace(/ٱ/g,'ا');
function browse(type){
 openPanel(type);const box=el('div','list'),input=el('input','');input.type='search';
 input.placeholder=type==='Surah'?'Surah name or number':type==='Go to page'?'Page number (1–610)':'English, Arabic, or 2:255';
 if(type==='Go to page')input.inputMode='numeric';
 if(!['Bookmarks','Juz'].includes(type)){modal.append(input);input.focus()}
 modal.append(box);
 function fill(){
  box.replaceChildren();const q=norm(input.value);
  if(type==='Surah')chapters.forEach(([name,ar,meaning,count],i)=>{if(!q||String(i+1)===q||norm(name+ar+meaning).includes(q))box.append(row(i+1,name,meaning+' · '+count+' ayahs',ar,starts[i+1][0]))});
  else if(type==='Juz')juz.forEach((v,j)=>box.append(row(j,'Juz '+j,'Page '+v[1]+' · '+v[0],null,v[0])));
  else if(type==='Go to page'){for(let p=1;p<=610;p++)if(!q||String(p)===q)box.append(row(p,chapters[pages[p][0][0].split(':')[0]-1][0],'Juz '+pages[p][0][2],null,'p'+p))}
  else if(type==='Bookmarks'){for(const key of [...marks].reverse()){const v=byKey.get(key);if(v)box.append(row(key,chapters[key.split(':')[0]-1][0],v[3],null,key))}if(!box.children.length)box.append(el('p','','Tap the bookmark next to a translation to save an ayah on this device.'))}
  else if(q){
   for(const [key,p,,txt,ws] of verses){
    if(key===q||norm(txt).includes(q)||norm(ws.map(w=>w[1]).join('')).includes(q))box.append(row(key,chapters[key.split(':')[0]-1][0]+' · '+p,txt,null,key));
    if(box.children.length>=100){box.append(el('small','','First 100 matches. Type more to narrow your search.'));break}
   }
  }else box.append(el('p','','Search by verse reference or words in the Arabic text or English translation.'));
  if(!box.children.length)box.append(el('p','','No matches found.'));box.scrollTop=0
 }
 input.oninput=fill;input.onkeydown=e=>{if(e.key==='Enter')box.querySelector('button')?.click()};fill()
}
for(const [id,title] of Object.entries({search:'Search Quran',juz:'Juz',page:'Go to page',saved:'Bookmarks',surah:'Surah'}))$(id).onclick=()=>browse(title);
$('prefs').onclick=()=>{
 openPanel('Reading settings');
 modal.innerHTML='<p>English text size</p><input aria-label="Text size" type="range" min="14" max="26" value="'+size+'"><p>Reciter</p><select aria-label="Reciter"></select><p>Use the expand button for larger Arabic text. On small screens, scroll sideways in expanded view.</p>';
 modal.querySelector('input').oninput=e=>{size=+e.target.value;document.body.style.setProperty('--size',size+'px');save('size',size)};
 const sel=modal.querySelector('select');reciters.forEach(([name],i)=>sel.add(new Option(name,i,false,reciter===i)));sel.onchange=()=>{stop();reciter=+sel.value;save('reciter',reciter)}
};
$('about').onclick=()=>{
 openPanel('About Noor');
 modal.innerHTML='<p>15-line Hafezi reader · 610 pages</p><p>Uthmani Arabic, word meanings, transliterations and Saheeh International English translation from <a href="https://quran.com">Quran.com</a>. Footnote references are omitted. Switch to العربية for the Arabic explanation from <a href="https://github.com/spa5k/tafsir_api">Tafsir al-Muyassar</a>. Tap any Arabic word for a contextual gloss.</p><p>IndoPak 15-line page and line positions (Mushaf 6), with heading corrections from the Qudratullah layout via <a href="https://github.com/Itqan-community/Unified-Quranic-Syntax-Adapted-Database">Itqan</a>. The opening and closing pages have shorter text blocks. This is a digital typesetting, not a facsimile.</p><p>Arabic in Scheherazade New by SIL. Recitation streams from <a href="https://everyayah.com">EveryAyah</a>. Bookmarks, reading position and preferences stay in your browser.</p>'
};
window.onkeydown=e=>{if(dialog.open||e.metaKey||e.ctrlKey||e.altKey)return;if(e.key==='Escape')hideTip();if(e.key==='/'){e.preventDefault();$('search').click()}if(e.key==='ArrowRight')$('next').click();if(e.key==='ArrowLeft')$('prev').click()};
route();
