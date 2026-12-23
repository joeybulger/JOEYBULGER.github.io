const roles=[['ceo','Chief Executive Officer'],['engineer','Chief Engineer'],['janitor','Director of Facilities'],['it','Chief Information Officer'],['accountant','Chief Financial Officer'],['chef','Director of Food Services']];
const $=id=>document.getElementById(id);let current=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,timer;
function show(){const [file,role]=roles[current];const img=$('headshot');img.hidden=true;img.alt=`Joseph Bulger IV as ${role}`;img.onload=()=>img.hidden=false;img.onerror=()=>img.hidden=true;img.src=`assets/images/${file}.webp`;$('role').textContent=role;}
function advance(n){current=(current+n+roles.length)%roles.length;show()}
function rotation(){clearInterval(timer);$('pause').textContent=paused?'▶':'Ⅱ';$('pause').setAttribute('aria-label',paused?'Resume portrait rotation':'Pause portrait rotation');if(!paused)timer=setInterval(()=>{if(!document.hidden)advance(1)},6500)}
$('prev').onclick=()=>{advance(-1);rotation()};$('next').onclick=()=>{advance(1);rotation()};$('pause').onclick=()=>{paused=!paused;rotation()};show();
$('menu').onclick=()=>{const open=$('nav').classList.toggle('open');$('menu').setAttribute('aria-expanded',open)};$('nav').querySelectorAll('a').forEach(a=>a.onclick=()=>{$('nav').classList.remove('open');$('menu').setAttribute('aria-expanded','false')});
$('resume').addEventListener('click',async e=>{e.preventDefault();try{const r=await fetch($('resume').href,{method:'HEAD'});if(!r.ok||!r.headers.get('content-type')?.includes('pdf'))throw Error();const a=document.createElement('a');a.href=$('resume').href;a.download='Joseph-Bulger-IV-Resume.pdf';a.click();$('resume-note').textContent=''}catch{$('resume-note').textContent='Résumé file not yet uploaded.'}});
function clock(){$('year').textContent=new Date().getFullYear();$('clock').textContent=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(new Date())+' / PACIFIC TIME'}clock();setInterval(clock,1000);

function openTeam(){ $('leadership').hidden=false; rotation(); $('leadership').scrollIntoView(); }
$('meet').addEventListener('click',e=>{e.preventDefault();openTeam()});
document.querySelector('nav a[href="#leadership"]').addEventListener('click',e=>{e.preventDefault();openTeam()});
$('close-team').onclick=()=>{$('leadership').hidden=true;clearInterval(timer);$('meet').focus();};
if(location.hash==='#leadership')openTeam();
