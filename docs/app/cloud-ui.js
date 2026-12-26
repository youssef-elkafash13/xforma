/* ==============================================================
   الأصدقاء والمحادثات والترتيب (Firebase)

   المحتويات:
   1. شاشات الأصدقاء والمحادثات والترتيب الحقيقية المربوطة بـ Firebase
   ============================================================== */


/* ==============================================================
   1. شاشات الأصدقاء والمحادثات والترتيب الحقيقية المربوطة بـ Firebase
   ============================================================== */

/* ===== شاشات Firebase الحقيقية (تعمل فقط عند ربط Firebase) ===== */
const CS={chats:[],fr:[],users:{},msgs:[],unsub:[],unsubChat:null,started:false,rank:null};
const myId=()=>Cloud.user&&Cloud.user.uid;
const otherOf=c=>c.members.find(m=>m!==myId());
const uname=id=>{const u=CS.users[id]||{};return u.name||u.username||'…'};
const friendIds=()=>CS.fr.filter(f=>f.status==='accepted').map(f=>f.members.find(m=>m!==myId()));
const frOf=id=>CS.fr.find(f=>f.members.includes(id));
const ctitle=c=>c.type==='dm'?uname(otherOf(c)):c.type==='support'?'X Support':c.name;
const getChat=id=>CS.chats.find(c=>c.id===id);
async function need(ids){let ch=false;for(const id of [...new Set(ids)]){if(id&&!CS.users[id]){CS.users[id]={};try{const d=await Cloud.userDoc(id);if(d){CS.users[id]=d;ch=true}}catch(e){}}}if(ch)soft()}
function soft(){if(!S.in)return;if((tab==='social'&&!sub)||(sub&&['new','group','friend'].includes(sub.k))){const y=$('#view').scrollTop;render();$('#view').scrollTop=y}else if(sub&&sub.k==='chat')paintMsgs()}
function startCloud(){if(CS.started)return;CS.started=true;
 CS.unsub.push(Cloud.chats(l=>{CS.chats=l.sort((a,b)=>(b.updatedAt||0)-(a.updatedAt||0));need(l.filter(c=>c.type==='dm').map(otherOf));soft()}));
 CS.unsub.push(Cloud.friendships(l=>{CS.fr=l;need(l.map(f=>f.members.find(m=>m!==myId())));soft()}))}
function stopChat(){if(CS.unsubChat){CS.unsubChat();CS.unsubChat=null}}
function stopCloud(){stopChat();CS.unsub.forEach(f=>f&&f());CS.unsub=[];CS.chats=[];CS.fr=[];CS.users={};CS.started=false}
function paintMsgs(){const el=$('#msgs');if(!el)return;const c=getChat(chat),grp=c&&c.type==='group';need(CS.msgs.map(m=>m.from));
 el.innerHTML=CS.msgs.map(m=>{const mine=m.from===myId();return `<div class="bub ${mine?'me':''}">${!mine&&grp?`<div class="mut" style="font-size:11px">${esc(uname(m.from))}</div>`:''}${esc(m.text)}<div><button data-a="${mine?'delm':'repm'}" data-v="${m.id}" style="border:0;min-height:24px;padding:0 4px;font-size:11px;color:inherit;opacity:.7">${mine?t('حذف','Delete'):t('إبلاغ','Report')}</button></div></div>`}).join('')||`<div class="mut">${t('ابدأ المحادثة بأول رسالة.','Send the first message.')}</div>`;
 const v=$('#view');v.scrollTop=v.scrollHeight}
