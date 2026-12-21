/* ==============================================================
   الرجوع بالإيماءة وتشغيل التطبيق

   المحتويات:
   1. زر وإيماءة الرجوع في الهاتف: تتصرف مثل سهم الرجوع تمامًا
   2. التشغيل: مستمعو الأحداث وبدء التطبيق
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
   2. التشغيل: مستمعو الأحداث وبدء التطبيق
   ============================================================== */

addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset.v)});
addEventListener('keydown',e=>{if(e.key==='Enter'){if(e.target.id==='msg')A.send();else if(e.target.matches('.mus,.days i,[data-a][tabindex]'))A[e.target.dataset.a](e.target.dataset.v)}});
addEventListener('input',e=>{if(e.target.id==='find')(cloudOn()?csuggest:suggest)(e.target.value);if(e.target.id==='puser'){const u=e.target.value.trim();$('#ucheck').textContent=!u?'':taken(u)?t('مستخدم مسبقًا','Already taken'):t('متاح','Available')}if(e.target.id==='q'){S[e.target.dataset.k]=+e.target.value;$('#qv').textContent=e.target.value}});
addEventListener('change',e=>{const {id,value}=e.target;
 if(['goal','days','level','fat','smm','lang','theme','time','before','rsec'].includes(id)){
  if(id==='days')S.days=+value;else if(id==='rsec'){const n=parseInt(value);if(n>=15&&n<=600)S.rest[S.goal]=n}else S[id]=value;
  save();render()}});
if("serviceWorker" in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register("sw.js").catch(()=>{});
initBack();
applyLook();render();splash();
