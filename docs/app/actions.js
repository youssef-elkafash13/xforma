/* ==============================================================
   الدخول ووضع التجربة وكل الأزرار

   المحتويات:
   1. الدخول: شاشة البداية، تسجيل الدخول والحساب، الأسئلة الأولى
   2. وضع التجربة (بدون Firebase): أصدقاء ومحادثات تجريبية وفلتر الألفاظ
   3. كل الأزرار: أي عنصر فيه data-a يستدعي دالة بنفس الاسم هنا
   ============================================================== */


/* ==============================================================
   1. الدخول: شاشة البداية، تسجيل الدخول والحساب، الأسئلة الأولى
   ============================================================== */

/* entry */
/* صوت نزول الراس: ارتطام قوي ثم ارتداد خفيف */
function thud(){try{const c=new(window.AudioContext||window.webkitAudioContext)();c.resume&&c.resume();
 const out=c.createDynamicsCompressor();out.connect(c.destination);
 const tone=(at,f0,f1,vol,len,type)=>{const o=c.createOscillator(),g=c.createGain(),t0=c.currentTime+at;o.type=type;o.frequency.setValueAtTime(f0,t0);o.frequency.exponentialRampToValueAtTime(f1,t0+len*.8);g.gain.setValueAtTime(vol,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+len);o.connect(g);g.connect(out);o.start(t0);o.stop(t0+len+.02)};
 tone(0,190,50,.95,.28,'sine');tone(0,640,180,.6,.14,'triangle');          /* الارتطام */
 tone(.34,170,60,.45,.2,'sine');tone(.34,520,200,.3,.1,'triangle')}catch(e){}}  /* الارتداد */
function splash(){
 const el=document.createElement('div');el.id='splash';el.className='overlay center';
 el.innerHTML=`<div style="direction:ltr">${logo(210,'#7FD6B3','#12362F')}<div class="n" style="font-size:50px;font-weight:300;letter-spacing:6px"><b style="color:#7FD6B3">X</b>FORMA</div><div class="n2">${t('متابعة التمارين والجيم','Workout & Gym Tracker')}</div><div class="b" style="margin-top:44px;font-weight:300;letter-spacing:2px">Designed by Youssef Kafash</div></div>`;
 $('#app').appendChild(el);
 const ready=prepare();                       /* نجهّز حالة الحساب أثناء الحركة */
 setTimeout(thud,880);
 setTimeout(()=>ready.then(()=>{step();el.style.opacity=0;setTimeout(()=>el.remove(),350)}),2100)}
