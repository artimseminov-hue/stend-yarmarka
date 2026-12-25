// Простой ящик из 5 дощечек: инструкция в стиле LEGO. Размеры в сантиметрах.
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
 big:['33×20×2 см',svg(()=>cube(0,0,0,66,40,5))],side:['16×20×2 см',svg(()=>cube(0,0,0,32,40,5))],s50:['4×50 мм',screw(50)]};
const it=([k,q])=>'<div class="it">'+P[k][1]+'<span><b>'+q+'×</b> '+P[k][0]+'</span></div>';
/* ---------- страницы ---------- */
// раскладка на доске 150 см: два ряда по одному на ящик
const plan=()=>{const k=2.8,w=56,T=(x,y,t,b)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle"'+(b?' font-weight="700"':'')+'>'+t+'</text>';let o='';for(const x of[42,158]){let y=26;o+=T(x+w/2,16,'20 см',1);for(const l of[33,33,33,16,16,19]){const h=l*k,z=l===19;o+='<rect x="'+x+'" y="'+y.toFixed(1)+'" width="'+w+'" height="'+h.toFixed(1)+'" fill="'+(z?'none':FC[0])+'" stroke="#14181b" stroke-width="1.500"'+(z?' stroke-dasharray="4 3"':'')+'/>'+T(x+w/2,y+h/2+5,z?'':l+' см',!z);y+=h}}return'<svg viewBox="0 0 256 450" role="img" aria-label="Распил двух досок: 33, 33, 33, 16, 16 см">'+o+'</svg>'};
const PAGES=[
 {list:()=>'<div class="box big g2 tb"><h2>На 2 ящика</h2>'+[['big',6],['side',4],['s50',28]].map(it).join('')+'</div>'},
 {list:()=>'<div class="box big plan"><h2>Распил</h2><div class="it">'+plan()+'<span>Доска 20×2 см, <b>2×</b> 1,5 м</span></div></div>'},
 {p:[['big',1],['side',2],['s50',4]],d:[],a:[[1,0],[2,0],[5,0,-15.5],[5,0,15.5]]},
 {p:[['big',1],['s50',4]],d:[[[33,0,20.2],[33,4,20.2],'4 см',[28,4]],[[33,16,20.2],[33,20,20.2],'4 см',[28,4]]],a:[[3,0,-8],[3,0,8]]},
 {p:[['big',1],['s50',6]],el:.62,az:2.5,d:[],a:[[4,0,-9],[4,0,9]],note:'Собрать 2 ящика'},
 {done:1,d:[[[0,-3,0],[33,-3,0],'33 см',[0,20]],[[-3,0,0],[-3,0,20],'20 см',[-32,0]],[[36,0,0],[36,22,0],'22 см',[28,10]]]}];
const FIRST=2,last=PAGES.length-1;
/* ---------- сцена ---------- */
let again=false,page=0,t0=0,dirty=true,W=1,H=1,hold=Q.has('t')?+Q.get('t'):null;
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let ren,sc,cam,ctl;
try{ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:true,alpha:true});if(!THREE.OrbitControls)throw 0}catch(e){$('err').textContent='3D не загрузилось. Проверьте интернет и обновите страницу.';throw e}
ren.setPixelRatio(Math.min(devicePixelRatio||1,2));ren.outputEncoding=THREE.sRGBEncoding;
sc=new THREE.Scene();cam=new THREE.OrthographicCamera(-1,1,1,-1,1,2000);ctl=new THREE.OrbitControls(cam,$('c'));ctl.enableZoom=ctl.enablePan=false;ctl.maxPolarAngle=1.6;ctl.addEventListener('change',()=>dirty=true);
sc.add(new THREE.AmbientLight(0xffffff,.62));{const l=new THREE.DirectionalLight(0xffffff,.5);l.position.set(.55,1,.8);sc.add(l)}
/* ---------- ящик ---------- */
const V=(x,d,h)=>new THREE.Vector3(x,h,-d),groups=[],M={wood:'w',wood2:'w2',steel:'s'};
function part(at,c,from,meshes,h0=0){const g=new THREE.Group();g.position.copy(V(c[0],c[1],c[2]+h0));sc.add(g);for(const[geo,k,p,rot]of meshes){const m=new THREE.Mesh(geo);m.kind=k;if(p)m.position.set(...p);if(rot)m.rotation.set(...rot);g.add(m)}groups.push({g,at,home:g.position.clone(),from:V(...from)})}
const B=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
// саморез 50 мм: шляпка в нуле, стержень идёт по направлению rot
const SC=(p,q)=>{const s=new THREE.CylinderGeometry(.32,.2,5,12),h=new THREE.CylinderGeometry(.85,.45,.5,16);s.translate(0,-2.5,0);h.translate(0,-.1,0);return[[s,'s',p,q],[h,'s',p,q]]};
function crate2(h0,at){const A=n=>at||n,up=[Math.PI,0,0],fw=[Math.PI/2,0,0];
 part(A(1),[16.5,10,1],[0,0,0],[[B(33,2,20),'w']],h0);
 part(A(1),[1,10,10],[0,0,17],[[B(2,16,20),'w2']],h0);part(A(1),[32,10,10],[0,0,17],[[B(2,16,20),'w2']],h0);
 part(A(2),[16.5,10,19],[0,0,11],[[B(33,2,20),'w']],h0);
 part(A(3),[16.5,21,10],[0,14,0],[[B(33,20,2),'w']],h0);
 const f=[-15.5,15.5].flatMap(x=>[-6,6].map(z=>[x,z]));
 part(A(1),[16.5,10,0],[0,0,-11],f.flatMap(([x,z])=>SC([x,0,z],up)),h0);
 part(A(2),[16.5,10,20],[0,0,20],f.flatMap(([x,z])=>SC([x,0,z])),h0);
 part(A(3),[16.5,22,10],[0,24,0],[[-15.5,-5],[-15.5,5],[15.5,-5],[15.5,5],[0,-9],[0,9]].flatMap(([x,y])=>SC([x,y,0],[-Math.PI/2,0,0])),h0)}