const crow=c=>`<div class="card row">${avatar(ctitle(c))}<div class="grow" data-a="chat" data-v="${esc(c.id)}" tabindex="0" role="button"><b>${esc(ctitle(c))}</b><div class="mut">${esc(c.last||(c.type==='group'?t('مجموعة جديدة','New group'):''))}</div></div><button data-a="opts" data-v="${esc(c.id)}" aria-label="${t('خيارات','Options')}">⋯</button></div>`;
const CV={
social(){const inc=CS.fr.filter(f=>f.status==='pending'&&f.requester!==myId()),out=CS.fr.filter(f=>f.status==='pending'&&f.requester===myId());
 const act=CS.chats.filter(c=>!S.arch.includes(c.id)),ar=CS.chats.filter(c=>S.arch.includes(c.id));
 return `<div class="row"><h1 class="grow">${t('المحادثات','Chats')}</h1><button data-a="sub" data-v="find" aria-label="${t('إضافة صديق','Add friend')}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="8" r="4"/><path d="M3 20c1-7 13-7 14 0M19 7v6M16 10h6"/></svg></button></div>
${inc.map(f=>{const o=f.members.find(m=>m!==myId());return `<div class="card row">${avatar(uname(o))}<div class="grow"><b>${esc(uname(o))}</b><div class="mut">${t('يريد أن يصبح صديقك','Wants to be your friend')}</div></div><button class="pri" data-a="accf" data-v="${o}">${t('قبول','Accept')}</button><button data-a="rejf" data-v="${o}">${t('رفض','Decline')}</button></div>`}).join('')}
${out.length?`<div class="mut">${t('طلبات مرسلة بانتظار القبول','Sent requests')}: ${out.map(f=>esc(uname(f.members.find(m=>m!==myId())))).join('، ')}</div>`:''}
${act.map(crow).join('')||`<div class="card mut">${t('لا توجد محادثات بعد. اضغط زر المحادثة في أسفل اليسار.','No chats yet. Tap the chat button at the bottom left.')}</div>`}
${ar.length?`<button class="wide" data-a="arch">${t('الأرشيف','Archived')} (${ar.length})</button>${archOpen?ar.map(crow).join(''):''}`:''}<div style="height:80px"></div>`},
new(){const ids=friendIds();return head(t('محادثة جديدة','New chat'))+`<button class="wide" data-a="sub" data-v="newg">${t('+ مجموعة جديدة','+ New group')}</button><button class="wide" data-a="sub" data-v="find">${t('+ إضافة صديق','+ Add friend')}</button><h2>${t('أصدقاؤك','Your friends')}</h2>${ids.map(id=>`<div class="card row">${avatar(uname(id))}<b class="grow" data-a="openu" data-v="${id}" tabindex="0" role="button">${esc(uname(id))}</b><button data-a="friend" data-v="${id}">${t('الملف الشخصي','Profile')}</button></div>`).join('')||`<div class="card mut">${t('لا يوجد أصدقاء بعد. ابحث عن صديق باسم المستخدم.','No friends yet. Search by username.')}</div>`}`},
newg(){return head(t('مجموعة جديدة','New group'))+`<input id="gname" maxlength="30" placeholder="${t('اسم المجموعة','Group name')}" aria-label="group name"><h2>${t('اختر الأعضاء','Pick members')}</h2>${friendIds().map(id=>`<label class="card row"><input type="checkbox" class="gpick" value="${id}" style="width:22px;margin:0"><span>${esc(uname(id))}</span></label>`).join('')||`<div class="card mut">${t('أضف أصدقاء أولًا.','Add friends first.')}</div>`}<button class="pri wide" data-a="addg">${t('إنشاء المجموعة','Create group')}</button>`},
find(){return head(t('إضافة صديق','Add friend'))+`<input id="find" dir="ltr" autocomplete="off" placeholder="username" aria-label="${t('ابحث باسم المستخدم','Search by username')}"><div id="sugg"><div class="mut">${t('اكتب أول حرفين من اسم المستخدم.','Type the first two letters of the username.')}</div></div>`},
chat(){const c=getChat(chat);if(!c)return head('')+`<div class="mut">${t('جارٍ التحميل…','Loading…')}</div>`;
 return head(esc(ctitle(c)))+(c.type==='group'?`<button class="wide" data-a="gopen" data-v="${esc(c.id)}">${t('أعضاء المجموعة','Group members')} (${c.members.length}/20)</button>`:'')+`<div id="msgs"></div><div class="row" style="margin-top:12px"><input id="msg" maxlength="500" placeholder="${t('اكتب رسالة','Message')}" aria-label="message"><button class="pri" data-a="send">${t('إرسال','Send')}</button></div>`},
group(){const c=getChat(sub.v);if(!c)return head('');const adm=c.admin===myId();
 const frs=friendIds().filter(id=>!c.members.includes(id));
 return head(esc(c.name))+`<div class="mut">${c.members.length}/20 · ${adm?t('أنت المدير، ويمكنك تعيين مشرفين اثنين','You are the admin; up to 2 moderators'):t('أنت عضو','You are a member')}</div>
${c.members.map(id=>`<div class="card row"><span class="grow"><b>${id===myId()?t('أنت','You'):esc(uname(id))}</b> ${id===c.admin?`<span class="mut">${t('المدير','Admin')}</span>`:c.mods.includes(id)?`<span class="mut">${t('مشرف','Mod')}</span>`:''}</span>${adm&&id!==myId()?`<button data-a="mod" data-v="${c.id}|${id}" class="${c.mods.includes(id)?'on':''}">${t('مشرف','Mod')}</button><button data-a="gm" data-v="${c.id}|${id}">${t('إزالة','Remove')}</button>`:''}</div>`).join('')}
${adm?frs.map(id=>`<div class="card row"><span class="grow">${esc(uname(id))}</span><button data-a="gm" data-v="${c.id}|${id}">${t('إضافة','Add')}</button></div>`).join(''):''}
${!adm?`<button class="wide" data-a="leave" data-v="${c.id}">${t('مغادرة المجموعة','Leave group')}</button>`:''}`},
friend(){const id=sub.v,u=CS.users[id]||{},f=frOf(id),days=f&&f.since?Math.max(1,Math.round((Date.now()-f.since)/864e5)):0;
 return head(esc(uname(id)))+`<div class="card center" style="display:flex;flex-direction:column">${avatar(uname(id))}<b>${esc(uname(id))}</b><div class="mut" dir="ltr">@${esc(u.username||'')}</div></div>
<div class="card" style="text-align:center">${t('أصدقاء منذ','Friends for')} <b>${days} ${t('يوم','days')}</b></div>
<div class="card row"><div class="grow" style="text-align:center"><div class="big">${points()}</div>${t('نقاطك','You')}</div><div class="grow" style="text-align:center"><div class="big">${u.points||0}</div>${esc(uname(id))}</div></div>
${u.showStreak?`<div class="card">${t('الستريك','Streak')}: <b>${u.streak||0}</b></div>`:''}${u.showDays?`<div class="card">${t('أيام التمرين','Training days')}: <b>${u.trainDays||0}</b></div>`:''}
<div class="row" style="margin-top:12px"><button data-a="repu" data-v="${id}">${t('إبلاغ','Report')}</button><button data-a="rmf" data-v="${id}">${t('إلغاء الصداقة','Unfriend')}</button></div>`},
rank(){setTimeout(loadRank,0);return head(t('أعلى 10','Top 10'))+`<div class="mut">${t('النقاط من أيام التمرين وسلسلة الستريك.','Points come from training days and streak.')}</div><div id="rk"><div class="mut">${t('جارٍ التحميل…','Loading…')}</div></div>`}};
async function loadRank(){const el=$('#rk');if(!el)return;try{const top=await Cloud.top10();let r=null;if(S.priv.board)r=await Cloud.myRank(points());
 const b=r===null?t('ظهورك في الترتيب مقفول من إعدادات الخصوصية','Hidden by your privacy settings'):r<=10?'':r<100?String(r):r<500?'100+':r<1000?'500+':'1000+';
 const e2=$('#rk');if(!e2)return;
 e2.innerHTML=top.map((u,i)=>`<div class="card row"><b class="big" style="font-size:24px;width:36px">${i+1}</b>${avatar(u.name||u.username)}<span class="grow" dir="ltr">${esc(u.username||u.name||'')}</span><b>${u.points||0}</b></div>`).join('')||`<div class="card mut">${t('لا توجد بيانات بعد.','No data yet.')}</div>`
 +(b?`<div class="card on row"><b class="grow">${t('ترتيبك','Your rank')}</b><b class="big" style="font-size:24px">${b}</b></div>`:'')}catch(e){const e2=$('#rk');if(e2)e2.innerHTML=`<div class="card mut">${t('تعذّر تحميل الترتيب.','Could not load the ranking.')}</div>`}}
