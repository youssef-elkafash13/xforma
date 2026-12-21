/* ==============================================================
   الأساسيات: الحالة والحفظ والمساعدات والشعار

   المحتويات:
   1. أساسيات التطبيق: دوال مساعدة، الحالة (S) والحفظ، اللغة والمظهر، التنبيه والاحتفال
   2. الشعار (X والراس) كرسم SVG
   ============================================================== */


/* ==============================================================
   1. أساسيات التطبيق: دوال مساعدة، الحالة (S) والحفظ، اللغة والمظهر، التنبيه والاحتفال
   ============================================================== */

const $=s=>document.querySelector(s);
const today=()=>new Date();
const key=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ago=n=>{const d=today();d.setDate(d.getDate()-n);return d};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rootTheme=document.documentElement.getAttribute('data-theme');

function fresh(){
 const logs={};for(let i=1;i<26;i++){const d=ago(i);if([0,1,3,4].includes(d.getDay()))logs[key(d)]={min:45+(i*7)%30,ex:5}}
 return{lang:'ar',theme:'system',in:false,onboard:false,name:'',user:'',age:22,weight:75,height:175,goal:'muscle',days:4,level:'beg',fat:'',smm:'',logs,frozen:[],rest:{},hidden:[],swaps:{},w:{},pr:{},
 meas:[{d:key(ago(30)),chest:96,waist:88,thigh:55,arm:32,shoulder:112},{d:key(ago(1)),chest:99,waist:84,thigh:57,arm:34,shoulder:115}],
 arch:[],priv:{strangers:false,streak:true,days:true,weight:false,meas:false,board:true},notif:false,time:'18:00',before:30,nightly:true,friends:['omar_fit','nour.lifts'],groups:[],chats:{'omar_fit':[[0,'هل نذهب إلى النادي اليوم؟']]}}
}
let S=fresh();
try{const s=JSON.parse(localStorage.getItem('xforma2'));if(s)S={...S,...s}}catch(e){}
const save=()=>{try{localStorage.setItem('xforma2',JSON.stringify(S))}catch(e){}try{if(window.Cloud&&Cloud.ready&&Cloud.user){S.points=points();S.streakNow=streak();Cloud.push(S)}}catch(e){}};
const t=(a,e)=>S.lang==='ar'?a:e;
const tr=p=>p[S.lang==='ar'?0:1];
function applyLook(){
 const h=document.documentElement;
 if(S.theme==='system'){rootTheme?h.setAttribute('data-theme',rootTheme):h.removeAttribute('data-theme')}else h.setAttribute('data-theme',S.theme);
 h.lang=S.lang;h.dir=S.lang==='ar'?'rtl':'ltr';
}
let toastT;
function toast(m){const e=$('#toast');e.textContent=m;e.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('show'),2600)}
function party(){for(let i=0;i<36;i++){const c=document.createElement('i');c.className='confetti';c.style.cssText=`left:${Math.random()*100}%;background:${['#7FD6B3','#FFAE8A','#1B6B52'][i%3]};animation-delay:${Math.random()*.5}s`;document.body.appendChild(c);setTimeout(()=>c.remove(),2600)}}

/* ==============================================================
   2. الشعار (X والراس) كرسم SVG
   ============================================================== */

/* logo */
const logo=(s,c,bg)=>{const A='M48 48L172 188',B='M172 48L48 188';return `<svg width="${s}" height="${s}" viewBox="0 0 220 220" aria-hidden="true"><g fill="none" stroke-linecap="round"><path class="a1" d="${A}" stroke="${c}" stroke-width="34"/><path class="a2" d="${B}" stroke="${c}" stroke-width="34"/><path class="a1" d="${A}" stroke="${bg}" stroke-width="22"/><path class="a2" d="${B}" stroke="${bg}" stroke-width="22"/></g><circle class="h" cx="110" cy="34" r="17" fill="none" stroke="#FFAE8A" stroke-width="7"/></svg>`}