crate2(0,0);crate2(29,99);
const L=c=>new THREE.Color(c).convertSRGBToLinear(),mat=c=>new THREE.MeshLambertMaterial({color:L(c)});
const NEW=mat('#f0a848'),NEW2=mat('#d98c34'),OLD=mat('#ead9be'),OLD2=mat('#dcc7a6'),STEEL=mat('#c3cad0'),INKM=new THREE.MeshBasicMaterial({color:0x14181b}),unit=new THREE.BoxGeometry(1,1,1);
groups.forEach((o,i)=>{
  const seg=[];o.ms=o.g.children.filter(m=>m.isMesh);
  for(const m of o.ms){m.updateMatrix();const p=new THREE.EdgesGeometry(m.geometry,30).attributes.position;for(let k=0;k<p.count;k+=2){const a=new THREE.Vector3().fromBufferAttribute(p,k).applyMatrix4(m.matrix),b=new THREE.Vector3().fromBufferAttribute(p,k+1).applyMatrix4(m.matrix);seg.push([a,b])}}
  // контур: тонкие чёрные брусочки по рёбрам, толщина одинакова на всех телефонах
  const e=new THREE.InstancedMesh(unit,INKM,seg.length),q=new THREE.Quaternion(),z=new THREE.Vector3(0,0,1),r=o.ms[0].kind==="s"?.07:.16;
  seg.forEach(([a,b],k)=>{const d=b.clone().sub(a),l=d.length();q.setFromUnitVectors(z,d.normalize());e.setMatrixAt(k,new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(.5),q,new THREE.Vector3(r,r,l+r)))});e.frustumCulled=false;o.g.add(e);
  o.box=new THREE.Box3();for(const m of o.ms){m.geometry.computeBoundingBox();o.box.union(m.geometry.boundingBox.clone().applyMatrix4(m.matrix))}o.box.applyMatrix4(new THREE.Matrix4().makeRotationY(o.g.rotation.y))});
const NAV=Q.has('pdf')?6:84;if(Q.has('pdf'))document.body.className='pdf';
const stepOf=n=>PAGES[n].done?99:n-FIRST+1;
function frameCam(){const pg=PAGES[page],s=stepOf(page),az=pg.az||.6,el=pg.el||.46,T=pg.done?V(16.5,11,24):V(16.5,11,10),dir=new THREE.Vector3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el));
  cam.position.copy(T).addScaledVector(dir,700);ctl.target.copy(T);cam.up.set(0,1,0);cam.lookAt(T);cam.updateMatrixWorld();
  const r=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,0),u=new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld,1),b=[1e9,-1e9,1e9,-1e9],P=v=>{const x=v.dot(r),y=v.dot(u);b[0]=Math.min(b[0],x);b[1]=Math.max(b[1],x);b[2]=Math.min(b[2],y);b[3]=Math.max(b[3],y)};
  for(const o of groups)if(o.at<=s)for(let k=0;k<8;k++){const c=new THREE.Vector3(k&1?o.box.max.x:o.box.min.x,k&2?o.box.max.y:o.box.min.y,k&4?o.box.max.z:o.box.min.z).add(o.home);P(c);if(o.at===s)P(c.clone().add(o.from))}
  for(const x of pg.d){P(V(...x[0]));P(V(...x[1]))}
  const top=pg.done?24:$('head').offsetHeight+22,x0=pg.d.length?66:22,rw=W-2*x0,rh=H-NAV-top-(pg.done?30:8),k=Math.min(rw/(b[1]-b[0]),rh/(b[3]-b[2])),ox=-((b[0]+b[1])/2-T.dot(r))*k,oy=top+rh/2-H/2+((b[2]+b[3])/2-T.dot(u))*k;
  cam.left=-(W/2+ox)/k;cam.right=(W/2-ox)/k;cam.top=(H/2+oy)/k;cam.bottom=-(H/2-oy)/k;cam.updateProjectionMatrix();ctl.update();dirty=true}