const cloudOn=()=>!!(window.Cloud&&Cloud.ready);
const cloudWait=()=>window.cloudDone?Promise.resolve():new Promise(r=>{document.addEventListener('cloud-ready',r,{once:true});setTimeout(r,7000)});
function step(){if(S.in&&cloudOn())startCloud();if(!S.in)auth('login');else if(!S.onboard)ask(0);else{layer('');render(1)}}
/* يمسح بيانات التقدم فقط ويُبقي الحساب والإعدادات */
function wipe(){Object.assign(S,{logs:{},frozen:[],rlog:[],pr:{},w:{},hist:{},meas:[],swaps:{},hidden:[],rest:{},points:0,streakNow:0})}
/* تنظيف لمرة واحدة: بيانات تجريبية قديمة (أيام تمرين بخمسة تمارين وبنمط مدة ثابت) كانت تُنشأ في نسخ سابقة */
function cleanDemo(){if(S.clean1)return;S.clean1=1;const v=Object.values(S.logs||{}).filter(x=>x&&x.ex===5&&x.min>=45&&x.min<=74);if(v.length>=5||(Object.keys(S.logs||{}).length>=10&&v.length>=8)){wipe()}}
function mergeCustom(){(S.custom||[]).forEach(c=>{if(!EX.some(e=>e.id===c.id))EX.push(c)})}
function prepare(){return cloudWait().then(async()=>{if(cloudOn()){await Cloud.whenAuth();if(!Cloud.user)S.in=false;else{S.in=true;await syncIn()}}}).catch(()=>{})}
function next(){prepare().then(step)}
async function syncIn(){try{const p=await Cloud.profile();if(!p){return claimAsk()}S.name=p.name||S.name;S.user=p.username||S.user;const d=await Cloud.pull();if(d){S.clean1=0;Object.assign(S,d);S.onboard=true;cleanDemo();mergeCustom()}save()}catch(e){}}
function claimAsk(){return new Promise(res=>{sheet(`<h1>${t('أكمل بياناتك','Finish your profile')}</h1><input id="c_name" maxlength="30" placeholder="${t('الاسم','Name')}" aria-label="name"><input id="c_user" dir="ltr" maxlength="20" placeholder="${t('اسم المستخدم (حروف إنجليزية وأرقام)','username (a-z, 0-9, _ .)')}" aria-label="username"><button class="pri wide" id="c_go">${t('حفظ','Save')}</button>`);$('#c_go').onclick=async()=>{const n=$('#c_name').value.trim(),u=$('#c_user').value.trim().toLowerCase();if(rude(n)||rude(u))return toast(t('الاسم يحتوي على لفظ غير مسموح','That name isn’t allowed'));try{await Cloud.claimProfile({name:n,user:u,age:S.age});S.name=n;S.user=u;save();layer('');res()}catch(e){toast(cerr(e))}}})}
const cerr=e=>({'username-taken':t('اسم المستخدم هذا مستخدم بالفعل','That username is taken'),'bad-username':t('اسم المستخدم: من 3 إلى 20 حرفًا إنجليزيًا أو رقمًا','Username: 3 to 20 letters or digits'),'auth/email-already-in-use':t('هذا البريد مسجّل مسبقًا','Email already registered'),'auth/invalid-credential':t('البريد أو كلمة المرور غير صحيحة','Wrong email or password'),'auth/weak-password':t('كلمة المرور قصيرة (6 أحرف على الأقل)','Password too short (min 6)'),'auth/invalid-email':t('البريد الإلكتروني غير صحيح','Invalid email'),'auth/popup-blocked':t('تعذّر فتح نافذة جوجل','Google window was blocked'),'auth/network-request-failed':t('لا يوجد اتصال بالإنترنت','No internet connection')}[e&&e.code]||t('حدث خطأ، حاول مجددًا','Something went wrong, try again'));
function auth(mode){const nw=mode==='new';layer(`${logo(110,'var(--ink)','var(--bg)')}<h1>${nw?t('إنشاء حساب','Create account'):t('تسجيل الدخول','Log in')}</h1>${cloudOn()?`<div class="mut">${t('كلمة المرور خاصة بالتطبيق (6 أحرف على الأقل) وليست كلمة مرور جيميل.','App password (min 6 characters), not your Gmail password.')}</div>`:`<div class="mut">${t('نسخة تجريبية: لا تُرسل أي بيانات، فلا تكتب كلمة مرور حقيقية.','Prototype: nothing is sent. Don’t type a real password.')}</div>`}
<div style="width:100%">${nw?`<input id="a_name" placeholder="${t('الاسم','Name')}" aria-label="name"><input id="a_user" dir="ltr" placeholder="${t('اسم المستخدم','username')}" aria-label="username">`:''}<input id="a_mail" dir="ltr" placeholder="${t('البريد الإلكتروني','Email')}" aria-label="email"><input id="a_pass" type="password" autocomplete="off" placeholder="${t('كلمة مرور تجريبية','Demo password')}" aria-label="demo password">
<button class="pri wide" data-a="enter">${nw?t('إنشاء الحساب','Sign up'):t('تسجيل الدخول','Log in')}</button><button class="wide" data-a="gsign">${cloudOn()?t('المتابعة عبر جوجل','Continue with Google'):t('المتابعة عبر جوجل (تجريبي)','Continue with Google (demo)')}</button>
${nw?'':`<button class="wide" style="border:0" data-a="${cloudOn()?'forgot':'say'}" data-v="${t('في النسخة الحقيقية سيصلك رابط على البريد الإلكتروني','The real app will email you a reset link')}">${t('هل نسيت كلمة المرور؟','Forgot password?')}</button>`}
<button class="wide" style="border:0" data-a="auth" data-v="${nw?'login':'new'}">${nw?t('لدي حساب','I have an account'):t('مستخدم جديد؟ أنشئ حسابًا','New here? Sign up')}</button><button class="wide" style="border:0" data-a="lang">${t('English','العربية')}</button></div>`,'center enter')}
const Q=[['age',['كم عمرك؟','How old are you?'],13,90],['weight',['كم وزنك بالكيلوغرام؟','Your weight in kg?'],30,250],['height',['كم طولك بالسنتيمتر؟','Your height in cm?'],100,230]];
function ask(i){const [k,l,a,b]=Q[i];layer(`<div class="mut">${i+1} / 3</div><h1>${tr(l)}</h1><div class="big" id="qv" style="font-size:72px">${S[k]}</div><input id="q" type="range" min="${a}" max="${b}" value="${S[k]}" data-k="${k}" aria-label="${tr(l)}" style="direction:ltr;accent-color:var(--mintink)"><div class="row"><button data-a="qstep" data-v="-1">−</button><button data-a="qstep" data-v="1">+</button></div>${k==='age'?`<div class="mut">${t('أقل سن للتسجيل 13 سنة','Minimum age is 13')}</div>`:''}<button class="pri wide" data-a="qnext" data-v="${i}">${t('التالي','Next')}</button>`,'center enter')}

