/* ==============================================================
   الشاشات: البرنامج والتقدم والواجهة والشاشات والنوافذ

   المحتويات:
   1. البرنامج والتقدم: الخطط، الجلسة، الستريك، النقاط، الأهداف
   2. عناصر الواجهة المشتركة والحالة المؤقتة للشاشات
   3. شاشات: الرئيسية، البرنامج، النصائح، الإحماء
   4. شاشات: العضلات، صفحة العضلة، صفحة التمرين
   5. شاشة: التقدم والقياسات
   6. شاشات: الملف الشخصي والإعدادات
   7. شاشات الأصدقاء والمحادثات في وضع التجربة
   8. رسم الشاشة والتنقل والتدوير بالسحب
   9. النوافذ المنبثقة: التمرين، الإحماء، مؤقت الراحة، إنهاء التمرين
   ============================================================== */


/* ==============================================================
   1. البرنامج والتقدم: الخطط، الجلسة، الستريك، النقاط، الأهداف
   ============================================================== */

/* plan */
const PLANS={full:[[['الجسم كله أ','Full body A'],['sq','bp','lpd','dsp','crunch']],[['الجسم كله ب','Full body B'],['dl','dbp','row','lp','dbc','pd']]],
ul:[[['علوي أ','Upper A'],['bp','row','dsp','lpd','bbc','pd']],[['سفلي أ','Lower A'],['sq','rdl','lp','lc','calf','crunch']],[['علوي ب','Upper B'],['dbp','dbr','msp','pull','dbc','skull']],[['سفلي ب','Lower B'],['dl','gob','hip','lc','bcalf','twist']]],
ppl:[[['الدفع: الصدر والكتف والعضلة ثلاثية الرؤوس','Push: chest, shoulders, triceps'],['bp','dbp','dsp','lat','pd','skull']],[['السحب: الظهر والعضلة ذات الرأسين','Pull: back and biceps'],['lpd','row','dbr','shr','bbc','dbc']],[['الأرجل والبطن','Legs and abs'],['sq','lp','rdl','lc','calf','crunch']]]};
const WD={2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4],6:[6,0,1,2,3,4]};
const planKey=()=>S.days<4?'full':S.days===4?'ul':'ppl';
const sched=d=>WD[S.days].includes(d.getDay());
function histChart(id){const h=(S.hist||{})[id]||[];if(h.length<2)return '';const v=h.map(x=>wd(x[1])),mx=Math.max(...v),mn=Math.min(...v),r=(mx-mn)||1;
 const pts=v.map((y,i)=>`${20+i*260/(v.length-1)},${80-(y-mn)/r*60}`).join(' ');
 return `<div class="card"><b>${t('تطورك في هذا التمرين','Your progress on this exercise')}</b><svg viewBox="0 0 300 100" width="100%" style="direction:ltr"><polyline points="${pts}" fill="none" stroke="var(--mintink)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><text x="20" y="97" fill="var(--mut)" font-size="11">${v[0]} ${WU()}</text><text x="280" y="97" text-anchor="end" fill="var(--mut)" font-size="11">${v[v.length-1]} ${WU()}</text></svg></div>`}
function calcCal(){const sx=S.csex==='f'?-161:5,bmr=10*S.weight+6.25*S.height-5*S.age+sx,tdee=Math.round(bmr*(+S.cact||1.55)),adj={loss:-450,recomp:-200,muscle:250,strength:150,fit:0}[S.goal]||0;return{tdee,cal:tdee+adj,pro:Math.round(S.weight*(S.goal==='loss'||S.goal==='recomp'?2:1.8))}}
function session(){const P=PLANS[planKey()],n=Object.keys(S.logs).filter(k=>k<key(today())).length,[name,ids]=P[n%P.length];return{name,ids:ids.map(id=>S.swaps[id]||id).filter(id=>!S.hidden.includes(id))}}
function streak(){let n=0;for(let i=0;i<400;i++){const d=ago(i),k=key(d);if(S.logs[k])n++;else if(S.frozen.includes(k)||!sched(d)||i===0)continue;else break}return n}
/* يوم فائت يمكن استعادته: لا يُحسب إلا بعد أول تمرين مسجّل */
function missed(){const first=Object.keys(S.logs).sort()[0];if(!first)return [];const o=[];for(let i=1;i<30;i++){const d=ago(i),k=key(d);if(k<first)break;if(S.logs[k]||S.frozen.includes(k))continue;if(sched(d))o.push(k)}return o}
const freezes=()=>3-(S.rlog||[]).filter(k=>k.slice(0,7)===key(today()).slice(0,7)).length;
const points=()=>Object.keys(S.logs).length*10+streak()*2;
const GOALS={muscle:[['تضخيم','Build muscle'],150,'8-12'],strength:[['قوة','Strength'],210,'4-6'],loss:[['خسارة الوزن','Lose weight'],150,'10-12'],recomp:[['خسارة الوزن وبناء العضلات','Recomposition'],150,'8-12'],fit:[['لياقة وتحمل','Endurance'],45,'15-20']};
const restSet=()=>+S.rest[S.goal]||GOALS[S.goal][1];
const cardio=()=>S.goal==='loss'||S.goal==='recomp';

/* ==============================================================
   2. عناصر الواجهة المشتركة والحالة المؤقتة للشاشات
   ============================================================== */

/* views */
let tab='home',sub=null,stack=[],archOpen=false,fab=false,view=0,selM='chest',eqF='all',meas='waist',chat=null;
const back_=()=>`<button data-a="back" aria-label="${t('رجوع','Back')}">${t('→','←')}</button>`;
const head=h=>`<div class="row">${back_()}<h1 class="grow">${h}</h1></div>`;
const avatar=n=>`<span class="av">${esc((n||'?')[0].toUpperCase())}</span>`;
const exCard=(e,extra='')=>`<div class="card row" data-a="exo" data-v="${e.id}" tabindex="0" role="button">${fig(e.move,92,e.eq)}<div class="grow"><b>${tr(e.n)}</b><div class="mut">${tr(M[e.m][0])} · ${tr(eqN[e.eq])}</div></div>${extra}</div>`;
const toggle=(on,a,v,label)=>`<div class="row card"><span class="grow">${label}</span><button data-a="${a}" data-v="${v}" class="${on?'on':''}" aria-pressed="${on}">${on?t('مفعّل','On'):t('معطّل','Off')}</button></div>`;

