/* ==============================================================
   الرسومات: حركة التمارين وخريطة الجسم

   المحتويات:
   1. رسوم التمارين المتحركة (الشخصية والأجهزة)
   2. خريطة الجسم: الرسم الأمامي والخلفي والجانبي، الألياف، الأعصاب، والراس X
   ============================================================== */


/* ==============================================================
   1. رسوم التمارين المتحركة (الشخصية والأجهزة)
   ============================================================== */

/* stick-figure moves: head,shoulder,elbow,hand,hip,knee,foot */
const up=[100,40,100,62,103,88,108,108,100,112,102,145,104,178];
const MV={
pulldown:[[92,48,92,70,108,40,120,10,92,140,130,136,132,178],[92,48,92,70,84,96,110,70,92,140,130,136,132,178]],
srow:[[66,48,66,70,100,88,134,100,60,140,106,122,142,152],[66,48,66,70,72,98,98,106,60,140,106,122,142,152]],
legpress:[[34,122,48,134,60,148,74,150,66,152,104,116,146,138],[34,122,48,134,60,148,74,150,66,152,107,124,147,95]],
legext:[[90,50,90,72,94,104,116,116,95,126,138,128,138,174],[90,50,90,72,94,104,116,116,95,126,138,128,184,126]],
curl:[[...up.slice(0,6),106,112,...up.slice(8)],[...up.slice(0,6),122,66,...up.slice(8)]],
pushdown:[[100,40,100,62,104,90,124,80,100,112,102,145,104,178],[100,40,100,62,104,90,108,116,100,112,102,145,104,178]],
overhead:[[100,40,100,62,118,80,112,56,100,112,102,145,104,178],[100,40,100,62,108,34,108,8,100,112,102,145,104,178]],
raise:[[...up.slice(0,6),108,112,...up.slice(8)],[100,34,100,54,116,70,138,66,100,112,102,145,104,178]],
press:[[45,132,66,138,84,160,80,126,120,140,150,120,155,175],[45,132,66,138,70,104,72,72,120,140,150,120,155,175]],
push:[[80,50,80,74,62,92,90,88,82,125,122,126,122,175],[80,50,80,74,110,78,140,78,82,125,122,126,122,175]],
pushup:[[48,146,66,150,52,170,70,176,115,160,142,168,170,176],[48,112,66,120,68,148,70,176,115,142,142,159,170,176]],
squat:[[100,40,100,62,116,78,108,62,100,112,102,145,104,178],[112,76,103,96,116,114,110,97,76,142,116,144,104,178]],
hinge:[[100,40,100,62,103,88,106,114,100,112,102,145,104,178],[152,84,134,94,134,120,132,144,82,112,100,144,104,178]],
row:[[146,72,128,84,130,112,132,140,84,112,104,142,100,178],[146,72,128,84,104,90,116,112,84,112,104,142,100,178]],
pull:[[100,82,100,100,102,70,104,40,100,148,112,168,100,186],[100,48,100,66,122,66,104,40,100,114,112,136,100,156]],
crunch:[[40,166,62,168,70,150,52,160,112,170,140,136,162,172],[70,126,82,142,98,132,80,122,112,170,140,136,162,172]],
calf:[[...up],[100,28,100,50,103,76,108,96,100,100,102,133,104,170]],
legcurl:[[100,40,100,62,116,86,130,84,100,112,102,145,104,178],[100,40,100,62,116,86,130,84,100,112,102,145,74,132]]};
function fig(move,size,eq=''){return `<svg class="mv" data-eq="${eq}" data-m="${move}" viewBox="0 0 200 195" width="${size}" style="max-width:100%;direction:ltr" role="img" aria-label="${t('رسم متحرك للتمرين','Exercise animation')}"></svg>`}
const eio=x=>(1-Math.cos(Math.PI*x))/2;
function phase(now){const u=(now%3000)/3000;return u<.38?eio(u/.38):u<.5?1:u<.88?1-eio((u-.5)/.38):0}
function skel(p){const [hx,hy,sx,sy,ex_,ey,wx,wy,px,py,kx,ky,fx,fy]=p,dir=(kx-px)<-3?-1:1;
 return [[`M${hx} ${hy+11}L${sx} ${sy}`,6],[`M${sx} ${sy}L${px} ${py}`,19],[`M${sx} ${sy}L${ex_} ${ey}`,11],[`M${ex_} ${ey}L${wx} ${wy}`,9],[`M${px} ${py}L${kx} ${ky}`,16],[`M${kx} ${ky}L${fx} ${fy}`,11],[`M${fx} ${fy}L${fx+dir*11} ${fy+1}`,7]]}
