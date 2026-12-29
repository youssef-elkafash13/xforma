/* ==============================================================
   الرجوع بالإيماءة وتشغيل التطبيق

   المحتويات:
   1. زر وإيماءة الرجوع في الهاتف: تتصرف مثل سهم الرجوع تمامًا
   2. الإشعارات المحلية (تعمل في تطبيق الأندرويد)
   3. التشغيل: مستمعو الأحداث وبدء التطبيق
   ============================================================== */


/* ==============================================================
   1. زر وإيماءة الرجوع في الهاتف: تتصرف مثل سهم الرجوع تمامًا
   ============================================================== */

const exitApp=()=>{const P=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;if(P&&P.exitApp)P.exitApp();else history.back()};
let exitArmed=0;

/* يرجع خطوة واحدة داخل التطبيق؛ يعيد true إذا تعامل مع الضغطة، وfalse إذا كنا في الصفحة الرئيسية */
function navBack(){
 if($('#splash'))return true;                         /* أثناء شاشة البداية: لا شيء */
 if(!S.in)return false;                               /* شاشة تسجيل الدخول: نعتبرها الجذر */
 const lay=$('#layer');
 if(lay&&lay.firstChild){
  if(lay.querySelector('[data-a="qstep"],[data-a="qnext"],[data-a="disc"]'))return true;  /* الأسئلة الأولى والتنبيه الطبي: لا تُغلق بالرجوع */
  const b=lay.querySelector('[data-a="quit"],[data-a="close"],[data-a="skip"]');
  if(b)b.click();else layer('');
  return true}
 if(sub){A.back();return true}
 if(tab!=='home'){A.tab('home');return true}
 return false}

/* في الصفحة الرئيسية: الضغطة الأولى تنبّه، والثانية خلال ثانيتين تخرج */
function onBack(){
 if(navBack())return;
 if(exitArmed>Date.now())return exitApp();
 exitArmed=Date.now()+2000;toast(t('اضغط رجوع مرة أخرى للخروج','Press back again to exit'))}

function initBack(){
 const app=window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.App;
 if(app&&app.addListener){app.addListener('backButton',onBack);return}          /* تطبيق أندرويد */
 history.replaceState({xf:0},'');history.pushState({xf:1},'');                  /* المتصفح: نبقي خطوة حارسة في السجل */
 addEventListener('popstate',()=>{
  if(navBack()){history.pushState({xf:1},'');return}
  if(exitArmed>Date.now()){history.back();return}
  exitArmed=Date.now()+2000;toast(t('اضغط رجوع مرة أخرى للخروج','Press back again to exit'));history.pushState({xf:1},'')})}

/* ==============================================================
   2. الإشعارات المحلية (تعمل في تطبيق الأندرويد)
   ============================================================== */

/* تذكير التمرين: أسبوعي في أيام التمرين قبل الموعد بالمدة المختارة.
   تذكير المساء: لسبعة أيام قادمة، ويُستبعد اليوم إن سُجّل فيه تمرين؛ وتُعاد الجدولة مع كل حفظ. */