const flame=`<svg class="flame" width="58" height="70" viewBox="0 0 58 70" aria-hidden="true"><path d="M30 4C34 20 52 26 52 46a23 21 0 0 1-46 0C6 34 14 30 16 20C22 24 24 28 24 32C30 26 33 16 30 4Z" fill="none" stroke="var(--peach)" stroke-width="4" stroke-linejoin="round"/><path d="M29 38c7 8 10 11 10 17a10 9 0 0 1-20 0c0-6 5-9 10-17Z" fill="var(--peach)"/></svg>`;
function week(n){let o='';for(let i=n-1;i>=0;i--){const d=ago(i),k=key(d);o+=`<i class="${S.logs[k]?'d':S.frozen.includes(k)?'z':''}" data-a="day" data-v="${k}">${d.getDate()}</i>`}return `<div class="days">${o}</div>`}

const V={};

/* ==============================================================
   3. شاشات: الرئيسية، البرنامج، النصائح، الإحماء
   ============================================================== */

Object.assign(V,{
home(){const s=session(),done=S.logs[key(today())],m=missed(),rest=!sched(today());return `
<div class="row"><div class="grow"><div class="mut">XForma</div><h1>${t('أهلًا','Hi')} ${esc(S.name||t('أيها البطل','champ'))}</h1></div><button data-a="sub" data-v="rank">${t('الترتيب','Ranking')}</button></div>
<div class="card row">${flame}<div class="grow"><div class="big" data-count="${streak()}">${streak()}</div><div>${t('يوم ستريك','day streak')}</div><div class="mut">${t('فرص الاستعادة هذا الشهر','Restores this month')}: ${freezes()}</div></div></div>
${m.length&&freezes()>0?`<div class="card">${t('فاتتك أيام تمرين','You missed training days')} (${m.length}). ${t('محاولات الاستعادة المتبقية هذا الشهر','Restores left this month')}: ${freezes()}<button class="wide" data-a="freeze">${t('استعادة الستريك كاملًا','Restore my whole streak')}</button></div>`:''}
<div class="card"><div class="mut">${rest?t('اليوم راحة في برنامجك، ويمكنك التمرن إن رغبت','Rest day, train if you like'):t('تمرين اليوم','Today’s workout')}</div><h2 style="margin:4px 0">${tr(s.name)}</h2><div class="mut">${s.ids.length} ${t('تمارين','exercises')} · ${tr(GOALS[S.goal][0])}</div><button class="pri wide" data-a="start">${t('ابدأ التمرين','Start workout')}</button><button class="wide" data-a="logask">${done?t('تم تسجيل اليوم','Logged today')+' · '+done.min+t(' دقيقة',' min'):t('تمرنت اليوم','I trained today')}</button></div>
<div class="card">${week(14)}<div class="mut">${t('اضغط على أي يوم لمعرفة تفاصيله','Tap a day to see details')}</div></div>
<div class="row wrap" style="margin-top:12px"><button data-a="sub" data-v="program">${t('أنشئ برنامجك','Build your program')}</button><button data-a="sub" data-v="warm">${t('الإحماء والإطالة','Warm-up & stretch')}</button><button data-a="sub" data-v="tips">${t('النصائح','Tips')}</button></div>`},

program(){return head(t('برنامجك','Your program'))+`
<div class="card"><label for="goal">${t('الهدف','Goal')}</label><select id="goal">${Object.entries(GOALS).map(([k,g])=>`<option value="${k}" ${k===S.goal?'selected':''}>${tr(g[0])}</option>`).join('')}</select>
<label for="days">${t('عدد أيام التمرين أسبوعيًا','Days per week')}</label><select id="days">${[2,3,4,5,6].map(n=>`<option ${n===S.days?'selected':''}>${n}</option>`).join('')}</select>
<label for="level">${t('مستواك','Level')}</label><select id="level"><option value="beg">${t('مبتدئ','Beginner')}</option><option value="mid" ${S.level==='mid'?'selected':''}>${t('متوسط','Intermediate')}</option></select>
<label for="fat">${t('InBody (اختياري): نسبة الدهون %','InBody (optional): body fat %')}</label><input id="fat" inputmode="decimal" value="${esc(S.fat)}">
<label for="smm">${t('كتلة العضلات (كجم)','Muscle mass (kg)')}</label><input id="smm" inputmode="decimal" value="${esc(S.smm)}"></div>
<div class="card"><b>${t('الاستراحة بين المجموعات','Rest between sets')}: <span dir="ltr">${restSet()}s</span></b><div class="mut">${S.goal==='loss'||S.goal==='recomp'?t('هذه المدة اقتراح من التطبيق للحفاظ على العضلات وليست توصية رسمية.','This value is the app’s own suggestion, not an official guideline.'):t('مدة مقترحة بحسب هدفك، ويمكنك تغييرها من الإعدادات. وهي ليست نصيحة طبية.','Suggested for your goal; change it in settings. Not medical advice.')}</div></div>
<h2>${t('أيامك','Your split')}</h2>${PLANS[planKey()].map(([n,ids])=>`<div class="card"><b>${tr(n)}</b><div class="mut">${ids.map(i=>tr(ex(S.swaps[i]||i).n)).join('، ')}</div></div>`).join('')}
<button class="pri wide" data-a="back">${t('حفظ البرنامج','Save program')}</button>`},

tips(){const w=+S.weight,h=+S.height/100,bmi=w/(h*h);const g=S.goal;return head(t('النصائح','Tips'))+[
[['قبل التمرين','Before training'],['وجبة خفيفة تحتوي على نشويات وقدر من البروتين قبل التمرين بساعة أو ساعتين، مثل الموز والزبادي.','A light meal with carbs and some protein 1–2 hours before, like banana and yogurt.']],
[['بعد التمرين','After training'],['وجبة تحتوي على بروتين ونشويات، مثل الدجاج والأرز أو البيض والخبز.','Protein plus carbs, like chicken and rice or eggs and bread.']],
[['الماء','Water'],['اشرب الماء على مدار اليوم، وارتشف منه أثناء التمرين.','Drink through the day and sip while training.']],
[['بحسب هدفك','For your goal'],g==='loss'||g==='recomp'?['أكثر من الخضار والبروتين، وقلّل المشروبات المحلّاة، وامشِ أكثر.','More vegetables and protein, fewer sugary drinks, walk more.']:['احرص على البروتين في كل وجبة، ونم جيدًا.','Include protein in every meal and sleep well.']],
[['للمبتدئين','Beginners'],['ابدأ بوزن خفيف تتحكم به، وازفر أثناء الرفع، ولا تحبس أنفاسك.','Start light and controlled, breathe out as you lift.']],
[['الأمان','Safety'],['توقّف عن التمرين عند الشعور بألم حاد أو دوار. وإن كانت لديك إصابة أو مرض فاستشر الطبيب أولًا.','Stop on sharp pain or dizziness. With an injury or condition, ask a doctor first.']]
].map(([a,b])=>`<div class="card"><b>${tr(a)}</b><div>${tr(b)}</div></div>`).join('')+((+S.age>=18&&bmi>=25)?`<div class="card">${t('وزنك أعلى من المعدل المعتاد لطولك بحسب مؤشر كتلة الجسم، وهو مؤشر تقريبي لا يفرّق بين العضلات والدهون.','Your weight is above the usual range for your height by BMI, a rough measure that ignores muscle.')}</div>`:'')+`<div class="mut" style="margin-top:12px">${t('نصائح عامة، وليست بديلًا عن الطبيب أو أخصائي التغذية.','General tips, not a substitute for a doctor or dietitian.')}</div>`},

warm(){return head(t('الإحماء والإطالة','Warm-up & stretch'))+[[['قبل التمرين: مشي سريع 5 دقائق','Before: brisk walk 5 min'],'calf'],[['قبل التمرين: 15 تمرين قرفصاء خفيف','Before: 15 easy squats'],'squat'],[['قبل التمرين: تدوير الذراعين ورفعهما','Before: arm raises'],'raise'],[['بعد التمرين: إطالة الخلفية 30 ثانية','After: hamstring stretch 30s'],'hinge'],[['بعد التمرين: إطالة الذراعين للأعلى 30 ثانية','After: overhead reach 30s'],'overhead']].map(([n,m])=>`<div class="card row">${fig(m,90)}<b class="grow">${tr(n)}</b></div>`).join('')+(cardio()?`<div class="card on">${t('هدفك يتضمن خسارة الوزن: أضف 15 إلى 25 دقيقة من الكارديو بعد تمارين الأثقال.','Your goal includes fat loss: add 15–25 min cardio after lifting.')}</div>`:'')}
});

