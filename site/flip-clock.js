const ZONE='America/New_York';
export function clockParts(date=new Date()){
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-US',{timeZone:ZONE,hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h12',timeZoneName:'short'}).formatToParts(date).map(p=>[p.type,p.value]));
 return {digits:parts.hour+parts.minute+parts.second,period:parts.dayPeriod,time:`${parts.hour}:${parts.minute}:${parts.second} ${parts.dayPeriod}`,date:new Intl.DateTimeFormat('en-US',{timeZone:ZONE,weekday:'short',month:'short',day:'numeric',year:'numeric'}).format(date),zone:`New York · ${parts.timeZoneName}`,iso:date.toISOString()};
}
export function mountClock(root){
 if(!root)return;const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 root.textContent='';const digits=[];
 for(let i=0;i<6;i++){
  if(i===2||i===4){const colon=document.createElement('span');colon.className='clock-colon';colon.textContent=':';colon.setAttribute('aria-hidden','true');root.append(colon);}
  const digit=document.createElement('span');digit.className='flip-digit';digit.setAttribute('aria-hidden','true');
  digit.innerHTML='<span class="digit-top"><span></span></span><span class="digit-bottom"><span></span></span><span class="digit-leaf leaf-old"><span></span></span><span class="digit-leaf leaf-new"><span></span></span>';
  digit.addEventListener('animationend',event=>{if(event.animationName!=='flip-in')return;digit.querySelector('.digit-bottom span').textContent=digit.dataset.next;digit.classList.remove('is-flipping');});root.append(digit);digits.push(digit);
 }
 const period=document.createElement('span');period.className='clock-period';period.setAttribute('aria-hidden','true');root.append(period);
 let previous='',timeout;
 function tick(){
  const now=new Date(),parts=clockParts(now);root.setAttribute('aria-label',`${parts.time}, ${parts.zone}`);period.textContent=parts.period;
  document.getElementById('clock-date').textContent=parts.date;document.getElementById('clock-date').dateTime=parts.iso;document.getElementById('clock-zone').textContent=parts.zone;
  digits.forEach((digit,i)=>{const next=parts.digits[i],old=previous[i]||next;if(previous[i]===next)return;digit.classList.remove('is-flipping');digit.querySelector('.digit-top span').textContent=next;digit.dataset.next=next;digit.querySelector('.digit-bottom span').textContent=previous&&!reduce.matches?old:next;digit.querySelector('.leaf-old span').textContent=old;digit.querySelector('.leaf-new span').textContent=next;if(previous&&!reduce.matches){void digit.offsetWidth;digit.classList.add('is-flipping');}});previous=parts.digits;
  clearTimeout(timeout);if(!document.hidden)timeout=setTimeout(tick,1000-Date.now()%1000+15);
 }
 document.addEventListener('visibilitychange',()=>{clearTimeout(timeout);if(!document.hidden)tick();});tick();
}
if(typeof document!=='undefined')mountClock(document.getElementById('local-time'));
