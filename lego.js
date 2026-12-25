// Инструкция в стиле LEGO: рамка с деталями, номер шага, рисунок с красными стрелками.
'use strict';
const $=i=>document.getElementById(i),Q=new URLSearchParams(location.search);
/* ---------- рисунки деталей ---------- */
const FC=['#eab676','#c98a45','#a96f33'],INK='stroke="#14181b" stroke-width="1.3" stroke-linejoin="round"';
// коробка в изометрии: a — вправо-вверх, b — вправо-вниз, c — вверх (пиксели)
const pt=([a,b,c])=>[(a+b)*.87,(b-a)*.42-c],poly=(l,f)=>{l.forEach(p=>ext.push(pt(p)));return'<polygon points="'+l.map(p=>pt(p).map(v=>v.toFixed(1)).join()).join(' ')+'" fill="'+f+'" '+INK+'/>'};
let ext=[];
const cube=(a0,b0,c0,a,b,c)=>poly([[a0,b0+b,c0],[a0+a,b0+b,c0],[a0+a,b0+b,c0+c],[a0,b0+b,c0+c]],FC[1])+poly([[a0,b0,c0],[a0,b0+b,c0],[a0,b0+b,c0+c],[a0,b0,c0+c]],FC[2])+poly([[a0,b0,c0+c],[a0+a,b0,c0+c],[a0+a,b0+b,c0+c],[a0,b0+b,c0+c]],FC[0]);
const svg=f=>{ext=[];const o=f(),x=ext.map(p=>p[0]),y=ext.map(p=>p[1]),l=Math.min(...x)-1,t=Math.min(...y)-1,w=Math.max(...x)-l+1,h=Math.max(...y)-t+1;return'<svg width="'+w.toFixed(0)+'" height="'+h.toFixed(0)+'" viewBox="'+[l,t,w,h].map(v=>v.toFixed(1)).join(' ')+'" aria-hidden="true">'+o+'</svg>'};
const bar=(L,w,t)=>svg(()=>cube(0,0,0,L*.62,w*2,t*2));
const cloth=(w,h,n)=>svg(()=>{let o='';for(let i=0;i<n;i++)o+=poly([[w*i/n,0,0],[w*(i+1)/n,0,0],[w*(i+1)/n,h,0],[w*i/n,h,0]],i%2?'#d3222a':'#fff').replace(INK,'');return o+poly([[0,0,0],[w,0,0],[w,h,0],[0,h,0]],'none')});
const screw=L=>{const l=L*.75,W=l+9;return'<svg width="'+W+'" height="16" viewBox="0 0 '+W+' 16" aria-hidden="true"><path d="M1 2l6 4v4l-6 4z" fill="#c3cad0" '+INK+'/><path d="M7 5.5H'+(l-3)+'L'+(l+7)+' 8L'+(l-3)+' 10.500H7z" fill="#c3cad0" '+INK+'/><path d="'+Array.from({length:Math.floor((l-12)/5)},(_,i)=>'M'+(12+i*5)+' 4l2.500 8').join('')+'" '+INK+' fill="none"/></svg>'};
const P={
 leg:['5×5×72 см',bar(72,5,5)],board:['16×3×120 см',bar(120,14,3)],long:['8×2×103 см',bar(103,2,8)],short:['8×2×63 см',bar(63,2,8)],
 crate:['33×20×20 см',svg(()=>{const w=42,d=25,h=25;let o=cube(0,0,0,w,d,h)+poly([[2.5,d,2.5],[w-2.5,d,2.5],[w-2.5,d,h-2.5],[2.5,d,h-2.5]],'#5b3514');for(const c of[1,2])o+=poly([[0,0,h*c/3],[0,d,h*c/3]],'none');return o})],
 post:['4×4×168 см',bar(168,4,4)],ridge:['4×4×106 см',bar(106,4,4)],brace:['4×2×100 см',bar(100,2,4)],rear:['5×2×98 см',bar(98,2,5)],front:['2×2×98 см',bar(98,2,2)],arm:['4×2×32 см',bar(32,2,4)],
 awn:['94×51 см',cloth(56,31,11)],cloth:['114×115 см',cloth(50,50,13)],
 s80:['5×80 мм',screw(80)],s50:['4×50 мм',screw(50)],s35:['3,5×35 мм',screw(35)],s16:['3,5×16 мм',screw(22)],
 ang:['40×40 мм','<svg width="38" height="36" viewBox="0 0 38 36" aria-hidden="true"><path d="M3 2l10 4v18l22 5-9 5L3 28z" fill="#c3cad0" '+INK+'/><path d="M13 24l-10 4" '+INK+'/><circle cx="8" cy="12" r="2" '+INK+' fill="#fff"/><circle cx="24" cy="29.500" r="2" '+INK+' fill="#fff"/></svg>'],
 stap:['скоба','<svg width="30" height="22" viewBox="0 0 30 22" aria-hidden="true"><path d="M4 20V4h22v16" fill="none" stroke="#14181b" stroke-width="5"/><path d="M4 19V4h22v15" fill="none" stroke="#c3cad0" stroke-width="2.400"/></svg>']};