/* ==============================================================
   4. شاشات: العضلات، صفحة العضلة، صفحة التمرين
   ============================================================== */

Object.assign(V,{
muscles(){return `<h1>${t('العضلات','Muscles')}</h1><div class="mut">${t('اسحب يمينًا ويسارًا ليدور الجسم، واضغط على أي عضلة','Swipe to turn the body, tap any muscle')}</div>
<div class="card" id="turner">${bodySVG(view,selM,370)}<div class="row" style="justify-content:center"><button data-a="turn" data-v="-1" aria-label="${t('أدر إلى اليمين','Turn right')}">↻</button><b style="min-width:90px;text-align:center">${tr(VIEWS[view].n)}</b><button data-a="turn" data-v="1" aria-label="${t('أدر إلى اليسار','Turn left')}">↺</button></div><div class="row" style="justify-content:center;margin-top:6px"><button data-a="nerv" class="${S.nerves!==false?'on':''}">${t('إظهار الأعصاب','Show nerves')}</button></div></div>
<div class="card row" id="mcard" data-a="minfo" data-v="${selM}" tabindex="0" role="button">${zoom(selM)}<div class="grow"><h2 style="margin:0">${tr(M[selM][0])}</h2><div class="mut">${tr(M[selM][1])}</div><b>${t('التفاصيل الكاملة للعضلة','Full muscle guide')}</b></div></div>
<div class="row wrap" style="margin-top:12px">${['all',...Object.keys(eqN)].map(k=>`<button data-a="eq" data-v="${k}" class="${eqF===k?'on':''}">${k==='all'?t('الكل','All'):tr(eqN[k])}</button>`).join('')}</div>
${EX.filter(e=>e.m===selM&&(eqF==='all'||e.eq===eqF)).map(e=>exCard(e)).join('')||`<div class="card mut">${t('لا يوجد تمرين بهذه الأداة لهذه العضلة، جرّب أداة أخرى.','No exercise with this equipment; try another.')}</div>`}`},

minfo(){const m=sub.v,i=MI[m];return head(tr(M[m][0]))+`<div class="card center" style="display:flex;flex-direction:column">${zoom(m).replace(/width="120" height="120"/,'width="200" height="200"')}<div class="mut" dir="ltr">${i[0]}</div></div>
<div class="card"><b>${t('وظيفتها','What it does')}</b><div>${tr(M[m][1])}</div></div><div class="card"><b>${t('ما فائدة تمرينها؟','What training it gives you')}</b><div>${tr(i[1])}</div></div><div class="card"><b>${t('تنبيه','Watch out')}</b><div>${tr(i[2])}</div></div>
<h2>${t('تمارينها','Exercises')}</h2>${Object.keys(eqN).map(q=>{const l=EX.filter(e=>e.m===m&&e.eq===q);return l.length?`<h2 class="mut">${tr(eqN[q])}</h2>`+l.map(e=>exCard(e)).join(''):''}).join('')}`},

exo(){const e=ex(sub.v);return head(tr(e.n))+`<div class="card" style="text-align:center">${fig(e.move,300,e.eq)}</div><div class="mut" dir="ltr">${e.n[1]}</div><div class="card row">${zoom(e.m)}<div class="grow"><b>${tr(M[e.m][0])}</b><div class="mut">${tr(eqN[e.eq])}</div></div></div>
<h2>${t('طريقة الأداء','How to do it')}</h2>${STEP[e.move].map((x,n)=>`<div class="card row"><span class="av">${n+1}</span><span class="grow">${tr(x)}</span></div>`).join('')}
${histChart(e.id)}<div class="card"><b>${t('الفائدة','Benefit')}</b><div>${tr(MI[e.m][1])}</div></div><div class="card"><b>${t('تنبيه','Watch out')}</b><div>${tr(MI[e.m][2])}</div></div><div class="mut">${t('رسم توضيحي مبسط. إن كانت أول مرة، فاطلب من مدرب مراجعة أدائك.','Simplified drawing. First time? Ask a coach to check your form.')}</div>`}
});

