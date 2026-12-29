window.BULGER_PLACES = [{"id": "dc", "name": "Washington, D.C. area", "desc": "Birthplace", "kind": "life", "x": 656.11, "y": 238.12, "anchorX": 642.11, "anchorY": 234.12}, {"id": "charleston", "name": "Charleston, SC", "desc": "Former residence", "kind": "life", "x": 638.47, "y": 332.78, "anchorX": 623.47, "anchorY": 338.78}, {"id": "oxnard", "name": "Oxnard, CA", "desc": "Former residence", "kind": "life", "x": 90.14, "y": 287.78, "anchorX": 103.14, "anchorY": 296.78}, {"id": "sandiego", "name": "San Diego, CA", "desc": "Former residence and professional experience", "kind": "work", "x": 124.91, "y": 336.35, "anchorX": 123.91, "anchorY": 326.35}, {"id": "mexico", "name": "Mexico, MO", "desc": "Military boarding school", "kind": "service", "x": 458.62, "y": 252.27, "anchorX": 458.62, "anchorY": 252.27}, {"id": "sanantonio", "name": "San Antonio, TX", "desc": "Air Force basic training", "kind": "service", "x": 372.46, "y": 410.81, "anchorX": 372.46, "anchorY": 410.81}, {"id": "biloxi", "name": "Biloxi, MS", "desc": "Air Force technical training", "kind": "service", "x": 506.29, "y": 391.8, "anchorX": 506.29, "anchorY": 391.8}, {"id": "mcguire", "name": "McGuire, NJ", "desc": "Air Force service", "kind": "service", "x": 687.88, "y": 211.95, "anchorX": 667.88, "anchorY": 209.95}, {"id": "groton", "name": "Groton, CT", "desc": "Professional experience", "kind": "work", "x": 709.46, "y": 168.91, "anchorX": 692.46, "anchorY": 181.91}, {"id": "pearl", "name": "Pearl Harbor, HI", "desc": "Naval modernization", "kind": "work", "x": 263.02, "y": 444.32, "anchorX": 263.02, "anchorY": 444.32}, {"id": "norfolk", "name": "Norfolk, VA", "desc": "Former residence and naval modernization", "kind": "work", "x": 673.16, "y": 274.99, "anchorX": 658.16, "anchorY": 264.99}, {"id": "portland", "name": "Portland, OR", "desc": "Professional experience", "kind": "work", "x": 109.29, "y": 108.36, "anchorX": 109.29, "anchorY": 108.36}, {"id": "jacksonville", "name": "Jacksonville, FL", "desc": "Former residence and professional experience", "kind": "work", "x": 620.35, "y": 394.6, "anchorX": 606.35, "anchorY": 381.6}, {"id": "kingsbay", "name": "Kings Bay, GA", "desc": "Naval modernization", "kind": "work", "x": 622.99, "y": 373.84, "anchorX": 606.99, "anchorY": 373.84}, {"id": "shelter", "name": "Shelter Island, NY", "desc": "Former residence", "kind": "life", "x": 710.54, "y": 199.09, "anchorX": 690.54, "anchorY": 187.09}, {"id": "vegas", "name": "Las Vegas, NV", "desc": "Current city of residence", "kind": "current", "x": 161.78, "y": 277.29, "anchorX": 161.78, "anchorY": 277.29}];

