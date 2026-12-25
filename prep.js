// Экраны подготовки: что понадобится и развёртки тканей. Размеры в сантиметрах.
'use strict';
// b: [длина, толщина] — рисуется в масштабе; iso: [ширина, глубина, высота]
const WOOD=[ {n:'Стол: доска',s:'16 × 3, 120 см',q:5,b:[120,16]},
 {n:'Стол: ножка',s:'брус 5 × 5, 72 см',q:4,b:[72,5]},
 {n:'Стол: длинная перекладина',s:'доска 8 × 2, 103 см',q:2,b:[103,8]},
 {n:'Стол: короткая перекладина',s:'доска 8 × 2, 63 см',q:2,b:[63,8]},
{n:'Ящик',s:'33 × 20 × 20 см',q:2,iso:[33,20,20]},
 {n:'Стойка',s:'брусок 4 × 4, 168 см',q:2,b:[168,4]},
 {n:'Верхняя балка',s:'брусок 4 × 4, 106 см',q:1,b:[106,4]},
 {n:'Нижняя стяжка',s:'рейка 4 × 2, 100 см',q:1,b:[100,4]},
 {n:'Задняя рейка',s:'5 × 2, 98 см',q:1,b:[98,5]},
 {n:'Передняя рейка',s:'2 × 2, 98 см',q:1,b:[98,2]},
 {n:'Боковая планка',s:'рейка 4 × 2, 32 см',q:2,b:[32,4]}];
const FIX=[
 {n:'Саморез 5 × 80 мм',s:'рама стола 16, верхняя балка 2',q:18},{n:'Саморез 4 × 50 мм',s:'доски стола 20, каркас навеса 10',q:30},{n:'Саморез 3,5 × 35 мм',s:'передняя рейка',q:2},
 {n:'Саморез 3,5 × 16 мм',s:'для уголков',q:8},{n:'Уголок 40 × 40 мм',s:'стойки к столу',q:2},{n:'Скобы или кнопки',s:'ткань навеса',q:16}];
const BUY=[['Доска 16 × 3 см','3 шт. по 3 м'],['Брус 5 × 5 см','1 шт. 3 м'],['Доска 8 × 2 см','2 шт. по 2 м'],['Брусок 4 × 4 см','2 шт. по 3 м'],['Рейка 4 × 2 см','1 шт. 2 м'],['Рейка 5 × 2 см','1 шт. 1 м'],['Рейка 2 × 2 см','1 шт. 1 м']];
// seg: участки сверху вниз по развёртке; W — готовая ширина, hem — припуск на подгиб
const AWN={W:94,hem:2,n:23,a:'#f6f0ea',b:'#b8142c',seg:[[2,''],[25,'задний скат'],[21,'передний скат'],[3,'']]};
const CLOTH={W:114,hem:2,n:45,a:'#f4ece6',b:'#ad1730',seg:[[80,'лежит на столе'],[35,'свисает спереди']]};
function flat(p,H){ // H — доступная высота рисунка в единицах viewBox шириной 360
  const L=p.seg.reduce((s,x)=>s+x[0],0),cw=p.W+2*p.hem,ch=L+2*p.hem,k=Math.min(246/cw,(H-58)/ch),x0=(300-cw*k)/2,y0=30,fx=x0+p.hem*k,fy=y0+p.hem*k,fw=p.W*k,fh=L*k,T=(x,y,t,a='middle',e='')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'" '+e+'>'+t+'</text>';
  let o='<rect x="'+x0+'" y="'+y0+'" width="'+cw*k+'" height="'+ch*k+'" fill="#fff" stroke="#8a6a62" stroke-dasharray="4 3"/>';
  for(let i=0;i<p.n;i++)o+='<rect x="'+(fx+i*fw/p.n)+'" y="'+fy+'" width="'+(fw/p.n+.2)+'" height="'+fh+'" fill="'+(i%2?p.b:p.a)+'"/>';
  o+='<rect x="'+fx+'" y="'+fy+'" width="'+fw+'" height="'+fh+'" fill="none" stroke="#241512" stroke-width="1.5"/>';
  let y=fy,last=-99;const R=x0+cw*k;
  p.seg.forEach(([h,name],i)=>{const h2=h*k,m=y+h2/2;if(i)o+='<path d="M'+fx+' '+y+'H'+(fx+fw)+'" stroke="#fff" stroke-width="4"/><path d="M'+fx+' '+y+'H'+(fx+fw)+'" stroke="#241512" stroke-width="2" stroke-dasharray="7 4"/>';
    if(name){const w=name.length*8.4+16;o+='<rect x="'+(fx+fw/2-w/2)+'" y="'+(m-13)+'" width="'+w+'" height="26" rx="6" fill="#fff"/>'+T(fx+fw/2,m+5,name)}
    const ly=Math.max(m,last+17);last=ly;o+='<path d="M'+(fx+fw)+' '+m+'L'+(R+9)+' '+ly+'" stroke="#241512"/>'+T(R+12,ly+5,h+' см','start','font-weight="700"');y+=h2});
  o+='<path d="M'+fx+' 22H'+(fx+fw)+'M'+fx+' 17v10M'+(fx+fw)+' 17v10" stroke="#241512"/>'+T(fx+fw/2,14,p.W+' см','middle','font-weight="700"');
  return '<svg viewBox="0 0 360 '+(ch*k+y0+6)+'" role="img" aria-label="Развёртка ткани '+p.W+' на '+L+' см">'+o+'</svg>'}