/* ==============================================================
   5. شاشة: التقدم والقياسات
   ============================================================== */

Object.assign(V,{
progress(){const L={chest:['الصدر','Chest'],waist:['الخصر','Waist'],thigh:['الفخذ','Thigh'],arm:['الذراع','Arm'],shoulder:['الكتف','Shoulders']},H={chest:['لفّ الشريط حول أعرض نقطة في صدرك وأنت مسترخٍ.','Wrap the tape around the widest part of your chest, relaxed.'],waist:['قس عند السرة دون شدّ بطنك.','Measure at the navel without sucking in.'],thigh:['قس عند أعرض جزء من الفخذ.','Measure the widest part of the thigh.'],arm:['قس منتصف العضد والذراع مسترخية.','Measure mid upper arm, relaxed.'],shoulder:['لفّ الشريط حول أعرض نقطة في الكتفين.','Wrap around the widest point of the shoulders.']};
if(!S.meas.length)return `<h1>${t('التقدم','Progress')}</h1><div class="card"><b>${t('سجّل قياساتك الأولى','Record your first measurements')}</b><div class="mut">${t('خذ القياسات بالشريط وأدخلها بالسنتيمتر، لنرسم شكل جسمك ونتابع تقدمك.','Measure with a tape and enter them in cm to draw your body shape and track progress.')}</div>${Object.keys(L).map(k=>`<div class="row"><label class="grow" for="m_${k}">${tr(L[k])}</label><input id="m_${k}" inputmode="decimal" style="max-width:120px" placeholder="cm"></div>`).join('')}<button class="pri wide" data-a="firstm">${t('حفظ','Save')}</button></div>`;
const a=S.meas[S.meas.length-1],o=S.meas[0],ys=S.meas.map(x=>x[meas]),mn=Math.min(...ys)-2,mx=Math.max(...ys)+2,pts=ys.map((v,i)=>`${20+i*260/Math.max(1,ys.length-1)},${90-(v-mn)/(mx-mn)*70}`).join(' ');
const shape=(m,c,w)=>{const s=m.shoulder*.36,ch=m.chest*.3,wa=m.waist*.3,th=m.thigh*.34,ar=m.arm*.28;return `<g fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"><path d="M87 11L113 37M113 11L87 37"/><path d="M92 46L${100-s} 56L${100-s-ar} 128L${100-s+2} 130L${100-ch} 76L${100-wa} 112L${99-th} 138L84 214H96L100 146L104 214H116L${101+th} 138L${100+wa} 112L${100+ch} 76L${100+s-2} 130L${100+s+ar} 128L${100+s} 56L108 40"/></g>`};
const tape={chest:74,waist:110,thigh:146,arm:92,shoulder:56}[meas];
return `<h1>${t('التقدم','Progress')}</h1>
<div class="card"><b>${t('شكل جسمك التقريبي','Approximate body shape')}</b><svg viewBox="0 0 200 222" height="240" style="display:block;margin:auto;max-width:100%">${shape(o,'var(--line)',2)}${shape(a,'var(--ink)',2.5)}<path d="M52 ${tape}H148" stroke="var(--peach)" stroke-width="3" stroke-dasharray="6 5"/></svg><div class="mut">${t('الخط الفاتح: أول قياس. الخط الغامق: آخر قياس. الخط المتقطع: موضع الشريط. الرسم تقريبي.','Faint: first entry. Bold: latest. Dashed: where to measure. Approximate.')}</div></div>
<div class="row wrap" style="margin-top:12px">${Object.keys(L).map(k=>`<button data-a="meas" data-v="${k}" class="${meas===k?'on':''}">${tr(L[k])}</button>`).join('')}</div>
<div class="card"><div>${tr(H[meas])}</div><svg viewBox="0 0 300 105" width="100%" style="direction:ltr"><polyline class="line" points="${pts}" fill="none" stroke="var(--mintink)" stroke-width="3" stroke-linecap="round"/>${ys.map((v,i)=>`<text x="${20+i*260/Math.max(1,ys.length-1)}" y="${102}" text-anchor="middle" fill="var(--mut)" font-size="11">${v}</text>`).join('')}</svg>
<div class="row"><input id="mval" inputmode="decimal" aria-label="${t('القياس بالسنتيمتر','Measurement in cm')}" placeholder="${t('القياس بالسنتيمتر','cm')}"><button class="pri" data-a="addm">${t('سجّل','Save')}</button></div></div>
<h2>${t('أرقامك القياسية','Personal records')}</h2><div class="card">${Object.entries(S.pr).map(([id,v])=>`<div class="row"><span class="grow">${tr(ex(id).n)}</span><b dir="ltr">${wd(v)} ${WU()}</b></div>`).join('')||`<span class="mut">${t('سجّل أول تمرين لتظهر هنا.','Finish a workout and they show up here.')}</span>`}</div>
<h2>${t('الأوسمة','Badges')}</h2><div class="row wrap">${[[1,['أول تمرين','First workout']],[10,['10 تمارين','10 workouts']],[20,['20 تمرين','20 workouts']],[100,['100 يوم','100 days']]].map(([n,l])=>{const g=Object.keys(S.logs).length>=n;return `<div class="card" style="text-align:center;opacity:${g?1:.45}"><svg width="54" height="54" viewBox="0 0 54 54" fill="none" stroke="${g?'var(--peach)':'var(--mut)'}" stroke-width="3" aria-hidden="true"><circle cx="27" cy="22" r="17"/><path d="M18 36l-4 15 13-7 13 7-4-15"/><path d="M20 22l5 5 9-10"/></svg><div>${tr(l)}</div></div>`}).join('')}</div>`}
});