function drawFig(el,now){
 const [a,b]=MV[el.dataset.m],k=phase(now),p=a.map((v,i)=>v+(b[i]-v)*k);
 const [hx,hy,sx,sy,ex_,ey,wx,wy,px,py,kx,ky,fx,fy]=p;
 const G=gear(el.dataset.eq,el.dataset.m,wx,wy,px,py,fx,fy);
 const sk=skel(p),ghost=[a,b].map(q=>`<path d="M${q[2]} ${q[3]}L${q[8]} ${q[9]}L${q[10]} ${q[11]}L${q[12]} ${q[13]}M${q[2]} ${q[3]}L${q[4]} ${q[5]}L${q[6]} ${q[7]}" fill="none" stroke="var(--mintink)" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round" opacity=".5"/>`).join('');
 const sh=Math.max(14,(fx+px)/2);
 el.innerHTML=`${G[0]}<path d="M10 188H190" stroke="var(--line)" stroke-width="3" stroke-linecap="round"/><ellipse cx="${(px+fx)/2}" cy="188" rx="34" ry="3.5" fill="var(--line)" opacity=".55"/>${ghost}<g fill="none" stroke-linecap="round" stroke-linejoin="round">${sk.map(([d,w])=>`<path d="${d}" stroke="var(--ink)" stroke-width="${w+5}"/>`).join('')}${sk.map(([d,w])=>`<path d="${d}" stroke="var(--card)" stroke-width="${w}"/>`).join('')}</g><circle cx="${hx}" cy="${hy}" r="12.5" fill="var(--card)" stroke="var(--peach)" stroke-width="3.5"/>${G[1]}`;
}
/* returns [behind, in front] */
function gear(eq,m,wx,wy,px,py,fx,fy){const g=gear0(eq,m,wx,wy,px,py,fx,fy);if(m==='press'){const bn=`<path d="M30 154H138M46 154V188M122 154V188" fill="none" stroke="var(--line)" stroke-width="7" stroke-linecap="round"/>`;g[0]=bn+g[0]}return g}
function gear0(eq,m,wx,wy,px,py,fx,fy){
 const LN=(d,w=4,c='var(--line)')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const stack=x=>[0,1,2,3,4,5].map(i=>`<rect x="${x}" y="${24+i*26}" width="22" height="20" rx="3" fill="none" stroke="var(--line)" stroke-width="3"/>`).join('');
 const seat=LN(`M${px-20} ${py+8}H${px+16}M${px-2} ${py+8}V188`,6);
 if(eq!=='body'&&m==='pulldown')return [stack(168)+LN('M150 8H190M150 8V16',6)+seat+LN(`M${px+6} ${py-10}H${px+46}`,7),LN(`M150 14L${wx} ${wy}`,2,'var(--mintink)')+LN(`M${wx-16} ${wy}H${wx+16}`,5,'var(--mintink)')];
 if(eq!=='body'&&m==='srow')return [stack(168)+seat+LN(`M${fx+4} ${fy-20}V${fy+12}`,6),LN(`M${wx} ${wy}L172 100`,2,'var(--mintink)')+LN(`M${wx} ${wy-8}V${wy+8}`,5,'var(--mintink)')];
 if(m==='legpress')return [LN('M52 178L172 78',5)+LN(`M${px-6} ${py+8}L${px-38} ${py-26}`,7),LN(`M${fx-8} ${fy-12}L${fx+8} ${fy+12}`,9,'var(--mintink)')];
 const L=(d,w=4,c='var(--mintink)')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
 const dot=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="var(--mintink)" stroke-width="4"/>`;
 const leg=/legext|legcurl|calf/.test(m),x=leg?fx:wx,y=leg?fy:wy;
 if(eq==='barbell')return ['',dot(wx,wy,15)+dot(wx,wy,4)];
 if(eq==='dumbbell')return ['',L(`M${wx-11} ${wy}H${wx+11}`)+L(`M${wx-13} ${wy-8}V${wy+8}M${wx+13} ${wy-8}V${wy+8}`,6)];
 if(eq==='cable'){const top=m==='pushdown'||m==='pull'||m==='crunch'||m==='overhead'&&0;const ay=top?14:176;return [L(`M188 10V188`,5,'var(--line)')+dot(182,ay,6),L(`M182 ${ay}L${x} ${y}`,2)+dot(x,y,5)]}
 if(eq==='machine'){const seat=py<160&&m!=='calf';const pad=m==='calf'?LN(`M${wx-20} ${wy-14}H${wx+14}`,8)+LN(`M${fx-30} ${fy+8}H${fx+16}`,7):m==='squat'?LN(`M${px-14} ${py+16}L${wx-14} ${wy-10}`,8)+LN(`M${fx-14} ${fy+8}H${fx+18}`,7):'';return [stack(170)+LN('M160 188H196',6)+pad+(seat?L(`M${px-18} ${py+10}H${px+14}M${px-2} ${py+10}V188`,6,'var(--line)')+L(`M${px-20} ${py+8}L${px-26} ${py-52}`,6,'var(--line)'):''),L(`M186 ${leg?150:70}L${x} ${y}`,4)+dot(x,y,9)]}
 return m==='pull'?[L('M60 36H150',5),'']:['',''];
}
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
(function loop(n){document.querySelectorAll('.mv').forEach(e=>drawFig(e,still?1020:n));requestAnimationFrame(loop)})(0);

/* ==============================================================
   2. خريطة الجسم: الرسم الأمامي والخلفي والجانبي، الألياف، الأعصاب، والراس X
   ============================================================== */

/* body map, drawn on a 200x420 sheet */
const mir=d=>d.replace(/([MLQC])([^MLQCZ]*)/g,(m,c,n)=>{const a=n.trim().split(/[ ,]+/).map(Number);for(let i=0;i<a.length;i+=2)a[i]=200-a[i];return c+a.join(' ')});
const both=(m,d)=>[[m,d],[m,mir(d)]];
const hp=(sx,sy,S)=>{let d=`M${sx} ${sy}`;S.forEach(s=>d+=`C${s.join(' ')}`);const P=[[sx,sy],...S.map(s=>[s[4],s[5]])];for(let i=S.length-1;i>=0;i--){const s=S[i],p=P[i];d+=`C${200-s[2]} ${s[3]} ${200-s[0]} ${s[1]} ${200-p[0]} ${p[1]}`}return d+'Z'};
const OUT=hp(107,60,[[107,61,107,62,107,64],[120,66,136,68,146,76],[154,80,158,92,156,104],[156,122,158,140,158,152],[160,170,164,192,166,214],[168,224,160,232,154,228],[152,214,148,196,146,178],[145,164,143,150,142,138],[141,120,138,106,136,98],[134,120,130,150,128,176],[128,196,138,210,138,230],[138,262,134,285,130,306],[132,322,136,336,134,352],[132,372,126,386,124,396],[124,404,140,404,138,410],[130,411,118,411,112,410],[112,404,112,398,111,392],[112,372,111,352,110,330],[108,312,108,290,106,266],[104,252,101,240,100,232]]);
const fa=['forearms','M148 160C154 160 158 168 160 184C161 194 162 204 162 210C157 210 152 204 150 196C148 186 147 172 148 160Z'];
const front=[...both('traps','M107 60C118 62 130 66 138 73C134 78 124 80 114 80L107 70Z'),...both('shoulders','M136 72C146 72 152 80 154 92C155 100 154 106 154 110C148 108 142 104 138 98C135 88 134 80 136 72Z'),...both('chest','M102 84C112 80 126 82 136 90C136 102 130 114 118 116C110 116 104 112 102 106Z'),...both('biceps','M143 108C149 108 154 114 154 126C154 138 153 146 151 150C147 152 144 148 143 140C142 130 142 118 143 108Z'),...both(...fa),['abs','M91 118C96 116 104 116 109 118C111 140 110 170 106 192C103 198 97 198 94 192C90 170 89 140 91 118Z'],...both('obliques','M112 120C118 122 124 128 127 140C128 156 127 170 126 180C120 184 114 182 112 176C114 160 113 140 112 120Z'),...both('quads','M104 238C114 232 130 236 135 244C136 262 132 284 128 298C122 304 114 304 110 298C108 280 106 258 104 238Z'),...both('calves','M112 318C120 314 130 316 132 324C133 340 130 356 126 372C122 378 116 378 113 372C111 354 110 334 112 318Z')];
const back=[['traps','M100 62C108 62 124 66 138 74C134 84 120 92 108 100C104 120 102 138 100 150C98 138 96 120 92 100C80 92 66 84 62 74C76 66 92 62 100 62Z'],...both('shoulders','M136 72C146 72 152 80 154 92C155 100 154 106 154 110C148 108 142 104 138 98C135 88 134 80 136 72Z'),...both('lats','M106 104C118 100 130 100 134 104C134 124 130 150 124 170C116 176 108 172 105 164C106 140 106 120 106 104Z'),['lower','M92 172C96 168 104 168 108 172C112 180 112 196 108 204L92 204C88 196 88 180 92 172Z'],...both('triceps','M143 106C150 106 155 112 155 124C155 136 153 146 151 152C146 152 143 146 142 138C142 126 142 116 143 106Z'),...both(...fa),...both('glutes','M102 208C112 204 130 208 136 220C138 232 130 246 118 246C108 244 102 236 102 226Z'),...both('hams','M105 254C114 252 128 254 133 260C134 276 131 292 127 302C121 306 113 306 110 300C108 282 106 270 105 254Z'),...both('calves','M110 314C118 308 130 310 133 320C135 336 132 352 127 366C123 372 116 372 113 366C110 350 108 330 110 314Z')];
const SIDE='M94 54C94 62 90 68 84 74C76 84 74 100 76 116C78 132 84 148 84 166C82 182 74 196 76 214C78 232 86 246 90 262C88 282 88 292 90 304C86 322 84 338 90 354C94 370 96 384 96 394C94 402 90 406 90 410L140 410C142 402 132 398 120 396C116 394 114 388 114 380C114 362 118 340 120 322C124 312 128 300 128 290C128 270 130 262 128 242C126 228 128 214 126 202C130 192 130 178 124 160C132 140 138 122 134 106C130 94 124 86 118 82C112 74 110 64 110 54Z';
const SARM='M96 76C112 72 120 84 118 100C118 126 120 144 118 160C118 180 116 200 114 214C112 224 104 226 102 218C100 200 98 180 98 160C96 140 92 112 96 76Z';
const side=[['traps','M88 66C96 64 106 66 110 72C104 82 92 86 82 84C82 76 84 70 88 66Z'],['chest','M116 88C126 92 134 104 132 120C126 126 118 124 114 116C112 106 112 96 116 88Z'],['lats','M80 104C88 104 94 112 96 126C96 142 94 152 90 160C84 150 80 134 80 120Z'],['abs','M114 150C122 146 128 152 128 170C128 186 126 198 120 204C116 198 114 182 114 150Z'],['glutes','M76 190C84 184 98 188 104 200C106 214 98 228 88 228C80 222 74 206 76 190Z'],['quads','M108 220C118 216 128 224 128 244C128 266 124 286 118 300C112 300 108 292 106 276C104 256 104 236 108 220Z'],['hams','M80 236C88 234 98 240 100 256C100 272 98 288 94 300C88 298 84 288 84 270C82 256 80 246 80 236Z'],['calves','M88 316C96 312 104 318 104 332C104 348 102 362 98 372C92 372 88 362 86 346C85 334 86 324 88 316Z'],['_arm',SARM],['shoulders','M96 76C108 72 118 80 118 96C112 100 104 98 98 96C96 90 95 82 96 76Z'],['biceps','M110 108C118 108 120 120 118 140C114 146 110 142 108 132Z'],['triceps','M98 104C106 104 108 118 108 136C106 144 100 146 98 140C96 126 96 114 98 104Z'],['forearms','M102 164C110 162 116 168 114 190C113 204 110 212 106 212C102 204 100 184 102 164Z']];
const VIEWS=[{p:front,o:OUT,n:['أمامي','Front']},{p:side,o:SIDE,n:['جانب أيمن','Right side']},{p:back,o:OUT,n:['خلفي','Back']},{p:side,o:SIDE,n:['جانب أيسر','Left side'],f:1}];
const nums=d=>(d.match(/-?\d+(\.\d+)?/g)||[]).map(Number);
const bb=d=>{const n=nums(d),xs=n.filter((_,i)=>!(i%2)),ys=n.filter((_,i)=>i%2);return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)]};
/* fibre style per muscle: [kind, angle|origin fractions] ; p=parallel (deg from vertical), f=fan from (fx,fy) fractions of the box (fx: 0 centre-side, 1 outer-side) */
const FB={traps:['f',.1,0],shoulders:['f',.5,0],chest:['f',1,.4],biceps:['p',4],triceps:['p',-4],forearms:['p',6],abs:['p',0],obliques:['p',-28],lats:['f',1,0],lower:['p',0],glutes:['p',-32],quads:['p',3],hams:['p',-3],calves:['p',2]};
function fibers(d,m){const [x0,y0,x1,y1]=bb(d),w=x1-x0,h=y1-y0,cx=(x0+x1)/2,left=cx<100&&!['abs','lower','traps'].includes(m)||(m==='traps'&&cx<100&&w<40),f=FB[m]||['p',0];let o='';
 if(f[0]==='p'){const a=(left?-f[1]:f[1])*Math.PI/180,step=3.6,L=h+w,n=Math.ceil((w+h)/step);for(let k=-n;k<=n;k++){const bx=cx+k*step,by=(y0+y1)/2;o+=`M${bx-Math.sin(a)*L} ${by-Math.cos(a)*L}L${bx+Math.sin(a)*L} ${by+Math.cos(a)*L}`}}
 else{const fx=left?1-f[1]:f[1],ox=x0+w*(f[1]===undefined?.5:(left?1-f[1]:f[1])),oy=y0+h*f[2],N=6;for(let k=0;k<=N;k++){const u=k/N;const tx=u<.5?x0+w*(u*2):x1,ty=u<.5?y1:y1-h*((u-.5)*2);o+=`M${ox} ${oy}L${tx} ${ty}M${ox} ${oy}L${x0+w*u} ${y1}`}}
 if(m==='abs')o+=`M100 ${y0}V${y1}`+[.25,.5,.75].map(u=>`M${x0+2} ${y0+h*u}Q100 ${y0+h*u+4} ${x1-2} ${y0+h*u}`).join('');
 return o}
const both2=d=>d+mir(d);
const NV={front:both2('M100 76C116 76 130 80 140 88C148 100 150 120 150 150C152 176 156 196 158 212M100 100C112 98 122 100 130 108M100 128C112 126 122 128 128 138M100 156C110 155 118 158 124 166M100 200C110 212 118 226 120 246C122 272 120 296 120 320C122 346 120 370 118 396')+'M100 64V204',
 back:both2('M100 76C116 76 130 80 140 88C148 100 150 120 150 150C152 176 156 196 158 212M100 104C112 102 124 104 132 112M100 132C112 130 122 132 128 142M100 160C110 159 118 162 124 170M100 206C110 214 118 228 120 250C122 274 120 298 120 324C122 348 120 372 118 396')+'M100 62V210'+[70,82,94,106,118,130,142,154,166,178,190,202].map(y=>`M95 ${y}H105`).join(''),
 side:'M92 62C86 90 90 130 94 170C94 190 96 200 100 210M104 80C112 110 112 150 108 200M100 212C104 240 110 270 112 300C108 330 106 360 104 394M94 100C100 98 110 100 114 106M94 140C100 138 108 142 112 148'};
const NODES={front:[[140,88],[150,150],[158,212],[120,246],[120,320],[130,108],[128,138]],back:[[140,88],[150,150],[158,212],[120,250],[120,324],[132,112],[128,142]],side:[[108,200],[112,300],[104,394],[112,148]]};
function nerveLayer(v){const V=VIEWS[v],k=V.o===SIDE?'side':V.p===front?'front':'back';const nd=NODES[k].flatMap(([x,y])=>V.o===SIDE?[[x,y]]:[[x,y],[200-x,y]]);return `<g class="nrv" pointer-events="none"><path d="${NV[k]}"/>${nd.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>`}
/* the head is a small floating X (the logo mark), with a gap above the neck */
const headX=(x,y)=>{const d=`M${x-13} ${y-13}L${x+13} ${y+13}M${x+13} ${y-13}L${x-13} ${y+13}`;return `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="var(--mintink)" stroke-width="9"/><path d="${d}" stroke="var(--card)" stroke-width="4.6"/></g>`};
function bodySVG(v,sel,h){const V=VIEWS[v],sd=V.o===SIDE,id='c'+v+(Math.random()*1e5|0),nv=S.nerves!==false;
 const defs=V.p.filter(([m])=>m!=='_arm').map(([m,d],i)=>`<clipPath id="${id}_${i}"><path d="${d}"/></clipPath>`).join('');
 let ci=-1;
 return `<svg class="stage" viewBox="-12 0 224 372" height="${Math.round(h*.88)}" style="direction:ltr" role="img" aria-label="${t('خريطة العضلات','Muscle map')}: ${tr(V.n)}"><defs>${defs}</defs><g ${V.f?'transform="matrix(-1 0 0 1 200 0)"':''}><g transform="translate(100 0) scale(${sd?1.22:1.2} .86) translate(-100 0)"><path class="body" d="${V.o}"/>${V.p.map(([m,d])=>{if(m==='_arm')return `<path class="body" d="${d}"/>`;ci++;return `<path class="mus ${m===sel?'sel':''}" data-a="mus" data-v="${m}" tabindex="0" d="${d}"><title>${tr(M[m][0])}</title></path><path class="fib" clip-path="url(#${id}_${ci})" d="${fibers(d,m)}"/>`}).join('')}${nv?nerveLayer(v):''}</g>${headX(sd?107:100,25)}</g></svg>`}
function zoom(m){const V=[front,back].find(v=>v.some(p=>p[0]===m)),d=V.find(p=>p[0]===m)[1];const n=(d.match(/-?\d+(\.\d+)?/g)).map(Number),xs=n.filter((_,i)=>!(i%2)),ys=n.filter((_,i)=>i%2);const x=Math.min(...xs)-6,y=Math.min(...ys)-6,w=Math.max(...xs)-x+6,hh=Math.max(...ys)-y+6;return `<svg viewBox="${x} ${y} ${w} ${hh}" width="120" height="120" aria-hidden="true" style="direction:ltr"><path d="${d}" fill="var(--peach)" stroke="var(--peachink)" stroke-width="${w/70}"/><path d="${fibers(d)}" fill="none" stroke="var(--peachink)" stroke-width="${w/110}"/></svg>`}