// вид сбоку: как ткань ложится на каркас (перед слева)
function side(){const k=4.6,X=d=>26+(d-60)*k,Y=z=>12+(100-z)*k,P=[[66.6,80.8],[66.7,84.2],[82,98],[99.3,80.6],[99.3,78.4]],R=(d,z,w,t,c)=>'<rect x="'+X(d)+'" y="'+Y(z)+'" width="'+w*k+'" height="'+t*k+'" fill="'+c+'" stroke="#4a2810"/>',T=(x,y,t,e='')=>'<text x="'+x+'" y="'+y+'" '+e+'>'+t+'</text>',B='font-weight="700"';
  return '<svg viewBox="0 0 360 158" role="img" aria-label="Вид сбоку: ткань на навесе">'+R(80,93,4,21,'#c08a52')+R(65,82,32,4,'#8d5b31')+R(80,97,4,4,'#a8713f')+R(67,84,2,2,'#a8713f')+R(97,80.5,2,5,'#a8713f')+
  '<polyline points="'+P.map(q=>X(q[0])+','+Y(q[1])).join(' ')+'" fill="none" stroke="#b8142c" stroke-width="4" stroke-linejoin="round"/>'+T(X(66)-4,Y(82.5)+5,'3 см',B+' text-anchor="end"')+T(X(72)-8,Y(92),'21 см',B+' text-anchor="end"')+T(X(92)+4,Y(92),'25 см',B)+T(X(100)+2,Y(78)+4,'2 см',B)+T(236,24,'Вид сбоку')+T(236,42,'(перед слева)')+'</svg>'}
function iso([w,d,h],k){const X=(a,b)=>((a-b*.55)*k).toFixed(1),Y=(b,c)=>((-c-b*.45)*k).toFixed(1),P=l=>l.map(([a,b,c])=>X(a,-b)+','+Y(b,c)).join(' ');
  const W=(w+d*.55)*k,H=(h+d*.45)*k;return{W,H,P}}
function icon(i){const[w,d,h]=i.iso,k=i.n==='Стол'?.4:1.05,{W,H,P}=iso(i.iso,k),f=(l,c)=>'<polygon points="'+P(l)+'" fill="'+c+'" stroke="#4a2810" stroke-width=".8"/>';let o;
  if(i.n==='Стол'){const t=h-5,leg=(a,b)=>f([[a,b,0],[a+6,b,0],[a+6,b,t],[a,b,t]],'#7c4d28');o=leg(2,d-6)+leg(w-8,d-6)+leg(2,0)+leg(w-8,0)+f([[0,0,t],[w,0,t],[w,0,h],[0,0,h]],'#8d5b31')+f([[w,0,t],[w,d,t],[w,d,h],[w,0,h]],'#7c4d28')+f([[0,0,h],[w,0,h],[w,d,h],[0,d,h]],'#c08a52')}
  else o=f([[0,0,0],[w,0,0],[w,0,h],[0,0,h]],'#8d5b31')+f([[1.5,0,1.5],[w-1.5,0,1.5],[w-1.5,0,h-1.5],[1.5,0,h-1.5]],'#3f230f')+f([[w,0,0],[w,d,0],[w,d,h],[w,0,h]],'#7c4d28')+f([[0,0,h],[w,0,h],[w,d,h],[0,d,h]],'#c08a52');
  return '<svg class="ic" width="'+(W+2)+'" height="'+(H+2)+'" viewBox="-1 '+(-H-1)+' '+(W+2)+' '+(H+2)+'" aria-hidden="true">'+o+'</svg>'}
const rows=(L,g)=>'<div class="rows">'+L.map((x,i)=>'<label><input type="checkbox" id="'+g+i+'"><span class="t"><b>'+x.n+'</b> <i>'+x.s+'</i>'+(x.b?'<em style="width:'+x.b[0]/1.68+'%;height:'+x.b[1]*1.9+'px"></em>':'')+'</span>'+(x.iso?icon(x):'')+'<strong>'+x.q+' шт.</strong></label>').join('')+'</div>';
const PREP=[
 {t:'Дерево',f:()=>rows(WOOD,'w')},
 {t:'Ткань навеса',f:H=>flat(AWN,H-160)+side()+'<ul class="spec"><li><b>94 × 51 см</b> готовый размер</li><li><b>98 × 55 см</b> раскрой, по 2 см на подгиб</li><li><b>23 полосы</b> по 4,1 см, вдоль короткой стороны</li></ul>'},
 {t:'Скатерть',f:H=>flat(CLOTH,H)+'<ul class="spec"><li><b>114 × 115 см</b> готовый размер</li><li><b>118 × 119 см</b> раскрой, по 2 см на подгиб</li><li><b>45 полос</b> по 2,5 см, от задней кромки к передней</li></ul>'},
 {t:'Крепёж',f:()=>rows(FIX,'f')+'<div class="buy"><h3>Сколько дерева купить</h3>'+BUY.map(x=>'<p>'+x[0]+'<b>'+x[1]+'</b></p>').join('')+'</div>'}];
