/* 线间速写 · 场景速写。世界坐标以米为单位，像面平行于竖直面。 */
(() => {
'use strict';
const W=1000,H=550,F=760,HEIGHT=1.72,EYES=1.60;
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),rnd=(a,b)=>a+Math.random()*(b-a);
const ink='#3c3931',rust='#b23f21',jade='#366761',ivory='#fffaf0';
const views=['街角商店','美术馆','透视网格'],names=['提袋行人','背包行人','远处行人'];
const defaults=()=>({scene:0,cx:548,cy:207,eye:EYES,selected:0,points:[[-1.37,4.65],[1.54,6.9],[-.55,13.9]],axis:true,grid:true,measure:false});
const key='linePro.perspective.v1';
const icons={
 reset:'M3 11a9 9 0 1 1 2 7M3 4v7h7',expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
 pen:'M4 16 16 4l4 4L8 20H4zM13 7l4 4', save:'M4 4h16v16H4zM8 4v6h8V4M8 20v-6h8v6',
 arrow:'M3 12h18m-6-6 6 6-6 6',eye:'M2 12Q12-4 22 12Q12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0'
};
const icon=k=>'<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[k]+'"/></svg>';
const group=(items,prop)=>items.map((name,i)=>'<button data-'+prop+'="'+i+'">'+name+'</button>').join('');
function slider(name,id,min,max,step=1){
 return '<label class="ps-field"><span>'+name+'</span><output></output><input type="range" aria-label="'+name+'" min="'+min+'" max="'+max+'" step="'+step+'" data-range="'+id+'"></label>';
}
window.restorePerspective=layout=>{window.pendingComposition=layout};
window.mountPerspective=function mount(root,api){
 let plan=defaults(),mode=0,quiz=null,drag=null,history=[],paintId=0,noticeId,lastFocus,disposed=false;
 try{let s=JSON.parse(localStorage.getItem(key));if(s&&s.points?.length===3&&s.points.every(v=>v.length===2&&v.every(Number.isFinite))&&[s.cx,s.cy,s.eye].every(Number.isFinite)&&views[s.scene]&&names[s.selected])plan={...plan,...s}}catch{}
 if(window.pendingComposition){
  history.push(JSON.stringify(plan));plan=JSON.parse(JSON.stringify(window.pendingComposition));delete window.pendingComposition;stash()
 }
 const $=s=>root.querySelector(s),all=s=>root.querySelectorAll(s);
 root.innerHTML=`<div class="ps-head">
 <div class="ps-seg" role="group" aria-label="学习方式">${group(['自由构图','找消失点','估人物高度'],'mode')}</div>
 <div class="ps-tools"><button data-do="undo">撤销</button><button data-do="reset">${icon('reset')}复位</button><button data-do="expand" title="展开画面" aria-label="展开画面">${icon('expand')}</button></div></div>
 <div class="ps-stage"><canvas width="2000" height="1100" tabindex="0" aria-label="一点透视场景。可拖动消失点和人物。方向键移动选中的行人，按住 Shift 移动消失点。"></canvas>
 <div class="ps-chip"></div><div class="ps-toast" role="status"></div></div>
 <div class="ps-free">
 <div class="ps-bar"><div class="ps-views">${group(views,'scene')}</div><div class="ps-toggles">
 <button data-toggle="axis">视平线</button><button data-toggle="grid">辅助线</button><button data-toggle="measure">身高尺</button></div></div>
 <div class="ps-card"><div class="ps-pick"><b>观察视角</b><div>${group(['低','平','高'],'eye')}</div></div>${slider('消失点位置','cx',220,780)}${slider('视平线位置','cy',135,315)}</div>
 <div class="ps-card"><div class="ps-pick"><b>选择人物</b><div class="ps-letters">${group(['A','B','C'],'person')}</div></div>${slider('左右位置','x',-2.3,2.3,.01)}${slider('距离','depth',3.5,26,.05)}</div>
 </div>
 <div class="ps-quiz" hidden><strong></strong><div class="ps-ask"></div><div class="ps-answer" role="status"></div><div class="ps-quizbar"><button data-do="check" class="ps-solid">核对答案</button><button data-do="again">再试一次</button><button data-do="next">换一题 ${icon('arrow')}</button></div></div>
 <div class="ps-bottom"><p></p><div><button data-do="save">${icon('save')}存入作品墙</button><button data-do="draw" class="ps-solid">${icon('pen')}临摹此景</button></div></div>`;
 const canvas=$('canvas'),c=canvas.getContext('2d');c.scale(2,2);
 let s,seed;
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function project(x,y,z){return [s.cx+x*F/z,s.cy+(s.eye-y)*F/z]}
 function stroke(points,color=ink,width=1,dash=[],fill='',closed=false){
  c.beginPath();for(const [x,y] of points)c.lineTo(x,y);
  if(closed)c.closePath();
  if(fill){c.fillStyle=fill;c.fill()}
  if(color){c.setLineDash(dash);c.lineWidth=width;c.strokeStyle=color;c.stroke();c.setLineDash([])}
 }
 function poly(points,fill,color=null,width=1){stroke(points,color,width,[],fill,true)}
 function line(a,b,color,width=1,dash){stroke([a,b],color,width,dash)}
 function rect(x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h)}
 function circle(x,y,r,color,edge,w=1){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=color;c.fill();if(edge){c.strokeStyle=edge;c.lineWidth=w;c.stroke()}}
 function text(str,x,y,color=ink,size=18,align='center'){
 c.fillStyle=color;c.font='600 '+size+'px "Microsoft YaHei",sans-serif';c.textAlign=align;c.textBaseline='middle';c.fillText(str,x,y)
 }
 function label(t,x,y,color=ink){
 c.font='600 18px "Microsoft YaHei",sans-serif';let w=c.measureText(t).width+22;x=clamp(x,w/2+3,W-w/2-3);
 rect(x-w/2,y-15,w,30,'rgba(255,251,241,.95)');text(t,x,y,color);
 }
 // 立面按纵深从远到近绘制。每个顶点投影到同一个消失点。
 function facade(side,z,i,museum){
 const x=side*3.08,pt=(y,d,shift=0)=>project(x+side*shift,y,d);
 function face(a,b,y,h,fill,edge='#6d665a',shift=0,lw=.85){
 poly([pt(y,a,shift),pt(y,b,shift),pt(h,b,shift),pt(h,a,shift)],fill,edge,lw)}
 const end=z+3.2,fade=i>5;
 const top=museum?4.6:[6.9,5.8,7.1,5.7][i%4];
 face(z,end,0,top,side<0?'#ede3ce':'#e0dccb','#9a907c');
 face(z,end,0,.22,'#b9b3a3');
 face(z,end,top-.17,top,'#a39c8a');
 if(museum){
  face(z+.38,end-.38,1.03,2.55,'#59584c',ink);
  face(z+.45,end-.45,1.08,2.5,ivory);
  face(z+.58,end-.58,1.18,2.4,['#bbcaba','#ecba92','#dcc7a9'][i%3]);
  poly([pt(1.18,z+.58),pt(2.14,z+1.1),pt(1.6,z+1.8),pt(2.3,z+2.08),pt(1.18,end-.58)],i%2?jade:'#9c4a30');
  face(z+.48,z+.97,.86,.94,'#aca797',null);
  face(z,end,3.45,3.54,'#978d7b');
 }else{
  const accent=(i+(side===1?1:0))%3===0?'#b45636':i%2?'#6a7970':'#466660';
  face(z+.16,end-.16,.22,2.93,side<0?'#586760':'#71796b',ink);
  for(let k=0;k<4;k++){
   let a=z+.21+k*.705;
   face(a,a+.65,.44,2.26,k%2?'#c7cec0':'#a7b4a7');
   face(a,a+.65,.5,1.27,k===0?'#9f9f89':'#788e85',null);
   face(a,a+.65,2.31,2.82,'#a4aea1',ink);
   face(a,a+.025,.42,2.31,'#f8eacf',null);
   if(!fade)line(pt(1.35,a+.08),pt(1.93,a+.55),'#efe7d5b0',1.4);
  }
  for(let k=0;k<2;k++){
    let a=z+.4+k*1.43;
    face(a,a+.82,3.76,5.1,'#818e84');
    face(a+.1,a+.72,3.8,4.98,'#bbc4b6',ink);
    face(a-.08,a+.9,3.65,3.76,'#9e9683');
    line(pt(3.8,a+.42),pt(5,a+.42),ink,.9);
  }
  face(z,end,3.36,3.47,'#a69980',ink);
  const over=.62;
  poly([pt(3.12,z),pt(3.12,end),pt(2.63,end,-over),pt(2.63,z,-over)],accent,ink,.9);
  face(z,end,2.45,2.63,accent,ink,-over);
  if(accent==='#b45636')for(let j=0;j<9;j+=2){
    const a=z+.355*j;
    poly([pt(3.12,a),pt(3.12,a+.18),pt(2.63,a+.18,-over),pt(2.63,a,-over)],'#f7e1be');
    face(a,a+.18,2.45,2.63,'#f7e1be',null,-over);
  }
  if(i%3===2){
   const d=z+.05;
   poly([pt(2.43,d),pt(2.43,d,-1.14),pt(1.96,d,-1.14),pt(1.96,d)],accent,ink);
   const [a,b]=pt(2.2,d,-.76);
   text(side===1?'ART':'CAFÉ',a,b,ivory,F/d*.168);
  }
 }
 face(z,z+.11,0,museum?4.6:3.35,'#e7dec9','#716b5d',-.04);
 if(!fade)for(let n=0;n<12;n++){
  let a=z+rand()*.16,y=.1+rand()*2.1;
  line(pt(y,a),pt(y+.12,a+.1),'#60544050',.8)
 }
 }
 function scenery(){
  const museum=s.scene===1,grid=s.scene===2;
  rect(0,0,W,H,'#fcf8ef');rect(0,s.cy,W,H-s.cy,grid?'#f6f3ea':'#efe9da');
  if(!grid){
   if(museum){
    rect(0,0,W,s.cy,'#f4eddf');
    for(let d=5;d<39;d+=3.2){
     poly([project(-1.3,4.6,d),project(1.3,4.6,d),project(1.3,4.6,d+1.8),project(-1.3,4.6,d+1.8)],'#fffefa','#c2b9a6')
    }
   }else{
    rect(0,0,W,s.cy,'#f9f6eb');
    for(let i=0;i<32;i++){
     let x=s.cx-230+i*15,y=s.cy-20-rand()*75;
     rect(x,y,22,s.cy-y,'#d8dbcc');rect(x+3,y-6,10,7,'#d8dbcc');
     for(let j=0;j<4;j++)rect(x+4,y+6+j*10,6,4,'#bdc5b8')
    }
    for(const [x,y] of [[-76,-127],[-109,-114],[-58,-102]])stroke([[s.cx+x-9,s.cy+y-4],[s.cx+x,s.cy+y],[s.cx+x+7,s.cy+y-5]],'#62665a',1.4);
   }
   for(const side of [-1,1]){
    for(let i=12;i>=0;i--)facade(side,1.6+3.2*i,i,museum);
    if(!museum)poly([project(side*3.08,0,40),project(side*3.08,0,1.6),project(side*2.23,0,1.6),project(side*2.23,0,40)],'#dfd9c9','#918575');
   }
   poly([project(-3,0,3),project(.4,0,6.1),project(-3,0,7.9)],'#6564521b');
   for(let i=0;i<115;i++){
    const x=rand()*W,y=s.cy+rand()*(H-s.cy);
    line([x,y],[x+rand()*16,y+rand()*.6],'#826b4a45',.8)
   }
  }else for(const sign of [-1,1]){
   const P=(y,z)=>project(sign*3.1,y,z);
   for(let z=3;z<35;z+=2)line(P(0,z),P(3.5,z),'#b0a48c',1.4);
   for(const y of [0,3.5])line(P(y,2),[s.cx,s.cy],'#8c846f',1.8)
  }
  for(let z=2;z<=42;z+=1){
   if(z>16&&z%2)continue;
   const y=project(0,0,z)[1],d=grid?3.1:3.08;
   line([s.cx-d*F/z,y],[s.cx+d*F/z,y],grid?'#a8a99c':'#8b847857',1);
  }
  for(let x=-3;x<=3;x++)line(project(x,0,2),project(x,0,44),'#89826b65',.95);
 }

// 人物用足底作锚点，头顶与脚底相距 172 个局部单位。衣摆、手臂和步态各自独立。
 const figureColors=['#b65836','#45736e','#807255'];
 function figure(i,p,x,y,ghost=false){
 c.save();c.translate(x,y);c.scale(p/100,p/100);
 const coat=figureColors[i],dark='#353834',skin='#dfb896',thin='#51473c';
 const path=(d,col,border=thin,w=1.1)=>{
   let q=new Path2D(d);if(col){c.fillStyle=col;c.fill(q)}if(border){c.strokeStyle=border;c.lineWidth=w;c.stroke(q)}
 };
 if(ghost)c.globalAlpha=.38;
 if(!ghost)path('M-23 -2 L-48 3 -12 4 25 2 34 -1Z','#49483e47',null);
 const stride=i===1;
 path(stride?'M-15 -87L13 -86 16 -69 -4 -39 -17 -7 -28 -9 -19 -49Z':'M-14 -87L8 -87 3 -51 0 -33 -5 -4 -17 -4 -15 -44Z',i===2?'#918c78':'#59574d');
 path(stride?'M-8 -88L14 -86 15 -60 11 -43 21 -6 8 -6 -5 -44Z':'M-2 -87L16 -88 14 -52 21 -6 8 -4 0 -37 -8 -61Z',i===2?'#a9a38c':dark);
 path(stride?'M-28 -10L-17 -7 -12 -3 -13 -1 -31 -2Z':'M-17 -7L-6 -7 -4 -1 -23 0 -23 -3Z',dark);
 path('M8 -6L20 -7 26 -2 25 0 8 0Z',dark);
 path('M-6 -151L-6 -140 6 -139 5 -153Z',skin);
 path('M-10 -162Q-9 -172 2 -170Q13 -169 10 -157L7 -149Q2 -145 -5 -148Z',skin);
 path(i===0?'M-9 -160Q-14 -171 -1 -172Q10 -173 11 -161L9 -151 4 -147 -6 -148Z':'M-10 -157Q-14 -172 1 -172Q13 -171 11 -157L10 -152 4 -150 -5 -151Z',dark);
 if(!i){circle(-7,-168,4,dark);path('M-10 -164L-14 -153M8 -167Q16 -161 9 -148',null,dark,.9)}
 path('M-7 -144L-21 -137 -16 -113 -21 -77Q-2 -72 20 -78L16 -113 21 -137 7 -144Z',coat);
 path('M-9 -144Q-1 -139 9 -144L14 -137 -2 -129 -14 -137Z',i===0?'#f0e3cc':'#555d56');
 path('M-21 -137Q-25 -136 -26 -120L-29 -99 -24 -86 -16 -91 -18 -105 -14 -123Z',coat);
 path(stride?'M18 -137Q25 -134 24 -119L33 -91 24 -87 16 -108 13 -125Z':'M19 -137Q25 -134 26 -119L25 -91 16 -91 15 -111 13 -124Z',coat);
 path(stride?'M25 -87L28 -81 33 -84 32 -91Z':'M17 -91L18 -83 24 -85 24 -91Z',skin);
 path('M-19 -130L-15 -100 -20 -80 -7 -86 -12 -94 -6 -97Z M19 -125L23 -103 18 -92Z','#342f293d',null);
 if(i===0){
  path('M-11 -140L-22 -91M-8 -140L-16 -93',null,dark,1.4);
  path('M-32 -102L-9 -98 -11 -69 -34 -73Z','#e2c38c');
  path('M-31 -100L-21 -93 -10 -98M-28 -82L-27 -75M-17 -95L-15 -88',null,'#776447',.8)
 }else if(stride){
  path('M-14 -132Q0 -145 15 -131L18 -95Q5 -89 -15 -94Z','#414b48');
  path('M-10 -116Q-5 -119 12 -116L13 -98 -12 -98Z','#58635d','#b6b09c',.7);
  path('M-8 -122L-6 -129 7 -129 8 -123Z','#d0ac77')
 }
 path('M-25 -112l6 -3M-22 -109l2 -2M14 -110l7 -4M-11 -48l6 4M6 -52l7 -5M10 -19l6 -2',null,'#e1d7c6',.75);
 c.restore()
 }
 function bounds(z){return [Math.max(-2.25,(65-s.cx)*z/F),Math.min(2.25,(W-65-s.cx)*z/F)]}
 function near(){return Math.max(3.5,F*s.eye/(H-46-s.cy),F*(HEIGHT-s.eye)/(s.cy-29))}
 function fit(){
  s.cx=clamp(s.cx,220,780);s.cy=clamp(s.cy,135,315);
  for(const a of s.points){a[1]=clamp(a[1],near(),26);a[0]=clamp(a[0],...bounds(a[1]))}
 }
 function geometry(i){
  const [a,z]=s.points[i],[x,y]=project(a,0,z),p=F/z;
  return {i,x,y,p,z,top:y-p*HEIGHT}
 }
 function paint(clean=false){
  s=mode?quiz.layout:plan;seed=19387;c.lineCap='round';c.lineJoin='round';
  const v=[s.cx,s.cy],reveal=mode&&quiz.checked;
  scenery();
  const grid=mode?reveal:s.grid,axis=mode?reveal:s.axis;
  if(grid){
    for(const a of [-3,-1.5,0,1.5,3])line(v,project(a,0,1.85),'#37766eaf',1.5,[8,7]);
    for(const a of [-3.08,3.08])line(v,project(a,3.46,2.25),'#37766eaf',1.8,[8,6])
  }
  const figures=[0,1,2].map(geometry).sort((a,b)=>b.z-a.z);
  for(const {i,x,y,p,top,z} of figures){
   const k=mode===2&&i===1?quiz.guess*H/(100*p*HEIGHT):1;
   figure(i,p*k,x,y);
   if(mode===2&&i===1){
    if(reveal){
     line([x-65,top],[x+65,top],jade,3,[6,3]);label('正确头顶',x+82,top-21,jade);
     line([x-40,top],[x-40,y],jade,2)
    }
    const t=y-p*k*HEIGHT;text('B',x,y+22,jade,21);line([x-36,t],[x+36,t],rust,2);
    if(!clean)circle(x,t,7,rust,ivory,2)
   }
   if(!mode&&s.measure){
    const b=x+p*.38+10;
    line([b,top],[b,y],ink,1.4);
    for(let j=0;j<=10;j++)line([b,j*.1*(y-top)+top],[b+(j%5?6:11),j*.1*(y-top)+top],ink,1.3);
    label(z.toFixed(1)+' m',x,Math.abs(top-23-s.cy)<35&&Math.abs(x-s.cx)<80?top-59:top-23)
   }
  }
  if(axis){
   line([0,s.cy],[W,s.cy],rust,1.8,[10,7]);
   label('视平线',54,s.cy-20,rust)
  }
  if(axis||grid){
   circle(...v,8,rust,ivory,2.5);
   if(!clean){circle(...v,15,'#ffffff12',rust,1.5);label('消失点',s.cx,s.cy-38,rust)}
  }
  if(!mode&&!clean){
   for(const {i,x,y,p} of figures){
    const active=i===s.selected;
    if(active){c.beginPath();c.ellipse(x,y+1,p*.33+3,8,0,0,Math.PI*2);c.strokeStyle=rust;c.lineWidth=2.4;c.stroke()}
    circle(x,y+24,15,active?rust:ink,ivory,2);text('ABC'[i],x,y+25,ivory,17);
   }
  }
  if(mode===1&&quiz.pos){
    let [x,y]=quiz.pos;
    if(reveal)line([x,y],v,ink,1.6,[4,4]);
    circle(x,y,15,'#fff9',ink,2.5);line([x-22,y],[x+22,y],ink,2);line([x,y-22],[x,y+22],ink,2);
  }
 }

function feedback(msg){
 $('.ps-toast').textContent=msg;clearTimeout(noticeId);noticeId=setTimeout(()=>$('.ps-toast').textContent='',2400)
}
function range(id){return $('[data-range="'+id+'"]')}
function update(){
 s=mode?quiz.layout:plan;fit();
 all('[data-mode],[data-scene],[data-person],[data-toggle],[data-eye]').forEach(el=>{
  const v=el.dataset;
  el.setAttribute('aria-pressed',v.mode!==undefined?mode===+v.mode:v.scene!==undefined?s.scene===+v.scene:v.person!==undefined?s.selected===+v.person:v.eye!==undefined?[1.05,1.6,2.25][+v.eye]===s.eye:!!s[v.toggle])
 });
 $('.ps-free').hidden=!!mode;$('.ps-quiz').hidden=!mode;
 $('[data-do=undo]').hidden=!!mode;$('[data-do=undo]').disabled=!history.length;
 $('[data-do=reset]').hidden=!!mode;
 $('.ps-chip').textContent=mode===1?'点击画面，标出消失点':mode===2?'拖动 B 的头顶调整身高':views[s.scene]+'   /   一点透视';
 $('.ps-bottom').hidden=!!mode;
 if(!mode){
  const [x,depth]=s.points[s.selected];
  const [lo,hi]=bounds(depth);
  $('.ps-chip').textContent=views[s.scene]+'   /   '+ 'ABC'[s.selected]+' · '+names[s.selected];
  range('x').min=Math.ceil(lo*100)/100;range('x').max=Math.floor(hi*100)/100;
  range('depth').min=Math.ceil(near()*20)/20;
  const values={cx:[s.cx,Math.round(s.cx/10)+'%'],cy:[s.cy,Math.round(100*s.cy/H)+'%'],x:[x,Math.abs(x)<.005?'正中':(x<0?'左 ':'右 ')+Math.abs(x).toFixed(2)+' m'],depth:[depth,depth.toFixed(1)+' m']};
  for(const [id,[v,label]] of Object.entries(values)){let el=range(id);el.value=v;el.previousElementSibling.textContent=label}
  $('.ps-bottom p').textContent=s.measure?'A、B、C 实际身高均为 1.72 m。标注的米数是人物的纵深距离，距离加倍时画面中的身高减半。':!s.axis&&!s.grid?'可拖动人物，或用滑块调整视平线和消失点。打开辅助线，检查各条纵深线是否汇向同一个点。':s.eye===EYES?'拖动红点调整透视，拖动人物改变远近。平视时观察者与行人眼高相同，视平线穿过三人的眼睛。':s.eye<EYES?'低视角下，视平线穿过行人的腰部附近。拖动人物，比较地面和头顶的位置。':'高视角下，视平线高于三人的头顶。越远的人，脚底越靠近视平线。';
 }else{
  if(mode===2){range('guess').value=quiz.guess;range('guess').previousElementSibling.textContent=quiz.guess.toFixed(1)+'%';range('guess').disabled=quiz.checked}
  $('[data-do=check]').disabled=quiz.checked||mode===1&&!quiz.pos;
  $('[data-do=again]').disabled=!quiz.checked;
 }
 cancelAnimationFrame(paintId);paintId=requestAnimationFrame(()=>paint());
}
function stash(){try{localStorage.setItem(key,JSON.stringify(plan))}catch{feedback('当前浏览器未能保存构图设置')}}
function remember(){
 const value=JSON.stringify(plan);if(history.at(-1)!==value)history.push(value);
 if(history.length>50)history.shift()
}
function adjust(id,n){
 const p=plan.points[plan.selected];
 if(id==='guess')quiz.guess=n;
 else if(id==='x')p[0]=n;
 else if(id==='depth')p[1]=n;
 else plan[id]=n;
 update()
}
function challenge(){
 const layout=defaults();layout.scene=plan.scene;
 layout.cx=Math.round(rnd(315,685));layout.cy=Math.round(rnd(mode===2?197:156,270));
 layout.points=[[-1.31,5.3],[1.39,rnd(6.8,10.6)],[-.65,15]];
 quiz={layout,checked:false,pos:null,guess:17.5};
 $('.ps-quiz strong').textContent=mode===1?'找出纵深线交汇的位置':'让 B 和另外两人一样高';
 $('.ps-ask').innerHTML=mode===1?'<p>沿两侧墙脚向远处延伸，在画面中点击交点。可用方向键微调，再核对答案。</p>':'<p>绿色背包行人的脚底固定。参照另两人的眼高，拖动头顶或调整滑块。</p>'+slider('B 占画面高度','guess',12,53,.1);
 $('.ps-answer').textContent='';
 update()
}
function check(){
 if(quiz.checked)return;
 quiz.checked=true;
 let msg,ok=false;
 if(mode===1){
  const dx=s.cx-quiz.pos[0],dy=s.cy-quiz.pos[1];
  const e=Math.hypot(dx,dy);ok=e<=24;
  const advice=(Math.abs(dx)>9?(dx>0?'右':'左'):'')+(Math.abs(dy)>9?(dy>0?'下':'上'):'');
  msg='偏差为画面宽度的 '+(e/10).toFixed(1)+'%。'+(ok?'红点是准确交点，横向的视平线穿过这里。':'重试时把标记往'+advice+'方移，留意两侧墙脚的延长线。')
 }else{
  const correct=100*F*HEIGHT/(H*s.points[1][1]),e=Math.abs(quiz.guess/correct-1)*100;
  ok=e<=6;msg='正确身高占画面 '+correct.toFixed(1)+'%，你的相对误差为 '+e.toFixed(1)+'%。'+(ok?'绿色线段标出头顶，眼睛就在视平线附近。':quiz.guess>correct?'人物偏高，试着把头顶往下移。':'人物偏矮，试着把头顶往上移。')
 }
 $('.ps-answer').textContent=(ok?'判断准确。':'再观察一下。')+msg;
 update()
}
function pointer(e){const r=canvas.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
function move(e){
 if(!drag||drag.id!==e.pointerId)return;
 let [x,y]=pointer(e);x-=drag.dx;y-=drag.dy;
 if(mode===1)quiz.pos=[clamp(x,0,W),clamp(y,0,H)];
 else if(mode===2)quiz.guess=clamp(100*(geometry(1).y-y)/H,12,53);
 else if(drag.type==='vanish'){plan.cx=Math.round(x);plan.cy=Math.round(y)}
 else if(drag.type==='horizon')plan.cy=Math.round(y);
 else {
  const z=drag.worldY!=null?clamp(F*(s.eye-drag.worldY)/Math.max(1,y+drag.dy-s.cy),near(),26):clamp(F*s.eye/Math.max(1,y-s.cy),near(),26);
  s.points[s.selected]=[(x-s.cx)*z/F,z]
 }
 update()
}
canvas.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||mode&&quiz.checked)return;
 const [x,y]=pointer(e),touch=e.pointerType==='touch',margin=touch?41:23;
 let type='guess',dx=0,dy=0;
 if(!mode){
  const hits=[s.selected,...[0,1,2].filter(i=>i!==s.selected)].map(geometry).filter(g=>Math.abs(g.x-x)<Math.max(margin,g.p*.36)&&y>=g.top-8&&y<=g.y+42).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x));
  const vp=(s.axis||s.grid)&&Math.hypot(x-s.cx,y-s.cy)<margin&&!(hits.length&&Math.abs(hits[0].x-x)<Math.abs(x-s.cx)&&Math.hypot(x-s.cx,y-s.cy)>16);
  if(vp){type='vanish';dx=x-s.cx;dy=y-s.cy}
  else if(hits.length){
   type='body';const g=hits[0];dx=x-g.x;dy=y-g.y;
   remember();s.selected=g.i
  }else if(s.axis&&Math.abs(y-s.cy)<margin){type='horizon';dy=y-s.cy}
  else return;
  if(type!=='body')remember()
 }
 canvas.setPointerCapture(e.pointerId);drag={type,dx,dy,id:e.pointerId};canvas.style.cursor='grabbing';
 if(type==='body'&&y>s.cy+40)drag.worldY=-dy*plan.points[plan.selected][1]/F;
 if(mode)move(e);else update()
};
canvas.onpointermove=move;
canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>{if(drag){drag=null;canvas.style.cursor='';stash()}};
canvas.onkeydown=e=>{
 if(!e.key.startsWith('Arrow')||mode&&quiz.checked)return;e.preventDefault();
 const dx=Number(e.key==='ArrowRight')-Number(e.key==='ArrowLeft'),dy=Number(e.key==='ArrowDown')-Number(e.key==='ArrowUp');
 if(mode===1){
  const p=quiz.pos||[500,245];quiz.pos=[clamp(p[0]+4*dx,0,W),clamp(p[1]+4*dy,0,H)]
 }else if(mode===2)quiz.guess=clamp(quiz.guess+.5*(dx-dy),12,53);
 else{if(!e.repeat)remember();if(e.shiftKey){s.cx+=5*dx;s.cy+=5*dy}else{s.points[s.selected][0]+=dx*.05;s.points[s.selected][1]-=dy*.15}}
 update();stash()
};
root.onpointerdown=e=>{if(e.target.dataset.range&&!mode)remember()};
root.onkeydown=e=>{if(e.target.dataset.range&&!mode&&!e.repeat)remember();if(e.key==='Escape'&&root.classList.contains('ps-open'))expand(false)};
root.oninput=e=>{if(e.target.dataset.range)adjust(e.target.dataset.range,+e.target.value)};
root.onchange=()=>stash();
function expand(on){
 if(on){lastFocus=document.activeElement;root.classList.add('ps-open');document.body.classList.add('ps-full');canvas.focus({preventScroll:true})}
 else{root.classList.remove('ps-open');document.body.classList.remove('ps-full');lastFocus?.focus({preventScroll:true})}
 const b=$('[data-do=expand]');b.title=on?'收起画面':'展开画面';b.setAttribute('aria-label',b.title);b.innerHTML=on?'收起':icon('expand')
}
root.onclick=async e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset,k=d.do;
 if(d.mode!==undefined){if(+d.mode===mode)return;mode=+d.mode;if(mode)challenge();else update();return}
 if(k==='expand'){expand(!root.classList.contains('ps-open'));return}
 if(mode){
  if(k==='next')challenge();
  if(k==='check')check();
  if(k==='again'){quiz.checked=false;$('.ps-answer').textContent='';update()}
  return
 }
 if(k==='save'||k==='draw'){
  paint(true);
  const img=canvas.toDataURL('image/png');paint();
  if(k==='draw'){if(root.classList.contains('ps-open'))expand(false);api.trace(img);return}
  b.disabled=true;try{await api.save(img,views[s.scene],JSON.parse(JSON.stringify(s)));if(!disposed)feedback('构图已存入个人作品墙')}catch{feedback('保存失败，请检查本机存储空间')}finally{b.disabled=false}
  return
 }
 if(k==='undo'){if(history.length)plan=JSON.parse(history.pop())}
 else{
  remember();
  if(k==='reset')plan=defaults();
  if(d.scene!==undefined)plan.scene=+d.scene;
  if(d.toggle)plan[d.toggle]=!plan[d.toggle];
  if(d.person!==undefined)plan.selected=+d.person;
  if(d.eye!==undefined)plan.eye=[1.05,1.6,2.25][+d.eye]
 }
 update();stash()
};
update();
return ()=>{disposed=true;clearTimeout(noticeId);cancelAnimationFrame(paintId);document.body.classList.remove('ps-full');root.onkeydown=root.onpointerdown=root.onclick=root.oninput=root.onchange=null;root.replaceChildren()}
}
})();