for(const k of Object.keys(CV)){const d=V[k];V[k]=()=>cloudOn()?CV[k]():d()}

let ft;const sugHint=()=>t('اكتب حرفين على الأقل','Type at least two letters');
function csuggest(q){clearTimeout(ft);q=q.trim().toLowerCase().replace(/^@/,'');const el=$('#sugg');if(q.length<2){el.innerHTML=`<div class="mut">${sugHint()}</div>`;return}
 ft=setTimeout(async()=>{try{const l=await Cloud.search(q),e2=$('#sugg');if(!e2)return;
  e2.innerHTML=l.map(u=>{const f=frOf(u.uid);return `<div class="card row">${avatar(u.name||u.username)}<div class="grow"><b>${esc(u.name||u.username)}</b><div class="mut" dir="ltr">@${esc(u.username)}</div></div>${f?`<span class="mut">${f.status==='accepted'?t('صديق','Friend'):t('بانتظار القبول','Pending')}</span>`:`<button class="pri" data-a="addf" data-v="${u.uid}">${t('إضافة','Add')}</button>`}<button data-a="openu" data-v="${u.uid}">${t('مراسلة','Message')}</button></div>`}).join('')||`<div class="mut">${t('لا يوجد مستخدم بهذا الاسم','No user with this name')}</div>`}catch(e){const e2=$('#sugg');if(e2)e2.innerHTML=`<div class="mut">${cerr(e)}</div>`}},300)}