const it=([k,q])=>'<div class="it">'+P[k][1]+'<span><b>'+q+'×</b> '+P[k][0]+'</span></div>';
/* ---------- страницы ---------- */
const fab=(p,w,cut)=>'<div class="it">'+flat(p,w)+'<span>Вырезать <b>'+cut+'</b></span></div>';
// p — детали, d — размеры на рисунке [от, до, подпись, сдвиг подписи в пикселях]
const PAGES=[
 {list:()=>'<div class="box big g2 tb"><h2>Стол</h2>'+[['board',5],['leg',4],['long',2],['short',2]].map(it).join('')+'</div>'},
 {list:()=>'<div class="box big g2"><h2>Навес и ящики</h2>'+[['post',2],['ridge',1],['brace',1],['rear',1],['front',1],['arm',2],['crate',2]].map(it).join('')+'</div>'},
 {list:()=>'<div class="box big g1"><h2>Ткань</h2>'+fab(AWN,190,'98×55 см')+fab(CLOTH,270,'118×119 см')+'</div>'},
 {list:()=>'<div class="box big g2 fix"><h2>Крепёж</h2>'+[['s80',18],['s50',30],['s35',2],['s16',8],['ang',2],['stap',16]].map(it).join('')+'</div>'},
 {p:[['leg',4],['short',2],['s80',8]],d:[],a:[[15,0,-54],[15,0,54],[16,0,-54],[16,0,54]]},
 {p:[['long',2],['s80',8]],d:[],a:[[18,0,-30],[18,0,30],[19,0,-30],[19,0,30]]},
 {p:[['board',5],['s50',20]],d:[[[107.5,0,-7],[111,0,-7],'3,5 см',[30,12]]],a:[[0,0,-40],[0,0,40]]},
 {p:[['post',2],['ang',2],['s16',8]],d:[[[-9,82,2],[0,82,2],'9 см',[-24,-8]],[[96,82,2],[111,82,2],'15 см',[26,-10]]],a:[[1,60],[2,60]]},
 {p:[['brace',1],['s50',4]],el:.3,d:[[[106,86,-75],[106,86,-55],'20 см',[30,4]]],a:[[3,0,-30],[3,0,30]]},
 {p:[['ridge',1],['s80',2]],d:[[[-5,82,104],[0,82,104],'5 см',[-8,-10]],[[96,82,104],[101,82,104],'5 см',[8,-10]]],a:[[6,0,-48],[6,0,48]]},
 {p:[['arm',2],['s50',4]],d:[[[104,82,0],[104,82,80],'80 см',[32,0]]],a:[[7,0],[8,0]]},
 {p:[['front',1],['rear',1],['s35',2],['s50',2]],d:[],a:[[9,0,-30],[9,0,30],[10,0,-30],[10,0,30]]},
 {p:[['awn',1],['stap',16]],d:[],a:[[11,97,-30],[11,97,30]]},
 {p:[['cloth',1]],d:[[[-13,-1,-35],[-13,-1,0],'35 см',[-30,4]],[[105,-3,0],[111,-3,0],'6 см',[22,16]]],a:[[12,0,-25,-40],[12,0,25,-40]]},
 {p:[['crate',2]],d:[[[20.3,0,1],[20.3,42.9,1],'43 см',[30,8]],[[101.4,0,1],[101.4,32.8,1],'33 см',[-30,8]]],a:[[13,10],[14,10]]},
 {done:1,d:[[[-9,-10,-75],[111,-10,-75],'120 см',[0,20]],[[120,82,-75],[120,82,97],'172 см',[34,0]]]}];
