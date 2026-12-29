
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

 const share=byId('share-qr'),panel=byId('qr-panel');
 share.addEventListener('click',()=>{panel.hidden=!panel.hidden;share.setAttribute('aria-expanded',String(!panel.hidden));});
})();