/* ==============================================================
   6. شاشات: الملف الشخصي والإعدادات
   ============================================================== */

Object.assign(V,{
me(){const it=(k,l,d)=>`<button class="card row wide" data-a="set_" data-v="${k}" style="text-align:start"><span class="grow"><b>${l}</b><div class="mut">${d}</div></span><span aria-hidden="true">${t('‹','›')}</span></button>`;
return `<h1>${t('الملف الشخصي','Profile')}</h1><div class="card row">${avatar(S.name||S.user)}<div class="grow"><b>${esc(S.name||t('بدون اسم','No name'))}</b><div class="mut" dir="ltr">@${esc(S.user||'username')}</div></div><b>${points()} ${t('نقطة','pts')}</b></div>
${it('account',t('بياناتي','My details'),t('الاسم واسم المستخدم','Name and username'))}${it('look',t('اللغة والمظهر','Language & appearance'),t('العربية، الإنجليزية، الوضع الداكن','Arabic, English, dark'))}${it('train',t('إعدادات التمرين','Workout settings'),t('مدة الراحة والبرنامج','Rest time and program'))}${it('calc',t('السعرات والبروتين','Calories & protein'),t('تقدير يومي حسب هدفك','Daily estimate for your goal'))}${it('remind',t('التذكير','Reminders'),t('مواعيد الإشعارات','Notification times'))}${it('privacy',t('الخصوصية','Privacy'),t('من يرى بياناتك ومن يراسلك','Who sees and messages you'))}${it('widget',t('الويدجت','Widget'),t('شكل الويدجت','Preview'))}
${window.Cloud&&Cloud.ready&&Cloud.isAdmin&&Cloud.isAdmin()?it('reports',t('البلاغات','Reports'),t('لوحة الأدمن','Admin panel')):''}<button class="wide" data-a="share">${t('مشاركة إنجازك كصورة','Share your progress as an image')}</button><a class="card row wide" href="https://youssef-elkafash13.github.io/xforma/privacy.html" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span class="grow"><b>${t('سياسة الخصوصية','Privacy policy')}</b></span><span aria-hidden="true">${t('‹','›')}</span></a><button class="wide" data-a="chat" data-v="support">${t('تواصل معنا','Contact us')}</button><button class="wide" data-a="logout">${t('تسجيل الخروج','Log out')}</button><div class="mut" style="text-align:center;margin-top:16px">Designed by Youssef Kafash</div>`},

set(){const k=sub.v;
if(k==='account')return head(t('بياناتي','My details'))+`<div class="card"><label for="pname">${t('اسمك (بالعربية أو الإنجليزية)','Your name (Arabic or English)')}</label><input id="pname" maxlength="30" value="${esc(S.name)}"><label for="puser">${t('اسم المستخدم','Username')}</label><input id="puser" dir="ltr" maxlength="20" value="${esc(S.user)}"><div class="mut" id="ucheck"></div><button class="pri wide" data-a="savep">${t('حفظ','Save')}</button></div><button class="wide" data-a="export">${t('نسخ بيانات تمارينك','Copy my training data')}</button><button class="wide" data-a="wipeq">${t('مسح تقدمي وبدء من جديد','Erase my progress and start over')}</button><button class="wide" data-a="resetq">${t('مسح بيانات هذا الجهاز','Clear data on this device')}</button>${window.Cloud&&Cloud.ready?`<button class="wide" style="color:#e5484d;border-color:#e5484d" data-a="delacc">${t('حذف حسابي نهائيًا','Delete my account')}</button>`:''}`;
if(k==='reports'){setTimeout(()=>window.loadReports&&loadReports(),0);return head(t('البلاغات','Reports'))+`<div id="rep"><div class="card mut">${t('جارٍ التحميل…','Loading…')}</div></div>`}
if(k==='calc'){const c=calcCal();return head(t('السعرات والبروتين','Calories & protein'))+`<div class="card"><label for="csex">${t('الجنس','Sex')}</label><select id="csex"><option value="m">${t('ذكر','Male')}</option><option value="f" ${S.csex==='f'?'selected':''}>${t('أنثى','Female')}</option></select><label for="cact">${t('مستوى النشاط','Activity level')}</label><select id="cact">${[['1.375',['خفيف: 1 إلى 3 تمارين أسبوعيًا','Light: 1-3 workouts a week']],['1.55',['متوسط: 3 إلى 5 تمارين أسبوعيًا','Moderate: 3-5 workouts a week']],['1.725',['عالٍ: 6 تمارين أسبوعيًا أو أكثر','High: 6+ workouts a week']]].map(([v,l])=>`<option value="${v}" ${S.cact===v?'selected':''}>${tr(l)}</option>`).join('')}</select></div>
<div class="card row"><span class="grow">${t('سعراتك للثبات','Maintenance calories')}</span><b dir="ltr">${c.tdee}</b></div><div class="card row on"><span class="grow">${t('السعرات المقترحة لهدفك','Suggested for your goal')}</span><b dir="ltr">${c.cal}</b></div><div class="card row"><span class="grow">${t('البروتين اليومي (غرام)','Daily protein (g)')}</span><b dir="ltr">${c.pro}</b></div><div class="mut">${t('تقدير عام بمعادلة ميفلين سان جيور، وليس خطة غذائية. استشر مختصًا عند الحاجة.','A general estimate (Mifflin-St Jeor), not a diet plan. See a professional if needed.')}</div>`}
if(k==='custom')return head(t('تمرين من اختيارك','Custom exercise'))+`<div class="card"><label for="cx_n">${t('اسم التمرين','Exercise name')}</label><input id="cx_n" maxlength="40"><label for="cx_m">${t('العضلة','Muscle')}</label><select id="cx_m">${Object.keys(M).map(m=>`<option value="${m}">${tr(M[m][0])}</option>`).join('')}</select><label for="cx_e">${t('الأداة','Equipment')}</label><select id="cx_e">${Object.keys(eqN).map(e=>`<option value="${e}">${tr(eqN[e])}</option>`).join('')}</select><label for="cx_v">${t('أقرب حركة للرسم التوضيحي','Closest movement for the drawing')}</label><select id="cx_v">${['press','pull','curl','squat','row','raise','pushdown','crunch','hinge','calf'].map(v=>`<option>${v}</option>`).join('')}</select><button class="pri wide" data-a="addcx">${t('إضافة','Add')}</button></div>${(S.custom||[]).map(c=>`<div class="card row"><span class="grow">${esc(c.n[0])}</span><button data-a="delcx" data-v="${c.id}">${t('حذف','Delete')}</button></div>`).join('')}<div class="mut">${t('يظهر التمرين ضمن بدائل العضلة نفسها أثناء التمرين.','It appears among same-muscle alternatives during a workout.')}</div>`;
if(k==='look')return head(t('اللغة والمظهر','Language & appearance'))+`<div class="card"><label for="lang">${t('اللغة','Language')}</label><select id="lang"><option value="ar">العربية</option><option value="en" ${S.lang==='en'?'selected':''}>English</option></select><label for="theme">${t('المظهر','Appearance')}</label><select id="theme">${[['system',['حسب إعداد الجهاز','System']],['light',['فاتح','Light']],['dark',['داكن','Dark']]].map(([v,l])=>`<option value="${v}" ${S.theme===v?'selected':''}>${tr(l)}</option>`).join('')}</select></div>`;
if(k==='train')return head(t('إعدادات التمرين','Workout settings'))+`<div class="card"><label for="unit">${t('وحدة الوزن','Weight unit')}</label><select id="unit"><option value="kg">${t('كيلوغرام','Kilograms')}</option><option value="lb" ${S.unit==='lb'?'selected':''}>${t('رطل','Pounds')}</option></select><label for="rsec">${t('الراحة بين المجموعات (ثانية)','Rest between sets (seconds)')}</label><input id="rsec" inputmode="numeric" value="${restSet()}"></div><button class="wide" data-a="sub" data-v="program">${t('برنامجي','My program')}</button><button class="wide" data-a="set_" data-v="custom">${t('تمرين من اختيارك','Custom exercise')}</button>`;
if(k==='remind')return head(t('التذكير','Reminders'))+toggle(S.notif,'flip','notif',t('تذكير التمرين','Workout reminder'))+`<div class="card"><label for="time">${t('ساعة التمرين','Workout time')}</label><input id="time" type="time" value="${S.time}"><label for="before">${t('ذكّرني قبله','Remind me before')}</label><select id="before"><option value="30">${t('نصف ساعة','30 minutes')}</option><option value="60" ${S.before==60?'selected':''}>${t('ساعة','1 hour')}</option></select><div class="mut">${t('تعمل الإشعارات في تطبيق الأندرويد، وسيطلب التطبيق إذنك عند التفعيل.','Notifications work in the Android app and ask your permission when enabled.')}</div></div>`+toggle(S.nightly,'flip','nightly',t('ذكّرني مساءً إن لم أسجّل تمرينًا','Evening nudge if not logged'));
if(k==='privacy'){const kid=+S.age<18;return head(t('الخصوصية','Privacy'))+`<h2>${t('الرسائل','Messages')}</h2>`+(kid?`<div class="card mut">${t('الرسائل من الغرباء مغلقة لمن هم دون 18 سنة.','Messages from strangers are off under 18.')}</div>`:toggle(S.priv.strangers,'priv','strangers',t('السماح لغير الأصدقاء بمراسلتي','Let non-friends message me')))+`<h2>${t('ما الذي يظهر لأصدقائك','What friends see')}</h2>`+[['streak',['الستريك','Streak']],['days',['أيام التمرين','Training days']],['weight',['الوزن','Weight']],['meas',['القياسات','Measurements']],['board',['إظهار اسمي في الترتيب العام','Show me on the leaderboard']]].map(([q,l])=>toggle(S.priv[q],'priv',q,tr(l))).join('')}
return head(t('الويدجت','Widget'))+`<div class="card row">${flame}<div class="grow"><b>${streak()} ${t('يوم ستريك','day streak')}</b><div class="mut">${tr(session().name)}</div></div></div><div class="mut">${t('الويدجت قيد التطوير وسيتوفر في تحديث قادم.','Preview only; works in the app build.')}</div>`}
});