/* ==============================================================
   2. وضع التجربة (بدون Firebase): أصدقاء ومحادثات تجريبية وفلتر الألفاظ
   ============================================================== */

const BAD=['fuck','shit','bitch','كسم','شرموط','متناك','خول','عرص'];
const DIR=[];
const CLOSED=[];
const chatName=k=>k==='support'?'X Support':String(k).startsWith('g:')?(grp(k.slice(2))||{}).n||'':k;
const grp=id=>S.groups.find(g=>String(g.id)===String(id));
const taken=u=>DIR.includes(u.toLowerCase());
const dist=(a,b)=>{let d=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const q=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=q}}return d[b.length]};
const near=(a,b)=>b.includes(a)||(a.length>2&&[-1,0,1].some(k=>dist(a,b.slice(0,a.length+k))<=1));
function suggest(q){q=q.trim().toLowerCase().replace(/^@/,'');const l=q.length<2?[]:DIR.filter(u=>near(q,u)).slice(0,6);$('#sugg').innerHTML=l.map(u=>`<div class="card row">${avatar(u)}<b class="grow" dir="ltr">${u}</b>${S.friends.includes(u)?`<span class="mut">${t('صديق','Friend')}</span>`:`<button class="pri" data-a="addf" data-v="${u}">${t('إضافة','Add')}</button>`}<button data-a="msgu" data-v="${u}">${t('مراسلة','Message')}</button></div>`).join('')||`<div class="mut">${q.length<2?t('اكتب حرفين على الأقل','Type at least two letters'):t('لا يوجد مستخدم بهذا الاسم','No one found')}</div>`}
const rude=s=>{const x=s.toLowerCase().replace(/[\s._\-ـ]/g,'').replace(/(.)\1+/g,'$1');return BAD.some(b=>x.includes(b))};

/* ==============================================================
   3. كل الأزرار: أي عنصر فيه data-a يستدعي دالة بنفس الاسم هنا
   ============================================================== */