const scr=v=>{const p=v.clone().project(cam);return[(p.x+1)*W/2,(1-p.y)*H/2]},n1=v=>v.toFixed(1);
function overlay(e){const pg=PAGES[page];let o='';if(pg.a&&e<1)for(const[i,y,x=0,z]of pg.a){const g=groups[i],c=g.box.getCenter(new THREE.Vector3()).add(g.home);c.x+=x;if(z!==undefined)c.z=z;if(y)c.y=g.home.y+y;const A=scr(c.clone().addScaledVector(g.from,1-e)),B=scr(c),dx=B[0]-A[0],dy=B[1]-A[1],l=Math.hypot(dx,dy);if(l<14)continue;const ux=dx/l,uy=dy/l,C=[B[0]-ux*13,B[1]-uy*13];
    o+='<path d="M'+A.map(n1)+'L'+C.map(n1)+'" stroke="#fff" stroke-width="7"/><path d="M'+A.map(n1)+'L'+C.map(n1)+'" stroke="#d3222a" stroke-width="3.500"/><path d="M'+B.map(n1)+'L'+[C[0]-uy*7,C[1]+ux*7].map(n1)+'L'+[C[0]+uy*7,C[1]-ux*7].map(n1)+'Z" fill="#d3222a" stroke="#fff" stroke-width="1.500"/>'}
  if(e===1||pg.done)for(const[a,b,t,[x,y]]of pg.d){const A=scr(V(...a)),B=scr(V(...b)),l=Math.hypot(B[0]-A[0],B[1]-A[1])||1,nx=-(B[1]-A[1])/l*5,ny=(B[0]-A[0])/l*5,d='M'+A.map(n1)+'L'+B.map(n1)+[A,B].map(p=>'M'+n1(p[0]-nx)+' '+n1(p[1]-ny)+'L'+n1(p[0]+nx)+' '+n1(p[1]+ny)).join('');
    o+='<path d="'+d+'" stroke="#fff" stroke-width="5" fill="none"/><path d="'+d+'" stroke="#14181b" stroke-width="2" fill="none"/><text x="'+n1((A[0]+B[0])/2+x)+'" y="'+n1((A[1]+B[1])/2+y+5)+'">'+t+'</text>'}
  $('over').innerHTML=o}
function frame(now){requestAnimationFrame(frame);const pg=PAGES[page];if(pg.list)return;const run=hold!==null?hold:now-t0,mv=page>=FIRST&&!pg.done;if(!dirty&&(!mv||run>2700))return;dirty=run<=2700&&mv&&hold===null;
  const x=mv||hold!==null&&page>=FIRST&&!pg.done?Math.min(1,Math.max(0,(run-(again?700:1500))/(calm&&!again?1:900))):1,e=x<.5?2*x*x:1-2*(1-x)*(1-x),s=stepOf(page);
  for(const o of groups){o.g.visible=o.at<=s;const nw=o.at===s||pg.done;o.g.position.copy(o.home);if(o.at===s)o.g.position.addScaledVector(o.from,1-e);for(const m of o.ms)m.material=(m.kind===M.steel?STEEL:m.kind===M.wood?(nw?NEW:OLD):(nw?NEW2:OLD2))}
  ren.render(sc,cam);overlay(e)}
function show(n,re=false){again=re;page=Math.max(0,Math.min(last,n));const pg=PAGES[page],li=!!pg.list;$('list').style.display=li?'block':'none';$('list').innerHTML=li?pg.list():'';$('c').style.visibility=$('over').style.visibility=li?'hidden':'';$('head').style.display=li||pg.done?'none':'';
  if(pg.p){$('parts').innerHTML=pg.p.map(it).join('');$('num').textContent=page-FIRST+1;if(pg.note)$('num').append(Object.assign(document.createElement('small'),{textContent:pg.note}))}
  $('prev').disabled=!page;$('next').disabled=page===last;$('rep').style.visibility=page>=FIRST&&!pg.done?'':'hidden';$('pg').textContent=page+1+' / '+(last+1);if(!li)frameCam();t0=performance.now();dirty=true}
function size(){W=$('app').clientWidth;H=$('app').clientHeight;ren.setSize(W,H,false);$('over').setAttribute('viewBox','0 0 '+W+' '+H);if(!PAGES[page].list)frameCam()}
$('next').onclick=()=>show(page+1);$('prev').onclick=()=>show(page-1);$('rep').onclick=()=>show(page,true);
addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(page+1);if(e.key==='ArrowLeft')show(page-1)});addEventListener('resize',size);
size();show(+location.hash.replace(/\D/g,'')||0);if(document.fonts)document.fonts.ready.then(()=>size());requestAnimationFrame(frame);
