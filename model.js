// Модель стенда. Все размеры в сантиметрах, сняты с фото.
// Оси: x — вправо, d — вглубь от переднего края стола, h — вверх от столешницы (пол = -75).
'use strict';
const TABLE_H=75, X0=-9, X1=111, DEPTH=80;      // стол 120×80×75
const POST_X=[0,96], POST_D=82, RIDGE=95;       // стойки за задним краем, ось конька на 95 см над столом
const STEPS_N=8;
const groups=[];                                 // {g, step, from}
let scene3;
function rnd(s){return()=>(s=(s*16807)%2147483647)/2147483647}
function tex(w,h,draw,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
const M={};
function mats(){
  const wood=(base,dark)=>tex(256,64,(c,w,h)=>{const r=rnd(7);c.fillStyle=base;c.fillRect(0,0,w,h);for(let i=0;i<46;i++){c.strokeStyle=dark;c.globalAlpha=.08+r()*.22;c.lineWidth=.5+r()*1.6;const y=r()*h;c.beginPath();c.moveTo(0,y);c.bezierCurveTo(80,y+r()*6-3,170,y+r()*6-3,w,y);c.stroke()}});
  const S=(o)=>{if(o.color!==undefined)o.color=new THREE.Color(o.color).convertSRGBToLinear();return new THREE.MeshStandardMaterial(Object.assign({roughness:.8},o))};
  M.wood=S({map:wood('#a8713f','#4a2810')});M.wood2=S({map:wood('#8d5b31','#3a1e0b')});
  M.steel=S({color:0xb9bec4,metalness:.5,roughness:.4});
  const stripes=(n,a,b)=>tex(1024,8,(c,w,h)=>{for(let i=0;i<n;i++){c.fillStyle=i%2?b:a;c.fillRect(i*w/n,0,w/n+1,h)}});
  M.awn=S({map:stripes(23,'#f6f0ea','#b8142c'),side:2});M.cloth=S({map:stripes(45,'#f4ece6','#ad1730'),side:2});
}
const V=(x,d,h)=>new THREE.Vector3(x,h,-d);
// группа-деталь: появляется на шаге step, прилетает со смещением from=[x,глубина,высота]
function part(step,x,d,h,a=0,from=[0,0,35],edge=false){const g=new THREE.Group();g.position.copy(V(x,d,h));g.rotation.y=a;scene3.add(g);groups.push({g,step,home:g.position.clone(),from:V(...from),edge});return g}
function add(g,geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
// брусок с текстурой вдоль длинной стороны
function box(w,h,d){const g=new THREE.BoxGeometry(w,h,d),L=Math.max(w,h,d),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,ax=w===L?0:h===L?1:2;
  for(let i=0;i<p.count;i++){const c=[p.getX(i),p.getY(i),p.getZ(i)],k=[n.getX(i),n.getY(i),n.getZ(i)].findIndex(v=>Math.abs(v)>.5);const o=[0,1,2].filter(q=>q!==k);const a=o.includes(ax)?ax:o[0],b=o.find(q=>q!==a);u.setXY(i,c[a]/40+.3,c[b]/10+.37)}return g}
function crate(g,W,H,D){ // открытая сторона смотрит вперёд (+z)
  const t=.9;for(const s of[-1,1])for(let i=0;i<3;i++)add(g,box(t,H-.0,D/3-.35),M.wood2,s*(W/2-t/2),H/2,(i-1)*D/3);
  for(const y of[t/2,H-t/2])for(let i=0;i<3;i++)add(g,box(W-2*t,t,D/3-.3),M.wood2,0,y,(i-1)*D/3);
  for(let i=0;i<3;i++)add(g,box(W-2*t,H/3-.7,t),M.wood2,0,H*(i+.5)/3,-D/2+t/2);
  for(const s of[-1,1])add(g,box(1.8,H-2*t,1.8),M.wood,s*(W/2-t-.9),H/2,-D/2+t+.9)}
function build(scene){
  scene3=scene;mats();
  let g;const R=POST_X[1],armX=[-3,93];
  // 1. стол
  g=part(1,(X0+X1)/2,DEPTH/2,-TABLE_H,0,[0,0,25],true);
  for(let i=0;i<5;i++)add(g,box(120,3,15.8),M.wood,0,TABLE_H-1.5,(i-2)*16);
  for(const x of[-54,54])for(const z of[-34,34])add(g,box(5,72,5),M.wood2,x,36,z);
  for(const z of[-34,34])add(g,box(103,8,2),M.wood2,0,68,z);for(const x of[-54,54])add(g,box(2,8,63),M.wood2,x,68,0);
  // 2. стойки и нижняя стяжка
  for(const x of POST_X){g=part(2,x,POST_D,-TABLE_H,0,[0,30,0],true);add(g,box(4,168,4),M.wood,0,84,0)}
  g=part(2,48,85,-55,0,[0,30,0],true);add(g,box(100,4,2),M.wood2);
  for(const x of POST_X){g=part(2,x,80,-3,0,[0,-25,8]);add(g,box(2,.3,5),M.steel,0,3.15,2.5);}
  // 3. конёк
  g=part(3,48,POST_D,RIDGE,0,[0,0,28],true);add(g,box(106,4,4),M.wood);
  // 4. кронштейны: оба слева от своей стойки, как на фото
  for(const x of armX){g=part(4,x,81,80,0,[-22,0,0],true);add(g,box(2,4,32),M.wood2)}
  // 5. рейки
  g=part(5,45,68,83,0,[0,-14,12],true);add(g,box(98,2,2),M.wood);
  g=part(5,45,98,78,0,[0,24,0],true);add(g,box(98,5,2),M.wood);
  // 6. ткань навеса
  {const P=[[66.6,80.8],[66.7,84.2],[POST_D-2.2,97.3],[POST_D+2.2,97.3],[99.3,80.6],[99.3,78.4]],W=94,n=P.length,pos=[],uv=[],ix=[];
   P.forEach((p,i)=>{for(const s of[0,1]){pos.push((s-.5)*W,p[1],-p[0]);uv.push(s,i/(n-1))}});for(let i=0;i<n-1;i++){const a=i*2;ix.push(a,a+1,a+3,a,a+3,a+2)}
   const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));G.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));G.setIndex(ix);const F=G.toNonIndexed();F.computeVertexNormals();
   g=part(6,45,0,0,0,[0,0,30]);add(g,F,M.awn)}
  // 7. скатерть: 114 см по ширине, спереди свисает на 35
  {const W=114;g=part(7,X0+W/2,0,0,0,[0,0,25]);add(g,new THREE.PlaneGeometry(W,DEPTH+.4),M.cloth,0,.15,-DEPTH/2,-Math.PI/2);
   const f=new THREE.PlaneGeometry(W,35,150,1),p=f.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<0)p.setZ(i,.5+Math.sin(p.getX(i)*.42)*.6);f.computeVertexNormals();add(g,f,M.cloth,0,-17.35,.35)}
  // 8. ящики 33×20×20
  const LC=[29,60.5,.58],RC=[92.2,49.8,-.53];
  for(const c of[LC,RC]){g=part(8,c[0],c[1],.3,c[2],[0,0,30],true);crate(g,33,20,20)}
  // контур новых деталей каркаса
  const el=new THREE.LineBasicMaterial({color:0xffc933});
  for(const o of groups)if(o.edge){const L=new THREE.Group();o.g.children.slice().forEach(m=>{const e=new THREE.LineSegments(new THREE.EdgesGeometry(m.geometry),el);e.position.copy(m.position);e.rotation.copy(m.rotation);L.add(e)});o.g.add(L);o.line=L}
}
