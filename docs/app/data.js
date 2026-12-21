/* ==============================================================
   البيانات: العضلات والتمارين وخطوات الأداء

   المحتويات:
   1. بيانات العضلات (الأسماء والشرح) وأسماء الأدوات
   2. قائمة التمارين: المعرّف | العضلة | الأداة | الحركة | وزن البداية | الاسم بالعربية | بالإنجليزية
   3. شرح العضلات (MI) وخطوات أداء كل حركة (STEP)
   ============================================================== */


/* ==============================================================
   1. بيانات العضلات (الأسماء والشرح) وأسماء الأدوات
   ============================================================== */

/* muscles */
const M={
chest:[['الصدر','Chest'],['تدفع الذراع للأمام. ركّز على النزول ببطء والشعور بالتمدد.','Pushes the arms forward. Lower slowly and feel the stretch.']],
shoulders:[['الكتف','Shoulders'],['ترفع الذراع للأمام وللجانب وتمنح الجسم عرضه.','Raises the arms and gives your frame its width.']],
traps:[['العضلة شبه المنحرفة','Traps'],['ترفع لوح الكتف وتثبّت الرقبة.','Lifts the shoulder blades and supports the neck.']],
biceps:[['العضلة ذات الرأسين','Biceps'],['تثني المرفق. ثبّت مرفقك بجانب جسمك ولا تتأرجح.','Bends the elbow. Keep elbows still, no swinging.']],
triceps:[['العضلة ثلاثية الرؤوس','Triceps'],['تمدّد المرفق، وهي الجزء الأكبر من الذراع.','Straightens the elbow; the bigger part of the arm.']],
forearms:[['الساعد','Forearms'],['مسؤولة عن قوة القبضة.','Drives your grip strength.']],
abs:[['البطن','Abs'],['تثني الجذع وتثبّت منتصف الجسم في التمارين الثقيلة.','Flexes the trunk and braces heavy lifts.']],
obliques:[['عضلات الخاصرة','Obliques'],['تُدير الجذع وتثبّته.','Rotate and stabilise the trunk.']],
lats:[['عضلات الظهر العريضة','Lats'],['تسحب الذراع للأسفل وللخلف.','Pull the arms down and back.']],
lower:[['أسفل الظهر','Lower back'],['تحمي العمود الفقري. حافظ على ظهر مستقيم.','Protects the spine. Keep a neutral back.']],
glutes:[['العضلة الألوية','Glutes'],['من أقوى عضلات الجسم، تمدّد مفصل الحوض.','Your strongest muscle; extends the hips.']],
quads:[['عضلة الفخذ الأمامية','Quads'],['تمدّد الركبة.','Straighten the knee.']],
hams:[['عضلة الفخذ الخلفية','Hamstrings'],['تثني الركبة وتمدّد الحوض.','Bend the knee and extend the hip.']],
calves:[['السمانة','Calves'],['ترفع الكعب. اصعد إلى أقصى مدى وانزل ببطء.','Raise the heel. Full range, slow down.']]};
const eqN={machine:['جهاز','Machine'],barbell:['بار','Barbell'],dumbbell:['دمبل','Dumbbell'],cable:['كابل','Cable'],body:['وزن الجسم','Bodyweight']};

/* ==============================================================
   2. قائمة التمارين: المعرّف | العضلة | الأداة | الحركة | وزن البداية | الاسم بالعربية | بالإنجليزية
   ============================================================== */

