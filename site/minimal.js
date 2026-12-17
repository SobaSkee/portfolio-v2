import {emailConfig} from './email-config.js';
import {sendEmail} from './email-service.js';
const $=s=>document.querySelector(s),themeButton=$('#theme-toggle'),dialog=$('#contact-dialog');
function updateThemeButton(){const dark=document.documentElement.dataset.theme==='dark';if(themeButton){themeButton.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');themeButton.title=dark?'Switch to light mode':'Switch to dark mode';}document.querySelector('meta[name="theme-color"]').content=dark?'#15191f':'#ffffff';}
function setTheme(theme,persist=true){document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;if(persist)try{localStorage.setItem('stanley-theme',theme);}catch{}updateThemeButton();document.dispatchEvent(new CustomEvent('portfolio-themechange'));}
function toggleTheme(){setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark');}themeButton?.addEventListener('click',toggleTheme);document.addEventListener('portfolio-theme-toggle',toggleTheme);updateThemeButton();
let returnFocus;
function openContact(){if(!dialog||dialog.open)return;returnFocus=document.activeElement;dialog.showModal();dialog.querySelector('input[name="email"]').focus();}
document.addEventListener('portfolio-contact-open',openContact);
document.addEventListener('click',e=>{if(e.target.closest('[data-contact]'))openContact();const scroll=e.target.closest('[data-scroll]');if(scroll){const destination=document.getElementById(scroll.dataset.scroll);destination?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});const focus=destination?.querySelector('h2')||destination;if(focus){if(!focus.hasAttribute('tabindex'))focus.setAttribute('tabindex','-1');focus.focus({preventScroll:true});}}});
$('#close-contact')?.addEventListener('click',()=>dialog.close());dialog?.addEventListener('close',()=>returnFocus?.focus());dialog?.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
const form=$('#contact-form');let sending=false;
form?.addEventListener('submit',async e=>{e.preventDefault();if(sending||!form.reportValidity())return;const fields=Object.fromEntries(new FormData(form));if(fields.company_url)return;const status=$('#send-status'),button=$('#send-message');sending=true;button.disabled=true;button.textContent='Sending…';status.textContent='';status.className='';try{await sendEmail(fields,emailConfig);status.textContent='Sent! Talk soon.';status.className='is-success';form.reset();}catch(error){status.textContent=error.name==='TimeoutError'?'The request timed out. Your message is still here; please try again.':error.message;status.className='is-error';}finally{sending=false;button.disabled=false;button.textContent='Send';}});
let copyReset;
$('#copy-email')?.addEventListener('click',async()=>{const button=$('#copy-email'),status=$('#copy-status');try{await navigator.clipboard.writeText('stanleyke.jobs@gmail.com');clearTimeout(copyReset);button.classList.remove('is-copied');void button.offsetWidth;button.classList.add('is-copied');status.textContent='Copied.';copyReset=setTimeout(()=>{button.classList.remove('is-copied');button.removeAttribute('aria-label');},1800);}catch{status.textContent='Couldn’t copy. My email is stanleyke.jobs@gmail.com.';}});


function openLinkedProject(){const id=location.hash.slice(1);if(id.startsWith('project-')||id.endsWith('-details')){const entry=document.getElementById(id);if(entry?.tagName==='DETAILS'){entry.open=true;entry.querySelector('summary')?.focus({preventScroll:true});}}if(id==='contact')openContact();}
openLinkedProject();window.addEventListener('hashchange',openLinkedProject);
window.addEventListener('storage',e=>{if(e.key==='stanley-theme'){const theme=e.newValue==='light'||e.newValue==='dark'?e.newValue:'light';setTheme(theme,false);}});