const A={
tab:v=>{tab=v;sub=null;stack=[];fab=false;render(1)},sub:v=>{go(v)},back:()=>{sub=stack.pop()||null;save();render(1)},
say:v=>toast(v),auth:v=>auth(v),lang:()=>{S.lang=S.lang==='ar'?'en':'ar';save();applyLook();auth('login')},
enter:async()=>{const n=$('#a_name'),u=$('#a_user');if((n&&rude(n.value))||(u&&rude(u.value)))return toast(t('الاسم يحتوي على لفظ غير مسموح','That name isn’t allowed'));
if(cloudOn()){const mail=$('#a_mail').value.trim(),pw=$('#a_pass').value;if(!mail||!pw)return toast(t('اكتب البريد وكلمة المرور','Enter email and password'));try{if(n){if(!n.value.trim()||!u.value.trim())return toast(t('اكتب الاسم واسم المستخدم','Enter name and username'));await Cloud.signUp(mail,pw,{name:n.value.trim(),user:u.value.trim(),age:S.age});S.name=n.value.trim();S.user=u.value.trim().toLowerCase()}else await Cloud.signIn(mail,pw);S.in=true;save();layer('');next()}catch(e){toast(cerr(e))}return}
if(u&&taken(u.value.trim()))return toast(t('اسم المستخدم هذا مستخدم بالفعل','That username is taken'));if(n)S.name=n.value.trim();if(u)S.user=u.value.trim().replace(/\W/g,'');S.in=true;save();next()},
qstep:v=>{const q=$('#q');q.value=+q.value+ +v;q.dispatchEvent(new Event('input',{bubbles:true}))},
qnext:v=>{if(+v<2)ask(+v+1);else{S.onboard=true;save();sheet(`<h1>${t('قبل أن تبدأ','Before you start')}</h1><div class="card">${t('النصائح والبرامج في XForma عامة وللتوعية. إن كان لديك مرض أو إصابة، أو في حالة الحمل، فاستشر الطبيب قبل التمرن. وتوقّف عند الشعور بألم حاد أو دوار.','XForma’s tips and programs are general guidance. If you have a medical condition, injury or are pregnant, ask a doctor first. Stop if you feel sharp pain or dizziness.')}</div><button class="pri wide" data-a="disc">${t('حسنًا، فهمت','Got it')}</button>`)}},
disc:()=>{layer('');render(1)},
export:()=>{const x=JSON.stringify({logs:S.logs,pr:S.pr,meas:S.meas},null,1);(navigator.clipboard?navigator.clipboard.writeText(x):Promise.reject()).then(()=>toast(t('تم نسخ بياناتك','Data copied')),()=>toast(t('النسخ غير متاح هنا','Copy unavailable')))},
freeze:()=>{if(freezes()<=0)return;missed().forEach(k=>S.frozen.push(k));(S.rlog=S.rlog||[]).push(key(today()));save();render();toast(t('تمت استعادة الستريك كاملًا','Whole streak restored'))},
wipeq:()=>sheet(`<h1>${t('هل أنت متأكد؟','Are you sure?')}</h1><div class="card">${t('سيتم حذف جميع بياناتك: سجل التمارين والأرقام القياسية والقياسات والستريك والنقاط. لا يمكن استعادتها بعد الحذف. حسابك وأصدقاؤك يبقون كما هم.','All your data will be deleted: workout log, records, measurements, streak and points. It cannot be recovered. Your account and friends stay.')}</div><button class="pri wide" style="background:#e5484d;color:#fff" data-a="wipego">${t('نعم، احذف جميع بياناتي','Yes, delete all my data')}</button><button class="wide" data-a="disc">${t('إلغاء','Cancel')}</button>`),
wipego:()=>{wipe();S.clean1=1;save();layer('');render(1);toast(t('بدأت من جديد','Fresh start'))},
day:v=>{const l=S.logs[v];toast(l?`${v}: ${l.min} ${t('دقيقة','min')}، ${l.ex} ${t('تمارين','exercises')}`:v+': '+t('لا يوجد تمرين','no workout'))},
logask:()=>sheet(`<h1>${t('كم مدة تمرينك؟','How long did you train?')}</h1><input id="mins" inputmode="numeric" value="60" aria-label="minutes"><button class="pri wide" data-a="log">${t('سجّل','Log it')}</button><button class="wide" data-a="close">${t('إلغاء','Cancel')}</button>`),
log:()=>{const m=Math.min(600,parseInt($('#mins').value)||0);if(!m)return toast(t('أدخل المدة بالدقائق','Enter minutes'));logDay(m,0);layer('');render(1)},
close:()=>layer(''),
start:()=>{const s=session();if(!s.ids.length)return toast(t('لا توجد تمارين','No exercises'));W={ids:s.ids,i:0,set:0,t0:Date.now()};if(navigator.wakeLock)navigator.wakeLock.request('screen').then(l=>lock=l).catch(()=>{});warmUp()},
warmdone:()=>workout(),
quit:()=>{closeW();render(1)},
step:v=>{const [k,s]=v.split('|');W[k]=Math.max(k==='reps'?1:0,Math.round((W[k]+ +s)*1000)/1000);const id=W.ids[W.i];S.w[id]={kg:W.kg,reps:W.reps};const e=$('#v_'+k);e.textContent=k==='kg'?wd(W.kg):W[k];e.animate([{transform:'scale(1.25)'},{transform:'none'}],220)},
set:()=>{const id=W.ids[W.i];S.w[id]={kg:W.kg,reps:W.reps};if(W.kg&&W.kg>(S.pr[id]||0)){if(S.pr[id]){party();toast(t('رقم قياسي جديد!','New record!'))}S.pr[id]=W.kg}if(W.kg){const h=(S.hist=S.hist||{})[id]=S.hist[id]||[],dk=key(today());if(h.length&&h[h.length-1][0]===dk)h[h.length-1][1]=Math.max(h[h.length-1][1],W.kg);else h.push([dk,W.kg]);if(h.length>40)h.shift()}save();W.set++;if(W.set<3)restUI(restSet(),t('استراحة بين المجموعات','Rest between sets'));else{W.set=0;W.i++;if(W.i<W.ids.length)restUI(Math.max(120,restSet()),t('استراحة قبل التمرين التالي','Rest before next exercise'));else finish()}},
skip:()=>{clearInterval(timer);workout()},
alt:()=>{const e=ex(W.ids[W.i]),l=EX.filter(x=>x.m===e.m&&x.id!==e.id);sheet(`<h1>${t('بديل لنفس العضلة','Same muscle, other ways')}</h1><div style="width:100%">${l.map(x=>`<button class="wide" data-a="swap" data-v="${x.id}">${tr(x.n)} · ${tr(eqN[x.eq])}</button>`).join('')}<button class="wide" data-a="drop">${t('إزالة هذا التمرين','Remove this exercise')}</button><button class="wide" data-a="skip">${t('رجوع','Back')}</button></div>`)},
swap:v=>{const old=W.ids[W.i],orig=Object.keys(S.swaps).find(k=>S.swaps[k]===old)||old;S.swaps[orig]=v;W.ids[W.i]=v;W.set=0;save();workout()},
drop:()=>{S.hidden.push(W.ids[W.i]);W.ids.splice(W.i,1);W.set=0;save();W.ids.length?workout():(closeW(),render(1))},
mus:v=>{selM=v;render();const z=$('#mcard');z.animate([{transform:'scale(.92)',opacity:.3},{transform:'none',opacity:1}],{duration:320,easing:'ease-out'})},
turn:v=>turn(+v),nerv:()=>{S.nerves=S.nerves===false;save();render()},eq:v=>{eqF=v;render()},meas:v=>{meas=v;render()},
firstm:()=>{const m={d:key(today())};for(const k of ['chest','waist','thigh','arm','shoulder']){const n=parseFloat($('#m_'+k).value);if(!(n>10&&n<250))return toast(t('أدخل كل القياسات بالسنتيمتر بأرقام صحيحة','Enter all measurements in cm'));m[k]=n}S.meas.push(m);save();render(1)},
addm:()=>{const n=parseFloat($('#mval').value);if(!(n>10&&n<250))return toast(t('أدخل رقمًا صحيحًا بالسنتيمتر','Enter a valid number in cm'));const l=S.meas[S.meas.length-1],k=key(today());if(l.d===k)l[meas]=n;else S.meas.push({...l,d:k,[meas]:n});save();render();toast(t('تم التسجيل','Saved'))},
addf:v=>{if(!S.friends.includes(v))S.friends.push(v);save();suggest($('#find').value);toast(t('تم قبول طلب الصداقة (تجريبي)','Request accepted (demo)'))},
msgu:v=>{if(!S.friends.includes(v)&&CLOSED.includes(v))return toast(t('هذا المستخدم لا يستقبل رسائل من غير أصدقائه','This user only accepts messages from friends'));A.chat(v)},
exo:v=>go('exo',v),minfo:v=>go('minfo',v),set_:v=>go('set',v),gopen:v=>go('group',v),arch:()=>{archOpen=!archOpen;render()},
opts:v=>sheet(`<h1>${esc(chatName(v))}</h1><button class="wide" data-a="toarch" data-v="${esc(v)}">${S.arch.includes(v)?t('إلغاء الأرشفة','Unarchive'):t('أرشفة','Archive')}</button><button class="wide" data-a="delc" data-v="${esc(v)}">${v.startsWith('g:')?t('حذف المجموعة','Delete group'):t('حذف المحادثة','Delete chat')}</button><button class="wide" data-a="close">${t('إلغاء','Cancel')}</button>`),
toarch:v=>{S.arch=S.arch.includes(v)?S.arch.filter(x=>x!==v):[...S.arch,v];save();layer('');render()},
delc:v=>{delete S.chats[v];if(v.startsWith('g:'))S.groups=S.groups.filter(g=>'g:'+g.id!==v);S.arch=S.arch.filter(x=>x!==v);save();layer('');render()},
friend:v=>go('friend',v),block:v=>{S.friends=S.friends.filter(f=>f!==v);S.groups.forEach(g=>{g.m=g.m.filter(f=>f!==v);g.mods=g.mods.filter(f=>f!==v)});sub=null;save();render(1);toast(t('تم الحظر','Blocked'))},
addg:()=>{const n=$('#gname').value.trim();if(!n||rude(n))return toast(t('أدخل اسمًا مناسبًا للمجموعة','Enter a suitable group name'));const m=[...document.querySelectorAll('.gpick:checked')].map(x=>x.value).slice(0,19);if(!m.length)return toast(t('اختر عضوًا واحدًا على الأقل','Pick at least one member'));S.groups.push({id:Date.now(),n,m,mods:[]});save();sub=null;stack=[];render(1)},
gm:v=>{const [i,f]=v.split('|'),g=grp(i);if(g.m.includes(f)){g.m=g.m.filter(x=>x!==f);g.mods=g.mods.filter(x=>x!==f)}else if(g.m.length<19)g.m.push(f);save();render()},
mod:v=>{const [i,f]=v.split('|'),g=grp(i);if(g.mods.includes(f))g.mods=g.mods.filter(x=>x!==f);else if(g.mods.length<2)g.mods.push(f);else toast(t('الحد الأقصى مشرفان اثنان','2 moderators max'));save();render()},
chat:v=>{chat=v;go('chat');$('#view').scrollTop=1e5},
send:()=>{const x=$('#msg').value.trim();if(!x)return;if(rude(x))return toast(t('الرسالة تحتوي على لفظ غير مسموح','That message isn’t allowed'));(S.chats[chat]=S.chats[chat]||[]).push([1,x]);save();render();$('#view').scrollTop=1e5},
savep:()=>{const n=$('#pname').value.trim(),u=$('#puser').value.trim().replace(/\W/g,'');if(rude(n)||rude(u))return toast(t('الاسم يحتوي على لفظ غير مسموح','That name isn’t allowed'));if(taken(u))return toast(t('اسم المستخدم هذا مستخدم بالفعل','That username is taken'));S.name=n;S.user=u;save();render();toast(t('تم الحفظ','Saved'))},
addcx:()=>{const n=$('#cx_n').value.trim();if(!n)return toast(t('اكتب اسم التمرين','Enter a name'));if(rude(n))return toast(t('الاسم يحتوي على لفظ غير مسموح','That name isn’t allowed'));const c={id:'cx'+Date.now().toString(36),m:$('#cx_m').value,eq:$('#cx_e').value,move:$('#cx_v').value,kg:0,n:[n,n]};(S.custom=S.custom||[]).push(c);EX.push(c);save();render();toast(t('تمت الإضافة','Added'))},
delcx:v=>{S.custom=S.custom.filter(c=>c.id!==v);const i=EX.findIndex(e=>e.id===v);if(i>=0)EX.splice(i,1);save();render()},
share:async()=>{const c=document.createElement('canvas');c.width=c.height=1080;const x=c.getContext('2d'),dk=(document.documentElement.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':''))==='dark';
 x.fillStyle=dk?'#050E24':'#12362F';x.fillRect(0,0,1080,1080);x.strokeStyle='#7FD6B3';x.lineWidth=14;x.lineCap='round';x.beginPath();x.moveTo(380,330);x.lineTo(700,690);x.moveTo(700,330);x.lineTo(380,690);x.stroke();x.strokeStyle='#FFAE8A';x.beginPath();x.arc(540,230,46,0,7);x.stroke();
 x.fillStyle='#fff';x.textAlign='center';x.font='800 64px Alexandria,sans-serif';x.fillText(S.name||S.user||'XForma',540,820);x.font='400 46px Alexandria,sans-serif';x.fillStyle='#7FD6B3';
 x.fillText(streak()+' '+t('يوم ستريك','day streak')+'  ·  '+Object.keys(S.logs).length+' '+t('يوم تمرين','workouts')+'  ·  '+points()+' '+t('نقطة','pts'),540,900);x.fillStyle='#fff';x.font='300 40px Outfit,sans-serif';x.fillText('XFORMA',540,1010);
 c.toBlob(async b=>{const f=new File([b],'XForma.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]}))return await navigator.share({files:[f]})}catch(e){return}const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='XForma.png';a.click();toast(t('تم حفظ الصورة','Image saved'))})},
flip:v=>{S[v]=!S[v];if(S[v]&&(v==='notif'||v==='nightly')&&window.Notif)Notif.ask().then(ok=>{if(!ok&&Notif.P())toast(t('فعّل إذن الإشعارات من إعدادات الهاتف','Allow notifications in phone settings'));Notif.sync()});save();render()},priv:v=>{S.priv[v]=!S.priv[v];save();render()},
gsign:async()=>{if(!cloudOn()){S.in=true;save();return next()}try{await Cloud.google();S.in=true;save();layer('');next()}catch(e){toast(cerr(e))}},
forgot:async()=>{const m=($('#a_mail')||{}).value;if(!m||!m.trim())return toast(t('اكتب بريدك أولًا','Enter your email first'));try{await Cloud.reset(m.trim());toast(t('أرسلنا رابط الاستعادة إلى بريدك','Reset link sent'))}catch(e){toast(cerr(e))}},
logout:()=>{if(cloudOn())Cloud.signOut();S.in=false;tab='home';save();auth('login')},
resetq:()=>sheet(`<h1>${t('هل أنت متأكد؟','Are you sure?')}</h1><div class="card">${t('سيتم مسح جميع بيانات هذا الجهاز وتسجيل خروجك. لا يمكن استعادة ما لم يكن محفوظًا في حسابك.','All data on this device will be cleared and you will be logged out. Anything not saved to your account cannot be recovered.')}</div><button class="pri wide" style="background:#e5484d;color:#fff" data-a="reset">${t('نعم، امسح','Yes, clear')}</button><button class="wide" data-a="disc">${t('إلغاء','Cancel')}</button>`),
reset:()=>{layer('');const l=S.lang;S=fresh();S.lang=l;save();tab='home';sub=null;auth('login')}
};
