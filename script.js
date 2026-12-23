const roles=[['ceo','Chief Executive Officer'],['engineer','Chief Engineer'],['janitor','Director of Facilities'],['it','Chief Information Officer'],['childhood','Chief Business Development Officer — 1997','Pre-revenue operations, 1997.']];
const $=id=>document.getElementById(id);let current=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
function show(){const [file,role,note]=roles[current];const img=$('headshot');img.hidden=true;img.alt=`Joseph Bulger IV as ${role}`;img.onload=()=>img.hidden=false;img.onerror=()=>img.hidden=true;img.src=`assets/images/${file}.webp`;$('role').textContent=role; $('role-note').textContent=note||''; $('role-note').hidden=!note; $('archive-link').hidden=file!=='childhood'; img.classList.toggle('childhood',file==='childhood'); img.style.cursor=file==='childhood'?'pointer':''; img.onclick=file==='childhood'?()=>location.href='archive.html':null;}
function advance(n){current=(current+n+roles.length)%roles.length;show()}
function rotation(){clearInterval(timer);$('pause').textContent=paused?'▶':'Ⅱ';$('pause').setAttribute('aria-label',paused?'Resume portrait rotation':'Pause portrait rotation');if(!paused)timer=setInterval(()=>{if(!document.hidden)advance(1)},1800)}
$('prev').onclick=()=>{paused=true;advance(-1);rotation()};$('next').onclick=()=>{paused=true;advance(1);rotation()};$('archive-link').addEventListener('focus',()=>{paused=true;rotation()});$('pause').onclick=()=>{paused=!paused;rotation()};show();rotation();
$('menu').onclick=()=>{const open=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',open)};$('nav').querySelectorAll('a').forEach(a=>a.onclick=()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')});
let resumeBusy=false;
$('resume').addEventListener('click',async e=>{e.preventDefault();if(resumeBusy)return;resumeBusy=true;const note=$('resume-note');note.textContent='RECORD LOCATED / PUBLIC RELEASE AUTHORIZED';try{await new Promise(r=>setTimeout(r,matchMedia('(prefers-reduced-motion: reduce)').matches?0:850));const a=document.createElement('a');a.href=$('resume').href;a.download='Joseph-Bulger-IV-Resume.pdf';document.body.append(a);a.click();a.remove();note.textContent='FILE TRANSFER REQUESTED';}finally{resumeBusy=false;}});
// Fictional operational epoch; not a birth record.
const birthInstant=Date.parse('1993-09-14T12:00:00-07:00');
const pacificClock=new Intl.DateTimeFormat('en-GB',{timeZone:'America/Los_Angeles',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'});
function clock(){
 const now=new Date(), time=pacificClock.format(now), hour=Number(time.slice(0,2));
 $('year').textContent=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric'}).format(now);
 $('clock').textContent=time;
 $('operational-status').textContent=hour<5?'BIOLOGICAL MAINTENANCE':hour<8?'DAWN INITIALIZATION':hour<18?'FULLY OPERATIONAL':hour<22?'SUSTAINED OPERATIONS':'REDUCED READINESS';
 $('status-dot').classList.toggle('reduced',hour<5||hour>=22);
 const elapsed=Math.max(0,Math.floor((now.getTime()-birthInstant)/1000));
 for(const [id,value] of [['life-days',Math.floor(elapsed/86400)],['life-hours',Math.floor(elapsed/3600)%24],['life-minutes',Math.floor(elapsed/60)%60],['life-seconds',elapsed%60]]) $(id).textContent=String(value).padStart(2,'0');
}
clock();setInterval(clock,1000);

/* V6: leadership is always visible; start rotation when in view. */
const teamObserver=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting)rotation();else clearInterval(timer);}}, {threshold:0.01});
teamObserver.observe($('leadership'));
function openTeam(){history.pushState(null,'','#leadership');centerSection($('leadership'));}

document.querySelector('nav a[href="#leadership"]').addEventListener('click',e=>{e.preventDefault();openTeam()});
if(location.hash==='#leadership')centerSection($('leadership'));

/* V3: text-only scramble; preserves links, line breaks and accessible names. */
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const glyphs='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
 const active=new WeakMap();
 function scramble(el){
  if(active.has(el))return;
  const walker=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);const nodes=[];
  while(walker.nextNode()){const n=walker.currentNode;if(n.nodeValue.trim())nodes.push([n,n.nodeValue]);}
  if(!nodes.length)return;
  const label=el.textContent.trim();const prior=el.getAttribute('aria-label');el.setAttribute('aria-label',label);const start=performance.now();active.set(el,true);
  function frame(now){const progress=Math.min(1,(now-start)/1900);for(const [n,original] of nodes){n.nodeValue=Array.from(original,(c,i)=> /[a-z0-9]/i.test(c)&&i>=original.length*progress?glyphs[Math.floor(Math.random()*glyphs.length)]:c).join('');}if(progress<1)requestAnimationFrame(frame);else{for(const [n,v] of nodes)n.nodeValue=v;active.delete(el);if(prior===null)el.removeAttribute('aria-label');else el.setAttribute('aria-label',prior);}}
  frame(performance.now());
 }
 const intro=()=>document.querySelectorAll('header .brand, nav a, .hero h1, .hero .eyebrow, .hero .lead, .hero .button').forEach(scramble);
 if(document.readyState==='complete')setTimeout(intro,250);else window.addEventListener('load',()=>setTimeout(intro,250),{once:true});
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){scramble(e.target);observer.unobserve(e.target)}}),{threshold:.25});
 document.querySelectorAll('main section:not(.hero) h2, main section:not(.hero) > p:not(.log):not(.micro), main section:not(.hero) .content > p, main section:not(.hero) .split > div > p, main section:not(.hero) h3').forEach(e=>observer.observe(e));
 document.querySelectorAll('nav a, .button:not(#resume)').forEach(e=>e.addEventListener('pointerenter',()=>scramble(e)));
}

/* V5: center short sections in the usable viewport; align taller sections below header. */
function centerSection(el){
 const header=document.querySelector('header').getBoundingClientRect().height;
 const available=window.innerHeight-header;
 const rect=el.getBoundingClientRect();
 const offset=Math.max(0,(available-rect.height)/2);
 window.scrollTo({top:Math.max(0,window.scrollY+rect.top-header-offset),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
document.querySelectorAll('a[href^="#"]:not(#meet):not([href="#leadership"])').forEach(a=>a.addEventListener('click',e=>{const el=document.getElementById(a.hash.slice(1));if(!el)return;e.preventDefault();history.pushState(null,'',a.hash);centerSection(el);}));

let logoClicks=0,logoTimer,noticeTimer;document.querySelector('.brand').addEventListener('click',()=>{clearTimeout(logoTimer);logoTimer=setTimeout(()=>logoClicks=0,2200);if(++logoClicks===5){logoClicks=0;const n=$('logo-note');n.textContent='CORPORATE RESTRUCTURING COMPLETE / TOTAL PERSONNEL UNCHANGED: 1';n.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.hidden=true,4500);}});
$('correspondence').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.currentTarget);const subject=encodeURIComponent('Website correspondence: '+d.get('category'));const body=encodeURIComponent('Name: '+d.get('name')+'\nEmail: '+d.get('email')+'\n\n'+d.get('message'));location.href='mailto:joey.bulger4@boarhogllc.com?subject='+subject+'&body='+body;$('form-note').textContent='EMAIL DRAFT REQUESTED / SEND FROM YOUR EMAIL APPLICATION.';});