const FIRST=4,last=PAGES.length-1;
/* ---------- сцена ---------- */
let again=false,page=0,t0=0,dirty=true,W=1,H=1,hold=Q.has('t')?+Q.get('t'):null;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let ren,sc,cam,ctl;
try{ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,alpha:true});if(!THREE.OrbitControls)throw 0}catch(e){$('err').textContent='3D не загрузилось. Проверьте интернет и обновите страницу.';throw e}
ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.outputEncoding=THREE.sRGBEncoding;
sc=new THREE.Scene();cam=new THREE.OrthographicCamera(-1,1,1,-1,1,2000);ctl=new THREE.OrbitControls(cam,$('c'));ctl.enableZoom=ctl.enablePan=false;ctl.maxPolarAngle=1.6;ctl.addEventListener('change',()=>dirty=true);
sc.add(new THREE.AmbientLight(0xffffff,.62));{const l=new THREE.DirectionalLight(0xffffff,.5);l.position.set(.55,1,.8);sc.add(l)}
build(sc);
const L=c=>new THREE.Color(c).convertSRGBToLinear(),mat=c=>new THREE.MeshLambertMaterial({color:L(c)});
const NEW=mat('#f0a848'),NEW2=mat('#d98c34'),OLD=mat('#ead9be'),OLD2=mat('#dcc7a6'),STEEL=mat('#c3cad0'),INKM=new THREE.MeshBasicMaterial({color:0x14181b}),unit=new THREE.BoxGeometry(1,1,1);
for(const m of[M.awn,M.cloth])m.basic=new THREE.MeshBasicMaterial({map:m.map,side:2});
for(const i of[4,5])add(groups[i].g,new THREE.BoxGeometry(2,4,.3),M.steel,0,5.2,.15);
// стол разобран на детали: ножки, короткие и длинные царги, доски
{const T=groups[0],K=T.g.children.filter(m=>m.isMesh),cut=(ids,at,from)=>{const g=new THREE.Group();g.position.copy(T.home);sc.add(g);ids.forEach(i=>g.add(K[i]));groups.push({g,at,home:T.home.clone(),from:V(...from)})};
 cut([5,7],1,[0,24,0]);cut([6,8],1,[0,-24,0]);cut([11,12],1,[0,0,0]);cut([10],2,[0,0,34]);cut([9],2,[0,0,34])}
groups.forEach((o,i)=>{o.at=o.at||(o.step===1?3:i===3?5:o.step===2?4:o.step+3);if(o.line)o.g.remove(o.line);
  const seg=[];o.ms=o.g.children.filter(m=>m.isMesh);
  for(const m of o.ms){m.kind=m.material;m.updateMatrix();const p=new THREE.EdgesGeometry(m.geometry,30).attributes.position;for(let k=0;k<p.count;k+=2){const a=new THREE.Vector3().fromBufferAttribute(p,k).applyMatrix4(m.matrix),b=new THREE.Vector3().fromBufferAttribute(p,k+1).applyMatrix4(m.matrix);seg.push([a,b])}}
  // контур: тонкие чёрные брусочки по рёбрам, толщина одинакова на всех телефонах
  const e=new THREE.InstancedMesh(unit,INKM,seg.length),q=new THREE.Quaternion(),z=new THREE.Vector3(0,0,1),r=o.ms.length>8?.32:.45;
  seg.forEach(([a,b],k)=>{const d=b.clone().sub(a),l=d.length();q.setFromUnitVectors(z,d.normalize());e.setMatrixAt(k,new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),q,new THREE.Vector3(r,r,l+r)))});e.frustumCulled=false;o.g.add(e);
  o.box=new THREE.Box3();for(const m of o.ms){m.geometry.computeBoundingBox();o.box.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrix))}o.box.applyMatrix4(new THREE.Matrix4().makeRotationY(o.g.rotation.y))});
const stepOf=n=>PAGES[n].done?99:n-FIRST+1;
function frameCam(){const pg=PAGES[page],s=stepOf(page),az=.6,el=pg.el||.46,T=V(51,45,0),dir=new THREE.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));
  cam.position.copy(T).addScaledVector(dir,700);ctl.target.copy(T);cam.up.set(0,1,0);cam.lookAt(T);cam.updateMatrixWorld();
  const r=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0),u=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,1),b=[1e9,-1e9,1e9,-1e9],P=v=>{const x=v.dot(r),y=v.dot(u);b[0]=Math.min(b[0],x);b[1]=Math.max(b[1],x);b[2]=Math.min(b[2],y);b[3]=Math.max(b[3],y)};
  for(const o of groups)if(o.at<=s)for(let k=0;k<8;k++){const c=new THREE.Vector3(k&1?o.box.max.x:o.box.min.x,k&2?o.box.max.y:o.box.min.y,k&4?o.box.max.z:o.box.min.z).add(o.home);P(c);if(o.at===s)P(c.clone().add(o.from))}
  for(const x of pg.d){P(V(...x[0]));P(V(...x[1]))}
  const top=pg.done?24:$('head').offsetHeight+22,x0=pg.d.length?66:22,rw=W-2*x0,rh=H-84-top-(pg.done?30:8),k=Math.min(rw/(b[1]-b[0]),rh/(b[3]-b[2])),ox=-((b[0]+b[1])/2-T.dot(r))*k,oy=top+rh/2-H/2+((b[2]+b[3])/2-T.dot(u))*k;
  cam.left=-(W/2+ox)/k;cam.right=(W/2-ox)/k;cam.top=(H/2+oy)/k;cam.bottom=-(H/2-oy)/k;cam.updateProjectionMatrix();ctl.update();dirty=true}