(() => {
 'use strict';
 const byId = id => document.getElementById(id);
 const reduced = matchMedia('(prefers-reduced-motion: reduce)');
 const fine = matchMedia('(pointer: fine) and (min-width: 761px)');
 // Private, bounded preferences only. Storage may be unavailable.
 const read = key => { try { return localStorage.getItem(key); } catch { return null; } };
 const write = (key,val) => { try { localStorage.setItem(key,val); } catch {} };
 const seen=read('bulger.v11.visited')==='yes';
 byId('visitor-count').textContent=seen?'RETURNING VISITOR':'VISITOR SESSION ACTIVE';
 write('bulger.v11.visited','yes');
 if(!seen&&!reduced.matches){
  const start=byId('startup');start.hidden=false;
  setTimeout(()=>{byId('startup-text').textContent='SYSTEMS ONLINE';},560);
  setTimeout(()=>{start.hidden=true;},1150);
 }
 const updateTime=()=>{
  const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',month:'numeric',day:'numeric',hour:'numeric',hourCycle:'h23'}).formatToParts(new Date());
  const num=type=>Number(parts.find(p=>p.type===type)?.value);
  const h=num('hour'),m=num('month'),d=num('day');
  document.documentElement.style.setProperty('--photo-light',h<6||h>=20?'.94':h<9?'1.03':'1');
  document.documentElement.style.setProperty('--photo-warm',h>=16&&h<20?'.12':h>=6&&h<9?'.08':'0');
  const holidays={'1-1':'NEW YEAR / SYSTEMS ONLINE','7-4':'INDEPENDENCE DAY','11-11':'VETERANS DAY / REMEMBERING SERVICE','12-25':'MERRY CHRISTMAS'};
  byId('date-note').textContent=holidays[m+'-'+d]||'INDEPENDENTLY OWNED & OPERATED.';
 };
 updateTime();setInterval(updateTime,60000);
 let scrollPending=false;
 function paintScroll(){
  scrollPending=false;
  const h=document.documentElement.scrollHeight-innerHeight;
  byId('scroll-progress').style.transform='scaleX('+Math.max(0,Math.min(1,h>0?scrollY/h:0))+')';
  if(!reduced.matches&&fine.matches){
   document.documentElement.style.setProperty('--hero-shift',Math.min(13,scrollY*.017)+'px');
   const rec=byId('experience').getBoundingClientRect();
   const progress=Math.max(-1,Math.min(1,(innerHeight*.5-(rec.top+rec.height*.5))/innerHeight));
   document.documentElement.style.setProperty('--career-y',(50+progress*3)+'%');
  }else{document.documentElement.style.setProperty('--hero-shift','0px');document.documentElement.style.setProperty('--career-y','50%');}
 }
 const onScroll=()=>{if(!scrollPending){scrollPending=true;requestAnimationFrame(paintScroll);}};
 addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll,{passive:true});paintScroll();

 // Each word holds its exact measured footprint while a separate visual layer scrambles.
 const glyph='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
 const active=new WeakSet();
 function scramble(el,ms){
  if(reduced.matches||active.has(el))return;
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
  const texts=[];while(walker.nextNode()){const n=walker.currentNode;if(n.nodeValue.trim())texts.push(n);}
  const pieces=[];
  for(const n of texts){
   const f=document.createDocumentFragment();
   for(const word of n.nodeValue.split(/(\s+)/)){
    if(!word||!word.trim()||!/[a-z0-9]/i.test(word)){f.append(word);continue;}
    const wrap=document.createElement('span');wrap.className='scramble-word active';
    const original=document.createElement('span');original.className='scramble-original';original.textContent=word;
    const overlay=document.createElement('span');overlay.className='scramble-glitch';overlay.setAttribute('aria-hidden','true');overlay.textContent=word;
    wrap.append(original,overlay);f.append(wrap);pieces.push({wrap,word,overlay});
   }
   n.replaceWith(f);
  }
  if(!pieces.length)return;
  active.add(el);const start=performance.now();let last=0;
  function tick(now){
   const progress=Math.min(1,(now-start)/ms);
   if(progress===1||reduced.matches){
    pieces.forEach(({wrap,word})=>wrap.replaceWith(document.createTextNode(word)));el.normalize();active.delete(el);return;
   }
   if(now-last>52){last=now;pieces.forEach(({word,overlay},i)=>{
    const p=Math.max(0,Math.min(1,progress*1.23-i*.025));
    overlay.textContent=Array.from(word,(c,j)=>/[a-z0-9]/i.test(c)&&j>=Math.floor(word.length*p)?glyph[Math.floor(Math.random()*glyph.length)]:c).join('');
   });}
   requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
 }
 if(!reduced.matches){
  document.querySelectorAll('header .brand, nav a, .hero h1, .hero .lead').forEach(el=>scramble(el,el.matches('nav a')?720:1450));
  if('IntersectionObserver' in window){
   const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){scramble(e.target,880);observer.unobserve(e.target);}},{threshold:.22});
   document.querySelectorAll('main section:not(.hero) h2, #lab-intro h3').forEach(el=>observer.observe(el));
  }
  document.querySelectorAll('nav a').forEach(el=>el.addEventListener('pointerenter',()=>{if(fine.matches)scramble(el,300);}));
 }

 // Audio is entirely optional: short original interface tones, never music.
 let soundOn=read('bulger.v11.audio')==='on',ctx;
 const soundButton=byId('sound-toggle');
 function soundLabel(){soundButton.textContent='INTERFACE AUDIO / '+(soundOn?'ON':'OFF');soundButton.setAttribute('aria-pressed',String(soundOn));}
 function play(kind='click'){
  if(!soundOn)return;
  try{
   const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;
   ctx=ctx||new Audio();if(ctx.state==='suspended'){ctx.resume().catch(()=>{});return;}
   const now=ctx.currentTime,o=ctx.createOscillator(),g=ctx.createGain();
   o.type=kind==='shot'?'triangle':'sine';o.frequency.setValueAtTime(kind==='shot'?290:690,now);o.frequency.exponentialRampToValueAtTime(kind==='shot'?95:420,now+.055);
   g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.025,now+.008);g.gain.exponentialRampToValueAtTime(.0001,now+.071);
   o.connect(g).connect(ctx.destination);o.start(now);o.stop(now+.08);
  }catch{}
 }
 soundLabel();soundButton.addEventListener('click',()=>{soundOn=!soundOn;write('bulger.v11.audio',soundOn?'on':'off');soundLabel();if(soundOn)play();});
 document.addEventListener('click',e=>{const t=e.target.closest('button,a,summary');if(!t||t===soundButton||t.closest('#board'))return;play();});
 document.addEventListener('bulger:shot',()=>play('shot'));

 // Geography selection. Media does not play until selected by the visitor.
 const places=window.BULGER_PLACES,select=byId('place-select');
 const kindNames={life:'RESIDENCE / BIRTHPLACE',work:'PROFESSIONAL EXPERIENCE',service:'EDUCATION / SERVICE',current:'CURRENT CITY'};
 function showPlace(id){
  const place=places.find(p=>p.id===id);if(!place)return;
  select.value=id;
  byId('place-type').textContent=kindNames[place.kind];
  byId('place-name').textContent=place.name;
  byId('place-description').textContent=place.desc;
  document.querySelectorAll('[data-place]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.place===id)));
  for(const key of ['pearl','portland']){
   const panel=byId(key+'-media');panel.hidden=id!==key;
   if(panel.hidden)panel.querySelectorAll('video').forEach(v=>v.pause());
  }
 }
 document.querySelectorAll('[data-place]').forEach(b=>b.addEventListener('click',()=>showPlace(b.dataset.place)));
 select.addEventListener('change',()=>{if(select.value)showPlace(select.value);else{byId('place-type').textContent='FIELD NOTES';byId('place-name').textContent='SELECT A PLACE.';byId('place-description').textContent='Choose a map marker or use the location list.';document.querySelectorAll('[data-place]').forEach(b=>b.setAttribute('aria-pressed','false'));for(const key of ['pearl','portland'])byId(key+'-media').hidden=true;byId('pearl-media').querySelector('video').pause();}});
 byId('geography').addEventListener('toggle',e=>{if(!e.target.open)byId('pearl-media').querySelector('video').pause();});
 const share=byId('share-qr'),panel=byId('qr-panel');
 share.addEventListener('click',()=>{panel.hidden=!panel.hidden;share.setAttribute('aria-expanded',String(!panel.hidden));});
})();