/* ==============================================================
   7. شاشات الأصدقاء والمحادثات في وضع التجربة
   ============================================================== */

Object.assign(V,{
social(){
const arch=S.arch,keys=[...S.groups.map(g=>'g:'+g.id),...Object.keys(S.chats).filter(k=>!k.startsWith('g:')&&k!=='support')];
const row=k=>{const l=(S.chats[k]||[]).slice(-1)[0],n=chatName(k);return `<div class="card row">${avatar(n)}<div class="grow" data-a="chat" data-v="${esc(k)}" tabindex="0" role="button"><b>${esc(n)}</b><div class="mut">${l?esc(l[1]).slice(0,36):t('مجموعة جديدة','New group')}</div></div><button data-a="opts" data-v="${esc(k)}" aria-label="${t('خيارات','Options')}">⋯</button></div>`};
const act=keys.filter(k=>!arch.includes(k)),ar=keys.filter(k=>arch.includes(k));
return `<div class="row"><h1 class="grow">${t('المحادثات','Chats')}</h1><button data-a="sub" data-v="find" aria-label="${t('إضافة صديق','Add friend')}"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="10" cy="8" r="4"/><path d="M3 20c1-7 13-7 14 0M19 7v6M16 10h6"/></svg></button></div>
<div class="mut">${t('بيانات تجريبية، لا تُرسل أي رسائل.','Demo data; nothing is sent.')}</div>
${act.map(row).join('')||`<div class="card mut">${t('لا توجد محادثات بعد. اضغط زر المحادثة في أسفل اليسار.','No chats yet. Tap the chat button at the bottom left.')}</div>`}
${ar.length?`<button class="wide" data-a="arch">${t('الأرشيف','Archived')} (${ar.length})</button>${archOpen?ar.map(row).join(''):''}`:''}
<div style="height:80px"></div>`},

new(){return head(t('محادثة جديدة','New chat'))+`<button class="wide" data-a="sub" data-v="newg">${t('+ مجموعة جديدة','+ New group')}</button><h2>${t('أصدقاؤك','Your friends')}</h2>${S.friends.map(f=>`<div class="card row">${avatar(f)}<b class="grow" dir="ltr" data-a="chat" data-v="${esc(f)}" tabindex="0" role="button">${esc(f)}</b><button data-a="friend" data-v="${esc(f)}">${t('الملف الشخصي','Profile')}</button></div>`).join('')}`},

newg(){return head(t('مجموعة جديدة','New group'))+`<input id="gname" maxlength="30" placeholder="${t('اسم المجموعة','Group name')}" aria-label="group name"><h2>${t('اختر الأعضاء','Pick members')}</h2>${S.friends.map(f=>`<label class="card row"><input type="checkbox" class="gpick" value="${esc(f)}" style="width:22px;margin:0"><span dir="ltr">${esc(f)}</span></label>`).join('')}<button class="pri wide" data-a="addg">${t('إنشاء المجموعة','Create group')}</button>`},

group(){const g=grp(sub.v);if(!g)return head('');return head(esc(g.n))+`<div class="mut">${g.m.length+1}/20 · ${t('أنت المدير، ويمكنك تعيين مشرفين اثنين','You are admin, up to 2 moderators')}</div>${S.friends.map(f=>{const inG=g.m.includes(f),mod=g.mods.includes(f);return `<div class="card row"><span class="grow" dir="ltr">${esc(f)}</span>${inG?`<button data-a="mod" data-v="${g.id}|${esc(f)}" class="${mod?'on':''}">${t('مشرف','Mod')}</button>`:''}<button data-a="gm" data-v="${g.id}|${esc(f)}">${inG?t('إزالة','Remove'):t('إضافة','Add')}</button></div>`}).join('')}`},

find(){return head(t('إضافة صديق','Add friend'))+`<input id="find" dir="ltr" autocomplete="off" placeholder="username" aria-label="${t('ابحث باسم المستخدم','Search by username')}"><div id="sugg"><div class="mut">${t('اكتب أول حرفين من اسم المستخدم','Type the first two letters of the username')}</div></div>`},

friend(){const f=sub.v;return head(`<span dir="ltr">${esc(f)}</span>`)+`<div class="card" style="text-align:center">${t('أصدقاء منذ','Friends for')} <b>47 ${t('يوم','days')}</b></div><div class="card row"><div class="grow" style="text-align:center"><div class="big">${points()}</div>${t('نقاطك','You')}</div><div class="grow" style="text-align:center"><div class="big">310</div><span dir="ltr">${esc(f)}</span></div></div><div class="row" style="margin-top:12px"><button data-a="say" data-v="${t('تم الإبلاغ (تجريبي)','Reported (demo)')}">${t('إبلاغ','Report')}</button><button data-a="block" data-v="${esc(f)}">${t('حظر','Block')}</button></div>`},

rank(){const names=['ahmed.k','sara_gym','mo_lifts','hana.fit','ziad99','mariam_x','karim.pt','laila','tarek_s','youssef.a'];return head(t('أعلى 10','Top 10'))+`<div class="mut">${t('أسماء تجريبية. تُحسب النقاط من أيام التمرين والستريك.','Sample names. Points come from training days and streak.')}</div>${names.map((n,i)=>`<div class="card row"><b class="big" style="font-size:24px;width:36px">${i+1}</b>${avatar(n)}<span class="grow" dir="ltr">${n}</span><b>${980-i*47}</b></div>`).join('')}<div class="card on row"><b class="grow">${t('ترتيبك','Your rank')}</b><b class="big" style="font-size:24px">${points()>600?'74':'100+'}</b></div>`},

chat(){const g=String(chat).startsWith('g:'),name=chatName(chat);const msgs=S.chats[chat]||(g?[]:[[0,chat==='support'?t('مرحبًا، أرسل إلينا مشكلتك أو اقتراحك.','Hi! Send us your issue or idea.'):t('مرحبًا بك في XForma.','Gym today?')]]);
return head(esc(name))+`${g?`<button class="wide" data-a="gopen" data-v="${chat.slice(2)}">${t('أعضاء المجموعة','Group members')}</button>`:''}<div class="mut">${t('محادثة تجريبية، لا تُرسل الرسائل إلى أحد.','Demo chat: messages are not sent to anyone.')}</div><div>${msgs.map(([me,x])=>`<div class="bub ${me?'me':''}">${esc(x)}</div>`).join('')}</div><div class="row"><input id="msg" maxlength="300" placeholder="${t('اكتب رسالة','Message')}" aria-label="message"><button class="pri" data-a="send">${t('إرسال','Send')}</button></div>`}
});