/* id|muscle|equipment|move|start kg|ar|en */
const EX=`bp|chest|barbell|press|20|ضغط الصدر بالبار على مقعد مستوٍ|Flat bench press
ibp|chest|barbell|press|20|ضغط الصدر بالبار على مقعد مائل|Incline bench press
dbp|chest|dumbbell|press|8|ضغط الصدر بالدمبل|Flat dumbbell press
dfly|chest|dumbbell|press|5|فتح الصدر بالدمبل|Dumbbell fly
mcp|chest|machine|push|20|ضغط الصدر على الجهاز|Chest press machine
pec|chest|machine|push|20|فتح الصدر على جهاز الفراشة|Pec deck
cfly|chest|cable|push|7|تقاطع الكابل للصدر|Cable crossover
push|chest|body|pushup|0|تمرين الضغط (البوش أب)|Push-up
ohp|shoulders|barbell|overhead|20|ضغط الكتف بالبار|Overhead press
dsp|shoulders|dumbbell|overhead|6|ضغط الكتف بالدمبل|Dumbbell shoulder press
dlat|shoulders|dumbbell|raise|4|رفع الدمبل جانبيًا|Dumbbell lateral raise
msp|shoulders|machine|overhead|15|ضغط الكتف على الجهاز|Shoulder press machine
rpec|shoulders|machine|srow|15|الفراشة العكسية للكتف الخلفي|Reverse pec deck
lat|shoulders|cable|raise|5|رفع جانبي بالكابل|Cable lateral raise
face|shoulders|cable|row|10|سحب الكابل نحو الوجه|Face pull
pike|shoulders|body|pushup|0|ضغط الكتف بوضع الطي|Pike push-up
shr|traps|dumbbell|raise|12|رفع الكتفين بالدمبل|Dumbbell shrug
bshr|traps|barbell|raise|30|رفع الكتفين بالبار|Barbell shrug
mshr|traps|machine|raise|30|رفع الكتفين على جهاز سميث|Smith machine shrug
cshr|traps|cable|raise|20|رفع الكتفين بالكابل|Cable shrug
bbc|biceps|barbell|curl|15|ثني الذراع بالبار|Barbell curl
dbc|biceps|dumbbell|curl|7|ثني الذراع بالدمبل|Dumbbell curl
ham|biceps|dumbbell|curl|7|ثني المطرقة بالدمبل|Hammer curl
prc|biceps|machine|curl|15|ثني الذراع على جهاز البريتشر|Preacher curl machine
cbc|biceps|cable|curl|12|ثني الذراع بالكابل|Cable curl
pd|triceps|cable|pushdown|12|دفع الكابل للأسفل للعضلة ثلاثية الرؤوس|Triceps pushdown
ovc|triceps|cable|overhead|10|تمديد الذراع فوق الرأس بالكابل|Overhead cable extension
skull|triceps|barbell|press|12|تمديد الذراع بالبار على المقعد|Skull crusher
kick|triceps|dumbbell|pushdown|4|رفع الذراع للخلف بالدمبل|Triceps kickback
tm|triceps|machine|pushdown|20|تمديد الذراع على الجهاز|Triceps machine
dips|triceps|body|pushup|0|غطس المرفقين على المقعد|Bench dips
wc|forearms|dumbbell|curl|5|ثني الرسغ بالدمبل|Wrist curl
bwc|forearms|barbell|curl|10|ثني الرسغ بالبار|Barbell wrist curl
cwc|forearms|cable|curl|7|ثني الرسغ بالكابل|Cable wrist curl
hang|forearms|body|pull|0|التعلّق على العقلة|Dead hang
crunch|abs|body|crunch|0|تمرين طحن البطن|Crunch
mcr|abs|machine|crunch|15|طحن البطن على الجهاز|Ab crunch machine
ccr|abs|cable|crunch|15|طحن البطن بالكابل|Cable crunch
twist|obliques|body|crunch|0|التفاف الجذع|Russian twist
chop|obliques|cable|row|10|قطع الخشب بالكابل|Cable woodchop
rot|obliques|machine|row|15|جهاز دوران الجذع|Rotary torso
row|lats|barbell|row|20|التجديف بالبار|Barbell row
dbr|lats|dumbbell|row|10|التجديف بذراع واحدة بالدمبل|One-arm dumbbell row
mpd|lats|machine|pulldown|25|سحب علوي على الجهاز|Lat pulldown machine
mrow|lats|machine|srow|20|التجديف الجالس على الجهاز|Seated row machine
lpd|lats|cable|pulldown|25|السحب العلوي بالكابل|Lat pulldown
crow|lats|cable|srow|25|التجديف الجالس بالكابل|Seated cable row
pull|lats|body|pull|0|تمرين العقلة|Pull-up
dl|lower|barbell|hinge|30|الرفعة الرومانية بالبار|Romanian deadlift
bext|lower|machine|hinge|20|جهاز أسفل الظهر|Back extension machine
ext|lower|body|hinge|0|تمديد الظهر (هايبر إكستنشن)|Hyperextension
hip|glutes|barbell|hinge|30|دفع الحوض بالبار|Hip thrust
mhip|glutes|machine|hinge|30|دفع الحوض على الجهاز|Hip thrust machine
kb|glutes|cable|hinge|10|ركلة الأرداف بالكابل|Cable glute kickback
brg|glutes|body|hinge|0|جسر الأرداف|Glute bridge
sq|quads|barbell|squat|20|القرفصاء بالبار|Barbell squat
gob|quads|dumbbell|squat|10|القرفصاء الكأسي بالدمبل|Goblet squat
le|quads|machine|legext|20|تمديد الركبة على الجهاز|Leg extension
lp|quads|machine|legpress|40|ضغط الساقين على الجهاز|Leg press
hack|quads|machine|squat|20|القرفصاء على جهاز هاك|Hack squat
air|quads|body|squat|0|القرفصاء بوزن الجسم|Air squat
lc|hams|machine|legcurl|20|ثني الركبة نائمًا على الجهاز|Lying leg curl
slc|hams|machine|legcurl|20|ثني الركبة جالسًا على الجهاز|Seated leg curl
rdl|hams|dumbbell|hinge|12|الرفعة الرومانية بالدمبل|Dumbbell RDL
bdl|hams|barbell|hinge|30|الرفعة بالساقين المستقيمتين|Stiff-leg deadlift
ccl|hams|cable|legcurl|10|ثني الركبة بالكابل|Cable leg curl
calf|calves|machine|calf|30|رفع السمانة واقفًا على الجهاز|Standing calf raise machine
scalf|calves|machine|calf|20|رفع السمانة جالسًا على الجهاز|Seated calf raise machine
smc|calves|barbell|calf|20|رفع السمانة بالبار|Barbell calf raise
bcalf|calves|body|calf|0|رفع السمانة بوزن الجسم|Bodyweight calf raise`.split('\n').map(l=>{const [id,m,eq,move,kg,ar,en]=l.split('|');return{id,m,eq,move,kg:+kg,n:[ar,en]}});
const ex=id=>EX.find(e=>e.id===id);

