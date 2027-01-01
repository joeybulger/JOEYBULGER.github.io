(()=>{
const $=id=>document.getElementById(id); const unitCost=1875000; let shots=0,hits=0,displayed=0,frame=0,crashTimer=0,finished=false,surrenders=0;
function tickCost(){cancelAnimationFrame(frame);const start=displayed,target=shots*unitCost,t0=performance.now();const duration=matchMedia("(prefers-reduced-motion: reduce)").matches?0:2200;function step(now){const t=duration?Math.min(1,(now-t0)/duration):1;displayed=Math.round(start+(target-start)*t);$("cost").textContent="$"+displayed.toLocaleString("en-US");if(t<1)frame=requestAnimationFrame(step)}frame=requestAnimationFrame(step)}
// Purely fictional, independent display samples. No real tracking or weapon-model calculations.
function cosmeticInt(min,max){return min+Math.floor(Math.random()*(max-min+1))}
function signed(n){return (n>=0?'+':'−')+Math.abs(n)}
function clearStrike(){
 $('strike-id').textContent='—';
 $('strike-cell').textContent='Mk41 VLS (—)';
 $('strike-range').textContent='— NM';
 $('strike-bearing').textContent='—°';
 $('strike-elevation').textContent='—°';
 $('strike-lead').textContent='— sec';
 $('strike-time').textContent='— UTC';
}
function showStrike(coord,cell){
 $('strike-id').textContent=coord;
 $('strike-cell').textContent='Mk41 VLS ('+cell+')';
 $('strike-range').textContent=cosmeticInt(80,220)+' NM';
 $('strike-bearing').textContent=String(cosmeticInt(0,359)).padStart(3,'0')+'°';
 $('strike-elevation').textContent=signed(cosmeticInt(-9,18))+'°';
 $('strike-lead').textContent='+'+(cosmeticInt(10,75)/10).toFixed(1)+' sec';
 $('strike-time').textContent=new Date().toISOString().slice(11,19)+' UTC';
}
const excuses=['Miss. Enemy chaff confused the guidance system.','Contact identified as a chartered fishing vessel. For administrative purposes, that shot never happened.','Miss. Guidance system pawned by sailors for port-call cash.','Miss. Target relocated during administrative review.','Miss. Targeting solution rejected by procurement.','Miss. Enemy vessel temporarily reassigned.'];
function reset(){if(finished)return;clearTimeout(crashTimer);surrenders=0;cancelAnimationFrame(frame);displayed=0;shots=hits=0;clearStrike();$('shots').textContent=0;$('hits').textContent=0;$('cost').textContent='$0';$('log').textContent='Awaiting targeting solution.';$('board').replaceChildren();for(let i=0;i<25;i++){const b=document.createElement('button');const coord='ABCDE'[i%5]+(Math.floor(i/5)+1);b.textContent=coord;b.setAttribute('aria-label','Fire at '+coord);b.onclick=()=>{if(b.disabled||finished||shots>=25)return;shots++;b.disabled=true;showStrike(coord,shots);document.dispatchEvent(new Event('bulger:shot'));const track=document.querySelector('.launch-track');if(track){track.classList.remove('firing');void track.offsetWidth;track.classList.add('firing');}if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const stage=document.querySelector('.radar-stage'),r=stage.getBoundingClientRect(),t=b.getBoundingClientRect();if(r.width&&r.height){const fx=document.createElement('span');fx.className='missile-fx';fx.setAttribute('aria-hidden','true');fx.style.setProperty('--tx',(t.left+t.width/2-r.left-r.width/2)+'px');fx.style.setProperty('--ty',(t.top+t.height/2-r.top-r.height*.94)+'px');stage.append(fx);setTimeout(()=>{fx.remove();if(b.isConnected){b.classList.add('impact');setTimeout(()=>b.classList.remove('impact'),550);}},580);}}$('shots').textContent=shots;tickCost();if(shots%7===0){hits++;b.classList.add('hit');b.textContent='H';b.setAttribute('aria-label',coord+' provisional hit');$('hits').textContent=hits;$('log').textContent=coord+': Provisional hit. Awaiting review.'}else{let prefix='';if(hits){hits=0;$('hits').textContent=0;document.querySelectorAll('#board .hit').forEach(x=>{x.classList.remove('hit');x.textContent='×';x.setAttribute('aria-label','Hit overturned')});prefix='Previous hit overturned on appeal. '}$('log').textContent=prefix+coord+': '+excuses[(shots-1)%excuses.length];b.textContent='×';b.setAttribute('aria-label',coord+' miss')}if(shots>=6&&shots<25)$('log').textContent+=' '+(shots<11?'Intelligence reliability under review.':shots<16?'Procurement audit initiated.':shots<21?'Congressional inquiry pending.':'WARNING: Appropriations nearly exhausted.');if(shots===25){finished=true;hits=0;$('hits').textContent='0';$('log').textContent='ALL APPROPRIATIONS EXPENDED / SYSTEM FAILURE IMMINENT';$('lab').classList.add('insolvent');crashTimer=setTimeout(()=>{$('log').textContent='SIMULATED TELEMETRY LOST / ACCOUNTING SYSTEM HALTED';$('failure-stage').textContent='CONNECTION LOST / DISPLAY RECOVERY REQUIRED';$('failure').showModal();},2400);}};$('board').append(b)}}
function toggle(open){$('game').hidden=!open;$('lab-intro').hidden=open;document.getElementById('lab').classList.toggle('playing',open);$('board-overlay').hidden=!open;$('radar-launch').classList.toggle('engaged',open);$('radar-launch').disabled=open;if(open)$('board').querySelector('button:not(:disabled)')?.focus({preventScroll:true});for(const id of ['launch','radar-launch'])$(id).setAttribute('aria-expanded',String(open));if(!open)$('radar-launch').focus({preventScroll:true});}
for(const id of ['launch','radar-launch'])$(id).onclick=()=>toggle($('game').hidden);$('close-game').onclick=()=>toggle(false);$('overlay-close').onclick=()=>toggle(false);$('reset').onclick=reset;$('surrender').onclick=()=>{if(finished)return;$('log').textContent=['Surrender denied. Please continue hostilities.','Surrender request forwarded to committee.','Committee requests additional funding.'][surrenders++%3]};$('restore').onclick=()=>location.reload();$('failure').addEventListener('cancel',e=>e.preventDefault());reset();
})();