const AD={...A};
Object.assign(A,{
 chat:v=>{if(!cloudOn())return AD.chat(v);
  if(v==='support'){const ad=Cloud.adminUid;if(!ad||String(ad).startsWith('PASTE'))return toast(t('خدمة الدعم غير مفعّلة بعد','Support is not set up yet'));return Cloud.openSupport(ad).then(id=>A.chat(id)).catch(e=>toast(cerr(e)))}
  stopChat();chat=v;CS.msgs=[];CS.unsubChat=Cloud.messages(v,l=>{CS.msgs=l;paintMsgs()});go('chat');setTimeout(paintMsgs,0)},
 openu:v=>{Cloud.openDM(v).then(id=>A.chat(id)).catch(e=>toast(cerr(e)))},
 send:()=>{if(!cloudOn())return AD.send();const i=$('#msg'),x=i.value.trim();if(!x)return;if(rude(x))return toast(t('الرسالة تحتوي على لفظ غير مسموح','That message isn’t allowed'));i.value='';Cloud.send(chat,x).catch(()=>{i.value=x;toast(t('تعذّر الإرسال. قد لا يستقبل هذا المستخدم رسائل من غير أصدقائه.','Could not send. This user may only accept messages from friends.'))})},
 delm:v=>{Cloud.deleteMessage(chat,v).catch(e=>toast(cerr(e)))},
 repm:v=>{Cloud.report(chat,v,'message').then(()=>toast(t('تم الإبلاغ، شكرًا لك','Reported, thank you'))).catch(e=>toast(cerr(e)))},
 repu:v=>{Cloud.report('user:'+v,'','user').then(()=>toast(t('تم الإبلاغ، شكرًا لك','Reported, thank you'))).catch(e=>toast(cerr(e)))},
 addf:v=>{if(!cloudOn())return AD.addf(v);if(frOf(v))return toast(t('الطلب موجود بالفعل','Already requested'));Cloud.addFriend(v).then(()=>{toast(t('تم إرسال طلب الصداقة','Friend request sent'));const q=$('#find');if(q)csuggest(q.value)}).catch(e=>toast(cerr(e)))},
 accf:v=>{Cloud.acceptFriend(v).then(()=>toast(t('تم قبول الطلب','Request accepted'))).catch(e=>toast(cerr(e)))},
 rejf:v=>{Cloud.removeFriend(v).catch(e=>toast(cerr(e)))},
 rmf:v=>{Cloud.removeFriend(v).then(()=>{sub=null;stack=[];render(1);toast(t('تم إلغاء الصداقة','Unfriended'))}).catch(e=>toast(cerr(e)))},
 addg:()=>{if(!cloudOn())return AD.addg();const n=$('#gname').value.trim();if(!n||rude(n))return toast(t('أدخل اسمًا مناسبًا للمجموعة','Enter a suitable group name'));const m=[...document.querySelectorAll('.gpick:checked')].map(x=>x.value).slice(0,19);if(!m.length)return toast(t('اختر عضوًا واحدًا على الأقل','Pick at least one member'));Cloud.createGroup(n,m).then(()=>{sub=null;stack=[];render(1)}).catch(e=>toast(cerr(e)))},
 gm:v=>{if(!cloudOn())return AD.gm(v);const [id,u]=v.split('|'),c=getChat(id);if(!c)return;let m=c.members.includes(u)?c.members.filter(x=>x!==u):c.members.length<20?[...c.members,u]:c.members;Cloud.updateChat(id,{members:m,mods:c.mods.filter(x=>m.includes(x))}).catch(e=>toast(cerr(e)))},
 mod:v=>{if(!cloudOn())return AD.mod(v);const [id,u]=v.split('|'),c=getChat(id);if(!c)return;let m=c.mods.includes(u)?c.mods.filter(x=>x!==u):c.mods.length<2?[...c.mods,u]:null;if(!m)return toast(t('الحد الأقصى مشرفان اثنان','2 moderators max'));Cloud.updateChat(id,{mods:m}).catch(e=>toast(cerr(e)))},
 leave:v=>{const c=getChat(v);if(!c)return;Cloud.updateChat(v,{members:c.members.filter(x=>x!==myId())}).then(()=>{sub=null;stack=[];stopChat();render(1)}).catch(e=>toast(cerr(e)))},
 opts:v=>{if(!cloudOn())return AD.opts(v);const c=getChat(v);sheet(`<h1>${esc(c?ctitle(c):'')}</h1><button class="wide" data-a="toarch" data-v="${esc(v)}">${S.arch.includes(v)?t('إلغاء الأرشفة','Unarchive'):t('أرشفة','Archive')}</button>${c&&c.type==='group'&&c.admin===myId()?`<button class="wide" data-a="delc" data-v="${esc(v)}">${t('حذف المجموعة','Delete group')}</button>`:''}<button class="wide" data-a="close">${t('إلغاء','Cancel')}</button>`)},
 delc:v=>{if(!cloudOn())return AD.delc(v);Cloud.deleteChat(v).then(()=>{layer('');S.arch=S.arch.filter(x=>x!==v);save()}).catch(e=>toast(cerr(e)))},
 friend:v=>{go('friend',v);need([v])},
 back:v=>{stopChat();AD.back(v)},tab:v=>{stopChat();AD.tab(v)},
 logout:()=>{stopChat();stopCloud();AD.logout()}
});