const scr=v=>{const p=v.clone().project(cam);return[(p.x+1)*W/2,(1-p.y)*H/2]},n1=v=>v.toFixed(1);
function overlay(e){const pg=PAGES[page];let o='';if(pg.a&&e<1)for(const[i,y,x=0,z]of pg.a){const g=groups[i],c=g.box.getCenter(new THREE.Vector3()).add(g.home);c.x+=x;if(z!==undefined)c.z=z;if(y)c.y=g.home.y+y;const A=scr(c.clone().addScaledVector(g.from,1-e)),B=scr(c),dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy);if(l<14)continue;const ux=dx/l,uy=dy/l,C=[B[0]-ux*13,B[1]-uy*13];
    o+='<path d="M'+A.map(n1)+'L'+C.map(n1)+'" stroke="#fff" stroke-width="7"/><path d="M'+A.map(n1)+'L'+C.map(n1)+'" stroke="#d3222a" stroke-width="3.500"/><path d="M'+B.map(n1)+'L'+[C[0]-uy*7,C[1]+ux*7].map(n1)+'L'+[C[0]+uy*7,C[1]-ux*7].map(n1)+'Z" fill="#d3222a" stroke="#fff" stroke-width="1.500"/>'}
  if(e===1||pg.done)for(const[a,b,t,[x,y]]of pg.d){const A=scr(V(...a)),B=scr(V(...b)),l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,nx=-(B[1]-A[1])/l*5,ny=(B[0]-A[0])/l*5,d='M'+A.map(n1)+'L'+B.map(n1)+[A,B].map(p=>'M'+n1(p[0]-nx)+' '+n1(p[1]-ny)+'L'+n1(p[0]+nx)+' '+n1(p[1]+ny)).join('');
    o+='<path d="'+d+'" stroke="#fff" stroke-width="5" fill="none"/><path d="'+d+'" stroke="#14181b" stroke-width="2" fill="none"/><text x="'+n1((A[0]+B[0])/2+x)+'" y="'+n1((A[1]+B[1])/2+y+5)+'">'+t+'</text>'}
  $('over').innerHTML=o}
function frame(now){requestAnimationFrame(frame);const pg=PAGES[page];if(pg.list)return;const run=hold!==null?hold:now-t0,mv=page>=FIRST&&!pg.done;if(!dirty&&(!mv||run>2700))return;dirty=run<=2700&&mv&&hold===null;
  const x=mv||hold!==null&&page>=FIRST&&!pg.done?Math.min(1,Math.max(0,(run-(again?700:1500))/(calm&&!again?1:900))):1,e=x<.5?2*x*x:1-2*(1-x)*(1-x),s=stepOf(page);
  for(const o of groups){o.g.visible=o.at<=s;const nw=o.at===s||pg.done;o.g.position.copy(o.home);if(o.at===s)o.g.position.addScaledVector(o.from,1-e);for(const m of o.ms)m.material=m.kind.basic||(m.kind===M.steel?STEEL:m.kind===M.wood?(nw?NEW:OLD):(nw?NEW2:OLD2))}
  ren.render(sc,cam);overlay(e)}
function show(n,re=false){again=re;page=Math.max(0,Math.min(last,n));const pg=PAGES[page],li=!!pg.list;$('list').style.display=li?'block':'none';$('list').innerHTML=li?pg.list():'';$('c').style.visibility=$('over').style.visibility=li?'hidden':'';$('head').style.display=li||pg.done?'none':'';
  if(pg.p){$('parts').innerHTML=pg.p.map(it).join('');$('num').textContent=page-FIRST+1}
  $('prev').disabled=!page;$('next').disabled=page===last;$('rep').style.visibility=page>=FIRST&&!pg.done?'':'hidden';$('pg').textContent=page+1+' / '+(last+1);if(!li)frameCam();t0=performance.now();dirty=true}
function size(){W=$('app').clientWidth;H=$('app').clientHeight;ren.setSize(W,H,false);$('over').setAttribute('viewBox','0 0 '+W+' '+H);if(!PAGES[page].list)frameCam()}
$('next').onclick=()=>show(page+1);$('prev').onclick=()=>show(page-1);$('rep').onclick=()=>show(page,true);
addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(page+1);if(e.key==='ArrowLeft')show(page-1)});addEventListener('resize',size);
size();show(+location.hash.replace(/\D/g,'')||0);if(document.fonts)document.fonts.ready.then(()=>size());requestAnimationFrame(frame);