/* ==============================================================
   8. رسم الشاشة والتنقل والتدوير بالسحب
   ============================================================== */

/* render */
const ICO={home:'M4 11l8-7 8 7v9h-5v-6H9v6H4z',muscles:'M12 3a2 2 0 110 4 2 2 0 010-4zM4 8l5 2v4l-2 7M20 8l-5 2v4l2 7M9 10h6M9 14h6',progress:'M4 20V4M4 20h16M7 15l4-4 3 3 5-7',social:'M4 5h16v11H9l-5 4z',me:'M12 4a4 4 0 110 8 4 4 0 010-8zM5 20c1-8 13-8 14 0'};
const NAV={home:['الرئيسية','Home'],muscles:['العضلات','Muscles'],progress:['التقدم','Progress'],social:['المحادثات','Chat'],me:['ملفي الشخصي','Profile']};
function render(anim){
 applyLook();const v=$('#view'),y=v.scrollTop;
 v.classList.remove('enter');v.innerHTML=V[sub?sub.k:tab]();
 $('#fab').hidden=!(tab==='social'&&!sub);
 if(anim){void v.offsetWidth;v.classList.add('enter');v.scrollTop=0}else v.scrollTop=y;
 $('#nav').innerHTML=Object.keys(NAV).map(k=>`<button data-a="tab" data-v="${k}" class="${k===tab?'on':''}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg>${tr(NAV[k])}</button>`).join('');
}
function go(k,v){if(sub)stack.push(sub);sub={k,v};render(1)}
function turn(d){const s=$('#turner .stage');s.classList.add('turn');setTimeout(()=>{view=(view+d+4)%4;if(!VIEWS[view].p.some(x=>x[0]===selM))selM=VIEWS[view].p[0][0];render();const n=$('#turner .stage');n.classList.add('turn');void n.getBoundingClientRect();n.classList.remove('turn')},180)}
let px=null;
addEventListener('pointerdown',e=>{px=e.target.closest('#turner .stage')?e.clientX:null});
addEventListener('pointerup',e=>{if(px!==null&&Math.abs(e.clientX-px)>35)turn(e.clientX>px?1:-1);px=null});