/* ==============================================================
   2. حذف الحساب ولوحة البلاغات للأدمن
   ============================================================== */
async function loadReports(){const el=$('#rep');if(!el)return;
 try{const l=await Cloud.reports();
  if(!l.length){el.innerHTML=`<div class="card mut">${t('لا توجد بلاغات.','No reports.')}</div>`;return}
  const rows=await Promise.all(l.map(async r=>{let m=null;try{m=await Cloud.reportMessage(r)}catch(e){}
   const who=r.chatId.startsWith('user:')?r.chatId.slice(5):(m&&m.from)||'';
   return `<div class="card"><div class="mut" style="font-size:12px">${new Date(r.at).toLocaleString()}</div>
    <div>${r.chatId.startsWith('user:')?t('بلاغ عن مستخدم','User report'):m?esc(m.text):t('الرسالة محذوفة','Message already removed')}</div>
    <div class="mut" dir="ltr" style="font-size:11px">${esc(who)}</div>
    <div class="row" style="flex-wrap:wrap;gap:6px;margin-top:8px">
    ${m?`<button data-a="rdel" data-v="${esc(r.id)}|${esc(r.chatId)}|${esc(r.messageId)}">${t('حذف الرسالة','Delete message')}</button>`:''}
    ${who?`<button data-a="rban" data-v="${esc(who)}|${esc(r.id)}">${t('حظر المستخدم','Ban user')}</button>`:''}
    <button data-a="rok" data-v="${esc(r.id)}">${t('تجاهل','Dismiss')}</button></div></div>`}));
  el.innerHTML=rows.join('')}catch(e){el.innerHTML=`<div class="card mut">${t('تعذّر تحميل البلاغات.','Could not load reports.')}</div>`}}
Object.assign(A,{
 rok:v=>Cloud.dismissReport(v).then(loadReports).catch(e=>toast(cerr(e))),
 rdel:v=>{const [r,c,m]=v.split('|');Cloud.adminDeleteMessage(c,m).then(()=>Cloud.dismissReport(r)).then(loadReports).catch(e=>toast(cerr(e)))},
 rban:v=>{const [u,r]=v.split('|');Cloud.ban(u).then(()=>Cloud.dismissReport(r)).then(()=>{toast(t('تم الحظر','Banned'));loadReports()}).catch(e=>toast(cerr(e)))},
 delacc:()=>{const pw=Cloud.provider()==='password';sheet(`<h1>${t('حذف الحساب نهائيًا','Delete account permanently')}</h1><div class="card">${t('سيتم حذف حسابك وبياناتك ورسائلك وصداقاتك ولا يمكن التراجع عن ذلك.','Your account, data, messages and friendships will be deleted. This cannot be undone.')}</div>${pw?`<input id="dpass" type="password" autocomplete="current-password" placeholder="${t('كلمة المرور للتأكيد','Password to confirm')}" aria-label="password">`:''}<button class="pri wide" style="background:#e5484d;color:#fff" data-a="delgo">${t('حذف نهائي','Delete forever')}</button><button class="wide" data-a="disc">${t('إلغاء','Cancel')}</button>`)},
 delgo:async()=>{const pw=Cloud.provider()==='password',p=pw?($('#dpass')||{}).value:'';if(pw&&!p)return toast(t('اكتب كلمة المرور','Enter your password'));
  try{toast(t('جارٍ الحذف…','Deleting…'));stopChat();stopCloud();await Cloud.deleteAccount(p);const l=S.lang;S=fresh();S.lang=l;save();tab='home';sub=null;auth('login');toast(t('تم حذف حسابك','Your account was deleted'))}
  catch(e){startCloud();toast(/wrong-password|invalid-credential/.test(e&&e.code||'')?t('كلمة المرور غير صحيحة','Wrong password'):cerr(e))}}
});