const Notif=window.Notif={
 P:()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.LocalNotifications,
 ok:false,timer:0,
 async ask(){const P=Notif.P();if(!P)return false;try{let r=await P.checkPermissions();if(r.display!=='granted')r=await P.requestPermissions();Notif.ok=r.display==='granted'}catch(e){Notif.ok=false}return Notif.ok},
 sync(){clearTimeout(Notif.timer);Notif.timer=setTimeout(Notif.run,800)},
 async run(){const P=Notif.P();if(!P)return;
  try{const pend=await P.getPending();if(pend.notifications.length)await P.cancel({notifications:pend.notifications.map(n=>({id:n.id}))});
   if(!S.in||!(S.notif||S.nightly))return;
   if(!Notif.ok&&!(await Notif.ask()))return;
   const L=[],ar=S.lang==='ar',days=WD[S.days]||[];
   if(S.notif){const[h,m]=(S.time||'18:00').split(':').map(Number);let mins=h*60+m-(+S.before||30);if(mins<0)mins+=1440;
    days.forEach(d=>L.push({id:100+d,title:'XForma',body:ar?'تمرينك بعد '+(S.before==60?'ساعة':'نصف ساعة')+'. استعد لتمرين اليوم.':'Workout in '+(S.before==60?'1 hour':'30 minutes')+'. Get ready.',schedule:{on:{weekday:d+1,hour:Math.floor(mins/60)%24,minute:mins%60},allowWhileIdle:true}}))}
   if(S.nightly){const now=new Date();for(let i=0;i<7;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()+i,21,0,0);
    if(d<=now||!days.includes(d.getDay())||S.logs[key(d)])continue;
    L.push({id:200+i,title:'XForma',body:ar?'لم تسجّل تمرينًا اليوم. لا يزال هناك وقت.':'No workout logged today. There is still time.',schedule:{at:d,allowWhileIdle:true}})}}
   if(L.length)await P.schedule({notifications:L})}catch(e){}}
};

/* ==============================================================
   2ب. التنبيه بوجود تحديث (في تطبيق الأندرويد فقط)
   ============================================================== */

/* رقم النسخة يُكتب وقت البناء في ver.js، ويحمل الإصدار المنشور الرقم نفسه في وصفه */
async function checkUpdate(){
 try{if(!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform())||!window.APP_VER)return;
  const r=await fetch('https://api.github.com/repos/youssef-elkafash13/xforma/releases/tags/latest');if(!r.ok)return;
  const j=await r.json(),m=/ver:(\d+)/.exec(j.body||'');if(!m)return;const v=+m[1];
  if(v<=window.APP_VER||localStorage.getItem('xf_skip')==v||!S.in||$('#splash')||$('#layer').firstChild)return;
  sheet(`<h1>${t('يتوفر تحديث جديد','A new update is available')}</h1><div class="card">${t('نسخة أحدث من XForma جاهزة للتحميل.','A newer version of XForma is ready to download.')}</div><a class="pri wide" style="display:block;text-align:center;text-decoration:none;padding:14px;border-radius:14px" href="https://youssef-elkafash13.github.io/xforma/" target="_blank" rel="noopener">${t('تحديث','Update')}</a><button class="wide" data-a="skipupd" data-v="${v}">${t('لاحقًا','Later')}</button>`)}catch(e){}}
A.skipupd=v=>{try{localStorage.setItem('xf_skip',v)}catch(e){}layer('')};

/* ==============================================================
   3. التشغيل: مستمعو الأحداث وبدء التطبيق
   ============================================================== */

addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset.v)});
addEventListener('keydown',e=>{if(e.key==='Enter'){if(e.target.id==='msg')A.send();else if(e.target.matches('.mus,.days i,[data-a][tabindex]'))A[e.target.dataset.a](e.target.dataset.v)}});
addEventListener('input',e=>{if(e.target.id==='find')(cloudOn()?csuggest:suggest)(e.target.value);if(e.target.id==='puser'){const u=e.target.value.trim();$('#ucheck').textContent=!u?'':taken(u)?t('مستخدم مسبقًا','Already taken'):t('متاح','Available')}if(e.target.id==='q'){S[e.target.dataset.k]=+e.target.value;$('#qv').textContent=e.target.value}});
addEventListener('change',e=>{const {id,value}=e.target;
 if(['goal','days','level','fat','smm','lang','theme','time','before','rsec','unit','csex','cact'].includes(id)){
  if(id==='days')S.days=+value;else if(id==='rsec'){const n=parseInt(value);if(n>=15&&n<=600)S.rest[S.goal]=n}else S[id]=value;
  save();render()}});
if("serviceWorker" in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(()=>{});
cleanDemo();mergeCustom();initBack();
applyLook();splash();
setTimeout(Notif.sync,6000);setTimeout(checkUpdate,9000);