/* ==============================================================
   9. النوافذ المنبثقة: التمرين، الإحماء، مؤقت الراحة، إنهاء التمرين
   ============================================================== */

/* overlays */
let timer=null,W=null,lock=null;
function beep(){try{const c=new(window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.frequency.value=660;g.gain.value=.08;o.connect(g);g.connect(c.destination);o.start();g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.5);o.stop(c.currentTime+.5)}catch(e){}}
const layer=(h,c='')=>{$('#layer').innerHTML=h?`<div class="overlay ${c}">${h}</div>`:''};
const closeW=()=>{clearInterval(timer);W=null;layer('');if(lock){lock.release().catch(()=>{});lock=null}};
function sheet(h){layer(h,'enter center')}
function workout(){
 if(W.i>=W.ids.length)return finish();
 const e=ex(W.ids[W.i]),sv=S.w[e.id]||{kg:e.kg,reps:parseInt(GOALS[S.goal][2].split('-')[1])};W.kg=sv.kg;W.reps=sv.reps;
 layer(`<div class="row" style="width:100%"><button data-a="quit">✕</button><div class="grow mut" style="text-align:center">${t('تمرين','Exercise')} ${W.i+1}/${W.ids.length}</div><button data-a="alt">${t('تمرين بديل','Swap')}</button></div>
<h1 style="margin-top:12px">${tr(e.n)}</h1><div class="mut">${tr(M[e.m][0])} · ${tr(eqN[e.eq])}</div><div class="card" style="text-align:center">${fig(e.move,250,e.eq)}</div>
<div class="row" style="justify-content:center;margin-top:10px">${[1,2,3].map(n=>`<span class="av ${n<=W.set?'on':''}">${n}</span>`).join('')}</div>
${[['kg',S.unit==='lb'?t('الوزن (رطل)','Weight (lb)'):t('الوزن (كجم)','Weight (kg)'),S.unit==='lb'?2.268:2.5],['reps',t('التكرارات','Reps'),1]].map(([k,l,s])=>`<div class="card row"><span class="grow">${l}</span><button data-a="step" data-v="${k}|${-s}" aria-label="-">−</button><b class="big" id="v_${k}" style="min-width:76px;text-align:center">${k==='kg'?wd(W.kg):W[k]}</b><button data-a="step" data-v="${k}|${s}" aria-label="+">+</button></div>`).join('')}
<div class="mut">${t('عدد التكرارات المقترح','Suggested reps')}: <span dir="ltr">${GOALS[S.goal][2]}</span>. ${e.kg?t('الوزن للبداية فقط؛ قلّله إن كان صعبًا.','Starting weight only: lower it if hard.'):''}</div>
<button class="pri wide" data-a="set">${t('إنهاء المجموعة','Set done')}</button>`,'enter');
}
function warmUp(){layer(`<h1>${t('إحماء قبل التمرين','Warm-up first')}</h1><div class="mut">${t('خمس دقائق خفيفة تحمي مفاصلك','5 easy minutes to protect your joints')}</div>${[[['مشي سريع 5 دقائق','Brisk walk 5 min'],'calf'],[['15 تمرين قرفصاء خفيف','15 easy squats'],'squat'],[['تدوير الذراعين ورفعهما','Arm raises'],'raise']].map(([n,m])=>`<div class="card row" style="width:100%">${fig(m,80)}<b class="grow">${tr(n)}</b></div>`).join('')}<button class="pri wide" data-a="warmdone">${t('أنهيت الإحماء','Warm-up done')}</button><button class="wide" data-a="warmdone">${t('تخطي','Skip')}</button>`,'enter')}
function restUI(sec,label){
 const end=Date.now()+sec*1000,C=2*Math.PI*90;
 layer(`<h1>${label}</h1><svg width="220" height="220" viewBox="0 0 220 220" style="transform:rotate(-90deg)"><circle cx="110" cy="110" r="90" fill="none" stroke="var(--line)" stroke-width="12"/><circle id="ring" cx="110" cy="110" r="90" fill="none" stroke="var(--mint)" stroke-width="12" stroke-linecap="round" stroke-dasharray="${C}" style="transition:stroke-dashoffset .25s linear"/></svg><div class="big" id="left" dir="ltr"></div><div class="mut">${t('إن بقيت متعبًا بعد انتهاء المؤقت، فخذ استراحة أطول قليلًا.','Still tired when the timer ends? Rest a bit longer.')}</div><button class="wide" data-a="skip">${t('متابعة الآن','Skip rest')}</button>`,'center enter');
 const tick=()=>{const l=Math.max(0,(end-Date.now())/1000);$('#left').textContent=Math.floor(Math.ceil(l)/60)+':'+String(Math.ceil(l)%60).padStart(2,'0');$('#ring').style.strokeDashoffset=C*(1-l/sec);if(!l){clearInterval(timer);if(navigator.vibrate)navigator.vibrate([200,100,200]);beep();workout();toast(t('انتهت الراحة، هيا','Rest over, go'))}};
 clearInterval(timer);tick();timer=setInterval(tick,250);
}
function logDay(min,n){S.logs[key(today())]={min,ex:n};save();party()}
function finish(){const min=Math.max(1,Math.round((Date.now()-W.t0)/60000)),n=W.ids.length;logDay(min,n);closeW();render(1);toast(t('أحسنت! تم تسجيل التمرين','Great work, logged')+(cardio()?t('. لا تنسَ تمارين الكارديو','. Cardio next'):''))}