/* ==============================================================
   3. شرح العضلات (MI) وخطوات أداء كل حركة (STEP)
   ============================================================== */

const MI={
chest:['Pectoralis major',['تملأ الجزء الأمامي من الجذع وتشدّه وتقوّي الدفع.','Fills out the front of the torso and strengthens pushing.'],['لا تُبعد المرفقين كثيرًا، وثبّت لوحي الكتف على المقعد.','Don’t flare the elbows; keep shoulder blades set.']],
shoulders:['Deltoid',['تمنح الكتف عرضًا وتحمي المفصل.','Widens the shoulders and supports the joint.'],['لا تتأرجح، واستخدم وزنًا تتحكم به.','No swinging; use a weight you control.']],
traps:['Trapezius',['تقوّي الرقبة وأعلى الظهر وتحسّن قوامك.','Strengthens neck and upper back, helps posture.'],['ارفع للأعلى مباشرة دون تدوير الكتف.','Shrug straight up, no rolling.']],
biceps:['Biceps brachii',['تكبّر مقدمة الذراع وتقوّي السحب.','Builds the front of the arm and pulling strength.'],['لا تحرّك المرفق ولا الظهر.','Keep elbows and back still.']],
triceps:['Triceps brachii',['أكثر عضلة تزيد حجم الذراع وتقوّي الدفع.','Adds most arm size and pushing power.'],['ثبّت العضد ومدّد المرفق بالكامل.','Fix the upper arm and fully extend.']],
forearms:['Flexors & extensors',['قبضة أقوى تفيدك في جميع تمارين السحب.','Stronger grip for every pull.'],['حركة بطيئة ووزن خفيف.','Slow and light.']],
abs:['Rectus abdominis',['تشدّ البطن وتثبّت الجذع. ولظهور تحديد العضلات يلزم أيضًا انخفاض نسبة الدهون.','Firms and braces the trunk. Visible abs also need low body fat.'],['لا تشدّ رقبتك بيديك.','Don’t pull on your neck.']],
obliques:['Obliques',['تشدّ الجانبين وتقوّي دوران الجسم.','Firms the sides and strengthens rotation.'],['أدر الجذع لا الذراعين.','Rotate from the trunk, not the arms.']],
lats:['Latissimus dorsi',['توسّع الظهر وتمنحه شكل V وتحسّن القوام.','Widens the back, V shape, better posture.'],['اسحب بمرفقيك لا بيديك.','Pull with your elbows.']],
lower:['Erector spinae',['تقوّي أسفل الظهر وتساعدك على الرفع بأمان.','Strengthens the lower back for safer lifting.'],['لا تقوّس ظهرك، وابدأ بوزن خفيف.','Don’t round the back; start light.']],
glutes:['Gluteus maximus',['تشدّ الأرداف وتقوّي الجري والنهوض.','Shapes the glutes and powers running and standing.'],['اضغط على العضلة ثانية في الأعلى.','Squeeze for a second at the top.']],
quads:['Quadriceps',['تكبّر مقدمة الفخذ وتشدّها وتحمي الركبة.','Builds the front thigh and supports the knee.'],['اجعل الركبة باتجاه أصابع القدم.','Knees track over toes.']],
hams:['Hamstrings',['تشدّ الفخذ الخلفي وتوازن قوة الركبة.','Firms the back thigh and balances the knee.'],['أنزل ببطء.','Lower slowly.']],
calves:['Gastrocnemius & soleus',['تشدّ السمانة وتقوّي الكاحل.','Shapes the calves and strengthens the ankle.'],['توقّف قليلًا في الأعلى والأسفل.','Pause at top and bottom.']]};
const STEP={press:[['استلقِ على المقعد وقدماك ثابتتان','Lie on the bench, feet planted'],['أنزل الوزن ببطء إلى مستوى صدرك','Lower slowly to chest level'],['ادفع للأعلى وازفر','Press up and breathe out']],push:[['اضبط المقعد على مستوى صدرك','Set the seat to chest height'],['ادفع للأمام دون قفل المرفقين','Push without locking elbows'],['عد ببطء','Return slowly']],pushup:[['اجعل جسمك خطًا مستقيمًا','Keep a straight line'],['انزل حتى يقترب صدرك من الأرض','Lower until the chest nears the floor'],['ادفع للأعلى','Push back up']],overhead:[['شدّ عضلات البطن','Brace your abs'],['ادفع الوزن فوق رأسك','Press overhead'],['أنزل الوزن بتحكم','Lower with control']],raise:[['قف منتصبًا','Stand tall'],['ارفع دون تأرجح','Raise without swinging'],['أنزل ببطء','Lower slowly']],curl:[['مرفقاك بجانب جسمك','Elbows at your sides'],['اثنِ المرفق للأعلى','Curl up'],['مدّد بالكامل ببطء','Lower fully']],pushdown:[['ثبّت مرفقك','Lock elbows in place'],['مدّد ذراعيك للأسفل','Extend down'],['عد حتى الزاوية القائمة','Return to 90 degrees']],squat:[['ساقاك بعرض الكتفين','Feet shoulder width'],['انزل كأنك تجلس، وظهرك مستقيم','Sit back, back straight'],['ادفع الأرض وارتفع','Drive up']],hinge:[['ظهرك مستقيم','Neutral back'],['اثنِ من مفصل الحوض','Hinge at the hips'],['اصعد وشدّ العضلة','Come up and squeeze']],row:[['صدرك مرفوع','Chest proud'],['اسحب نحو جسمك','Pull toward your body'],['عد ببطء','Return slowly']],pull:[['أمسك بعرض أوسع قليلًا من الكتفين','Grip just wider than shoulders'],['اسحب بمرفقيك','Pull with elbows'],['مدّد ببطء','Extend slowly']],crunch:[['ثبّت أسفل ظهرك','Keep lower back steady'],['قرّب صدرك من حوضك','Curl ribs to hips'],['عد بهدوء','Return gently']],calf:[['ضع مقدمة قدميك على الحافة','Balls of feet on the edge'],['ارفع إلى أقصى مدى','Rise fully'],['انزل حتى تشعر بالتمدد','Lower into a stretch']],pulldown:[['اجلس وثبّت فخذيك تحت المسند','Sit and lock your thighs under the pad'],['اسحب القضيب إلى أعلى صدرك بمرفقيك','Pull the bar to your upper chest with your elbows'],['ارجع ببطء مع تمدد الظهر','Return slowly with a full stretch']],srow:[['اجلس وصدرك مرفوع وقدماك على المسند','Sit tall, feet on the plate'],['اسحب المقبض نحو بطنك','Pull the handle to your abdomen'],['ارجع ببطء دون ميل الجسم','Return slowly without leaning']],legpress:[['ضع قدميك بعرض الكتفين على المنصة','Feet shoulder-width on the platform'],['ادفع المنصة دون قفل الركبتين','Push without locking the knees'],['عد ببطء حتى زاوية مريحة','Return slowly to a comfortable angle']],legext:[['اضبط المسند فوق الكاحل','Pad just above the ankles'],['مدّد ساقيك','Extend the knees'],['أنزل ببطء','Lower slowly']],legcurl:[['ثبّت الحوض','Keep hips down'],['اثنِ ركبتيك','Curl the heels'],['عد ببطء','Return slowly']]};
