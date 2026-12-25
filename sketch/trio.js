/* 线间速写 · 三人场景实验室
   右手坐标，米为单位。地面为 y=0，街道向 -z 延伸。所有人物共用一个深度缓冲区。 */
window.createTrio=function(root,T,api){
'use strict';
const {Scene,Group,Renderer,Camera,V3,V2,Plane,Mesh,Basic,Light,Hemi,Shadow,Texture,Ray,
  makeBody,limits,joints,labels,sections,poses,icons}=T;
const copy=x=>JSON.parse(JSON.stringify(x)),clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),rad=x=>x*Math.PI/180;
const storeKey='linePro.trio.1',letters='ABC',H=630,W=1000,colors=['#b04726','#34675e','#655440'];
const scenes=['街角商店','美术馆','透视网格'],jointAxes=['前后弯曲','水平旋转','侧向展开'];
const startPerson=(preset,x,d,yaw,mat='wood')=>({preset,x,d,yaw,mat,pose:copy(poses[preset]),joint:'spine'});
const initial=()=>({kind:'trio',actors:[startPerson('walk',-1.03,3.55,36),startPerson('reach',1.25,4.8,-42,'plaster'),startPerson('neutral',-.61,7.65,158)],
  active:0,scene:0,cx:508,cy:183,eye:1.6,yaw:0,pitch:0,zoom:1,azimuth:-34,elevation:49,
  axis:true,grid:false,measure:false,highlight:true,ground:true});
let state=initial(),mode=0,test=null,focus=false,tool='move',drag=null,hover='',undo=[],redo=[],frame=0,dead=false,toastId,recorded=false;
const $=s=>root.querySelector(s),all=s=>root.querySelectorAll(s);
const person=()=>state.actors[state.active],keyFromId=j=>j.replace(/[LR]$/,'');
const presetLabel=p=>icons.find(a=>a[0]===p)?.[1]||'自定姿态';
const degrees=n=>Math.round(n)+'°',meters=n=>n.toFixed(2)+' m';
function remember(){
 const last=JSON.stringify(state);if(undo.at(-1)!==last)undo.push(last);if(undo.length>55)undo.shift();redo=[];recorded=false
}
function persist(){if(!mode)try{localStorage.setItem(storeKey,JSON.stringify(state))}catch{say('浏览器无法记住设置，可另存到作品墙')}}
function valid(x){return x?.kind==='trio'&&x.actors?.length===3&&x.actors.every(a=>joints.every(j=>a.pose?.[j]))}
try{let saved=JSON.parse(localStorage.getItem(storeKey));if(valid(saved))state=saved}catch{}
if(valid(window.pendingTrio)){remember();state=copy(window.pendingTrio);delete window.pendingTrio;persist()}
const btn=(key,html,title='')=>'<button type="button" data-t="'+key+'"'+(title?' title="'+title+'" aria-label="'+title+'"':'')+'>'+html+'</button>';
const seg=(key,items)=>'<div class="tt-seg">'+items.map((v,i)=>btn(key+i,v)).join('')+'</div>';
const field=(id,label,min,max,step=1)=>'<label class="tt-range"><span>'+label+'</span><output></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" aria-label="'+label+'" data-k="'+id+'"></label>';
const head=(t,other='')=>'<div class="tt-row"><b>'+t+'</b>'+other+'</div>';
root.innerHTML=`
 <div class="tt-heading"><div><a href="#/practice">← 互动训练</a><h1>三人场景实验室</h1></div>
 <div class="tt-actions">${btn('reset','全部复位')}${btn('award','完成动态 +10')}${btn('save','存入作品墙')}${btn('trace','定格临摹 ↗')}</div></div>
 <div class="tt-layout">
 <aside class="tt-left">
 <section>${head('场景人物','<small>FIGURES</small>')}
 <div class="tt-actors">${[0,1,2].map(i=>btn('actor'+i,'<b style="background:'+colors[i]+'">'+letters[i]+'</b><span></span><small></small>')).join('')}</div>
 <div class="tt-combo">${seg('arrange',['交谈','同行','排练'])}</div></section>
 <section>${head('姿态预设',btn('neutral','重置姿态'))}
 <div class="tt-poses">${icons.map(([key,name,x,y,d])=>btn('pose-'+key,'<svg viewBox="0 0 32 40" aria-hidden="true"><circle cx="'+x+'" cy="'+y+'" r="3.3"/><path d="'+d+'"/></svg>'+name)).join('')}</div></section>
 <section>${head('选择关节','<small>16 JOINTS</small>')}
 ${sections.map(([title,js])=>'<div class="tt-joints"><small>'+title+'</small><div>'+js.map(j=>btn('joint-'+j,labels[j])).join('')+'</div></div>').join('')}</section>
 </aside>
 <div class="tt-main"><div class="tt-strip">${seg('mode',['自由构图','找消失点','估人物高度'])}
 <div>${btn('undo','↶ 撤销')}${btn('redo','↷ 重做')}${btn('wide','⛶','展开画面')}</div></div>
 <div class="tt-stage"><canvas class="tt-gl"></canvas><canvas class="tt-hud" tabindex="0" aria-label="三人三维场景，可拖动人物、关节和消失点。按方向键移动当前人物。"></canvas>
 <div class="tt-stage-top">${seg('tool',['移动人物','调节关节','环绕观察'])}${btn('focus','单人精调')}</div>
 <div class="tt-stage-foot"><button type="button" class="tt-light" title="拖动光照方向" aria-label="拖动光照方向"><i></i></button>
 <div class="tt-zoom">${btn('minus','−','缩小')}${btn('zoom','100%')}${btn('plus','＋','放大')}</div></div>
 <div class="tt-note" role="status"></div></div>
 <div class="tt-tip"></div>
 <div class="tt-lesson" hidden><h2></h2><p></p><div>${field('guess','B 的画面高度',12,54,.1)}</div><strong aria-live="polite"></strong><div>${btn('check','核对答案')}${btn('again','再试一次')}${btn('next','换一题 →')}</div></div>
 <div class="tt-lower">
 <div class="tt-row">${seg('scene',scenes)}<div class="tt-switches">${['视平线','辅助线','身高尺','关节高亮','地面辅助线'].map((v,i)=>btn(['axis','grid','measure','highlight','ground'][i],v)).join('')}</div></div>
 <div class="tt-base"><div>观察高度${seg('eye',['低','平','高'])}</div>${field('cx','消失点位置',205,795)}${field('cy','视平线位置',100,390)}</div>
 <div class="tt-base"><div>观察视角${seg('view',['正面','侧面','背面'])}</div>${field('yaw','水平视角',-180,180)}${field('pitch','俯仰视角',-42,62)}</div></div>
 </div>
 <aside class="tt-right">
 <section>${head('<span class="tt-tag"></span> · 空间位置',btn('place','位置复位'))}
 ${field('x','左右位置',-2.65,2.65,.01)}${field('d','纵深距离',2.5,26,.01)}${field('turn','人物朝向',-180,180)}
 <div class="tt-dist"></div></section>
 <section>${head('<span class="tt-title"></span>',btn('zero','关节归零'))}
 ${jointAxes.map((name,i)=>field('r'+'xyz'[i],name,-180,180)).join('')}
 <div class="tt-row tt-mat">人物材质${seg('mat',['原木','石膏'])}</div></section>
 <section>${head('场景光源',btn('sun','重置光源'))}${field('azimuth','光源方位',-180,180)}${field('elevation','光源高度',10,85)}
 </section>
 </aside></div>
 <div class="tt-end"><a href="#/practice/scene">一点透视练习 ↗</a><a href="#/practice/puzzle">单人关节实验室 ↗</a>${btn('camera','重置视角')}<span>3 人物　/　48 关节</span></div>`;
function say(msg){$('.tt-note').textContent=msg;clearTimeout(toastId);toastId=setTimeout(()=>$('.tt-note').textContent='',2700)}
const gl=$('.tt-gl'),hud=$('.tt-hud'),c=hud.getContext('2d');
hud.width=W*2;hud.height=H*2;c.scale(2,2);
const world=new Scene(),camera=new Camera(45,W/H,.035,120),ray=new Ray();
let renderer;
try{renderer=new Renderer({canvas:gl,alpha:true,antialias:true,preserveDrawingBuffer:true})}
catch{root.innerHTML='<div class="tt-fallback">三人场景需要 WebGL 2。请打开浏览器硬件加速后刷新。<a href="#/practice/scene">继续使用一点透视练习 →</a></div>';return}
renderer.outputColorSpace=T.sRGB;renderer.setSize(1600,1008,false);renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCF;renderer.shadowMap.autoUpdate=false;
const sun=new Light(0xfff6e4,2.36),fill=new Light(0xfff6f1,1.32);
world.add(sun,sun.target,fill,new Hemi(0xfffcf0,0xce9e70,1.46));
sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00025;sun.shadow.normalBias=.004;
const matter=new Set(),quad=new Plane(1,1);matter.add(quad);
function plane(parent,w,h,material,x,y,z,rx=0,ry=0){
 const m=new Mesh(quad,material);m.scale.set(w,h,1);m.position.set(x,y,z);m.rotation.set(rx,ry,0,'YXZ');parent.add(m);matter.add(material);return m
}
function texture(width,height,fn){
 const tile=document.createElement('canvas');tile.width=width;tile.height=height;fn(tile.getContext('2d'),width,height);
 const map=new Texture(tile);map.colorSpace=T.sRGB;map.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());matter.add(map);return map
}
function surface(map){return new Basic({map,side:2})}
const street=new Group(),museum=new Group(),studio=new Group();
world.add(street,museum,studio);
const floor=plane(world,92,92,new Shadow({opacity:.24,color:0x584731}),0,0,-7,-Math.PI/2);floor.receiveShadow=true;
const floorMap=texture(1024,1024,(g,w,h)=>{
 g.fillStyle='#ebe5d7';g.fillRect(0,0,w,h);
 for(let i=0;i<8;i++)for(let j=0;j<8;j++){
  g.fillStyle=['#f1ecdf','#ece6d9','#eee9dd','#efe9dc'][(i*7+j*3+i*j)%4];g.fillRect(i*128,j*128,128,128);
  g.strokeStyle='#b7b09f';g.lineWidth=.95;g.strokeRect(i*128,j*128,128,128)
 }
});
floorMap.wrapS=floorMap.wrapT=1000;floorMap.repeat.set(11.5,11.5);
const ground=plane(world,92,92,surface(floorMap),0,-.006,-6,-Math.PI/2);
const gridMap=texture(1024,1024,(g,w,h)=>{g.fillStyle='#f6f2e9';g.fillRect(0,0,w,h);g.strokeStyle='#c8bda9';g.lineWidth=1.5;for(let i=0;i<=8;i++)for(let j=0;j<=8;j++)g.strokeRect(i*128,j*128,128,128)});
gridMap.wrapS=gridMap.wrapT=1000;gridMap.repeat.set(11.5,11.5);
const soft=texture(128,128,g=>{let a=g.createRadialGradient(64,64,1,64,64,64);a.addColorStop(0,'#35241588');a.addColorStop(1,'#50342100');g.fillStyle=a;g.fillRect(0,0,128,128)});
const bodies=[0,1,2].map((i)=>{
 const body=makeBody(),carrier=new Group();world.add(carrier);body.pose(poses.neutral);
 const ratio=1.72/body.bounds.max.y;carrier.scale.setScalar(ratio);
 const feet=body.parts.filter(part=>part.userData.kind==='wood'&&part.userData.id.startsWith('ankle')).map(foot=>({foot,
 shade:plane(world,.29,.4,new Basic({map:soft,transparent:true,depthWrite:false}),0,.003,0,-Math.PI/2)}));
 body.parts.forEach(m=>m.userData.actor=i);return {carrier,body,feet,signature:''}
});
const parts=bodies.flatMap(x=>x.body.parts);
function poseAll(){
 state.actors.forEach((a,i)=>{
  const {carrier,body,feet}=bodies[i],sig=JSON.stringify(a.pose);
  if(bodies[i].signature!==sig){
   // 在模型自身坐标中求最低点，避免把世界缩放算入关节高度。
   carrier.remove(body.root);body.pose(a.pose);carrier.add(body.root);bodies[i].signature=sig
  }
  carrier.position.set(a.x,0,-a.d);carrier.rotation.y=rad(a.yaw);carrier.updateMatrixWorld(true);
  body.style(i===state.active&&state.highlight&&!mode?a.joint:'',hover.startsWith(i+':')&&state.highlight?hover.slice(2):'',a.mat);
  for(const {foot,shade} of feet){
   const v=new V3(0,-.306,.26).applyMatrix4(foot.matrixWorld);
   shade.position.set(v.x,.002,v.z);shade.material.opacity=clamp(1-v.y*9,0,1);
   const dir=new V3(0,0,1).transformDirection(foot.matrixWorld);
   shade.rotation.set(-Math.PI/2,Math.atan2(dir.x,dir.z),0,'YXZ')
  }
 })
}


// 店面、美术馆和结构网格都以真实尺寸布置在道路两侧。
const facades=[[],[]];
function panelMap(style,index){
 return texture(640,1080,(g,w,h)=>{
  function box(x,y,a,b,color,stroke='#857f70'){g.fillStyle=color;g.fillRect(x,y,a,b);if(stroke){g.strokeStyle=stroke;g.lineWidth=2;g.strokeRect(x,y,a,b)}}
  box(0,0,w,h,style===0?'#e8e2cf':style===1?'#faf6ea':'#f5f1e8');
  if(style===0){
   box(0,1008,w,73,'#b9b4a5');
   for(let i=0;i<4;i++){
    let x=24+i*148;
    box(x,533,146,478,'#62756c');box(x+10,557,126,363,i%2?'#b2c1b7':'#9eb2ab');
    box(x+10,811,126,109,'#798d84',null);
    box(x+10,540,126,79,'#bfcabd','#6c7c72');
    box(x+8,633,130,2,'#eae1cd',null);
    g.fillStyle='#fff5';g.beginPath();g.moveTo(x+15,770);g.lineTo(x+93,645);g.lineTo(x+109,645);g.fill();
    box(x+8,931,130,62,'#516a60','#384e48')
   }
   box(0,445,w,68,['#904830','#49645c','#5b6256'][index]);
   g.font='bold 37px Georgia';g.fillStyle='#fff7e5';g.textAlign='center';g.fillText(['CAFÉ   •   08','ATELIER','LIBRAIRIE'][index],320,493);
   box(0,394,w,21,'#ccc2b0');
   for(let x of [53,368]){box(x,48,213,292,'#b8c3b7');box(x+14,64,185,260,'#a5b2ac');box(x+94,48,14,292,'#eee3c9');box(x,134,213,10,'#eee3c9');box(x-15,337,242,20,'#c0b9a9')}
  }else if(style===1){
   box(0,1040,w,40,'#b8aa99');box(0,215,w,11,'#b8b1a2');
   box(94,544,450,308,'#50483b');box(100,550,438,296,'#fffcf3');
   box(130,580,378,236,['#d8cbb3','#e9c4a6','#c8d6cf'][index],null);
   g.fillStyle=index===0?'#b94e31':'#f6e5c5';g.beginPath();g.arc(367,655,57,0,Math.PI*2);g.fill();
   g.fillStyle=['#557369','#a45538','#445e65'][index];g.beginPath();g.moveTo(130,795);g.bezierCurveTo(276,745,264,605,369,704);g.lineTo(508,654);g.lineTo(508,816);g.lineTo(130,816);g.fill();
   box(97,881,107,21,'#c9c2b5',null)
  }else{g.lineWidth=1.35;g.strokeStyle='#c8bfae';for(let j=0;j<4;j++)for(let k=0;k<4;k++)g.strokeRect(160*j,1080-k*200,160,-200)}
  if(style!==2)box(0,0,19,h,'#dad1c0')
 })
}
function awningMap(index){
 return texture(512,128,g=>{
  g.fillStyle=index===0?'#ad4c2c':'#48645c';g.fillRect(0,0,512,128);
  if(index===0){g.fillStyle='#f6dcb7';for(let x=0;x<512;x+=64)g.fillRect(x,0,23,128)}
  g.fillStyle='#35261445';g.fillRect(0,120,512,8)
 })
}
for(let i=0;i<2;i++){
 const dir=i?1:-1;
 for(const [k,layer] of [street,museum,studio].entries()){
  const side=new Group();layer.add(side);facades[i].push(side);
  const maps=[0,1,2].map(j=>surface(panelMap(k,j))),roofs=k===0?[surface(awningMap(0)),surface(awningMap(1))]:[];
  for(let seq=-4;seq<14;seq++){
   const z=-seq*3.2,idx=(seq+i+15)%3;
   const panel=plane(side,3.2,5.4,maps[idx],3.28*dir,2.7,z,0,-dir*Math.PI/2);
   if(k===0){
    const aw=plane(side,3.2,.8,roofs[idx?1:0],dir*2.92,2.62,z,-1.16,-dir*Math.PI/2);
    plane(side,3.2,.12,roofs[idx?1:0],dir*2.55,2.41,z,0,-dir*Math.PI/2)
   }
  }
 }
}
const cap=surface(texture(1024,700,(g,w,h)=>{
 g.fillStyle='#f7f4eb';g.fillRect(0,0,w,h);for(let j=0;j<31;j++){
  let y=270+Math.sin(j*2.75)*84;g.fillStyle=j%2?'#d4d6c9':'#dedfd3';g.fillRect(j*35,y,40,520);
  g.fillStyle='#b9c2b6';for(let k=0;k<9;k++)g.fillRect(j*35+5,y+17+k*22,12,12)
 }
}));
plane(street,27,12,cap,0,5.95,-44);plane(street,27,12,cap,0,5.95,15,0,Math.PI);
const ceil=new Group();museum.add(ceil);
const white=new Basic({color:0xfffcf2,side:2}),cream=new Basic({color:0xe6decc,side:2});
plane(ceil,6.56,50,cream,0,4.7,-12,Math.PI/2);
for(let k=0;k<16;k++)plane(ceil,2.7,1.9,white,0,4.67,8-k*3,Math.PI/2);
const focusPoint=new V3();
function setupCamera(){
 const a=person();
 let lens=746;
 if(!mode&&!focus&&!state.yaw&&!state.pitch){
  for(const o of state.actors){
   lens=Math.min(lens,(H-60-state.cy)*(o.d-.24)/state.eye,
   (state.cx-34)*(o.d-.18)/Math.max(.01,.62-o.x),
   (W-state.cx-34)*(o.d-.18)/Math.max(.01,.62+o.x),
   (state.cy-57)*(o.d-.18)/Math.max(.01,1.76-state.eye))
  }
 }
 const f=focus?665:lens*state.zoom;
 camera.fov=2*Math.atan(H/(2*f))*180/Math.PI;
 camera.aspect=W/H;camera.updateProjectionMatrix();
 const orbit=!!(state.pitch||state.yaw||focus);
 if(!orbit){camera.position.set(0,state.eye,0);camera.rotation.set(0,0,0);
  camera.projectionMatrix.elements[8]=1-state.cx*2/W;camera.projectionMatrix.elements[9]=state.cy*2/H-1
 }else{
  const xs=state.actors.map(o=>o.x),ds=state.actors.map(o=>o.d);
  focusPoint.set(focus?a.x:(Math.max(...xs)+Math.min(...xs))/2,focus?.91:.85,focus?-a.d:-(Math.min(...ds)+Math.max(...ds))/2);
  const direction=new V3().setFromSphericalCoords(1,rad(90-state.pitch),rad(state.yaw));
  camera.position.copy(focusPoint).add(direction);camera.lookAt(focusPoint);camera.updateMatrixWorld();
  let radius=2.55;
  if(!focus)for(const o of state.actors){
   const v=new V3(o.x,.86,-o.d).applyMatrix4(camera.matrixWorldInverse);
   radius=Math.max(radius,1+v.z+Math.max((Math.abs(v.x)+.84)*746/446,(Math.abs(v.y)+1.03)*746/250))
  }
  const r=focus?2.55/state.zoom:radius/state.zoom;
  camera.position.copy(focusPoint).addScaledVector(direction,r);
  camera.fov=2*Math.atan(H/(2*(focus?665:746)))*180/Math.PI;camera.updateProjectionMatrix()
 }
 camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();camera.updateMatrixWorld(true);
 street.visible=state.scene===0;museum.visible=state.scene===1;studio.visible=state.scene===2;
 facades.forEach((walls,i)=>walls.forEach(w=>w.visible=camera.position.x*(i?1:-1)<2.5));
 ceil.visible=camera.position.y<4.5;
 ground.visible=camera.position.y>=0;floor.visible=ground.visible;
 ground.material.map=state.ground?(state.scene===2?gridMap:floorMap):null;ground.material.color.set(state.ground?0xffffff:0xf1ecdf);
 ground.material.needsUpdate=true;
 const zs=state.actors.map(o=>o.d),mid=(Math.min(...zs)+Math.max(...zs))/2;
 sun.target.position.set(0,.9,-mid);
 sun.position.setFromSphericalCoords(27,rad(90-state.elevation),rad(state.azimuth)).add(sun.target.position);
 const reach=Math.max(4.2,(Math.max(...zs)-Math.min(...zs))*.5+2.6);
 Object.assign(sun.shadow.camera,{left:-reach,right:reach,top:reach,bottom:-reach,near:.1,far:60});
 sun.shadow.camera.updateProjectionMatrix();fill.position.set(-5*Math.sin(rad(state.azimuth)),6,-mid-5*Math.cos(rad(state.azimuth)));
 renderer.shadowMap.needsUpdate=true;
}
function project(x,y,d){let p=new V3(x,y,-d).project(camera);return [(p.x+1)*W/2,(1-p.y)*H/2]}
function coords(i){
 const a=state.actors[i],base=project(a.x,0,a.d),top=project(a.x,bodies[i].body.bounds.max.y*bodies[i].carrier.scale.x,a.d);
 return {x:base[0],y:base[1],top:top[1],badge:Math.min(H-26,base[1]+26)}
}
function stroke(a,b,col,w=1.8,dash=[]){
 c.beginPath();c.moveTo(...a);c.lineTo(...b);c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash);c.stroke();c.setLineDash([])
}
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function label(str,x,y,col='#473729',size=17,bg='#fffcf3e6'){
 c.font='600 '+size+'px "Microsoft YaHei",sans-serif';c.textAlign='center';c.textBaseline='middle';
 const w=c.measureText(str).width+18;
 x=clamp(x,w/2+4,W-w/2-4);
 if(bg){c.fillStyle=bg;c.fillRect(x-w/2,y-size*.84,w,size*1.7)}
 c.fillStyle=col;c.fillText(str,x,y)
}
function decorate(clean){
 const vp=[state.cx,state.cy],show=!mode||test.ok,orbit=state.yaw||state.pitch||focus;
 c.clearRect(0,0,W,H);
 if(!orbit&&show){
  if(mode||state.grid){
   for(let x of [-3.28,-1.5,0,1.5,3.28])stroke(vp,project(x,0,.6),'#2f645fc2',1.6,[9,6]);
   for(let x of [-3.28,3.28])stroke(vp,project(x,3.4,.6),'#2f645fc2',1.6,[9,6])
  }
  if(mode||state.axis){stroke([0,state.cy],[W,state.cy],'#b34424',1.65,[8,6]);label('视平线',52,state.cy-19,colors[0])}
  if(mode||state.axis||state.grid){dot(...vp,12,'#fff8ef');dot(...vp,8,colors[0]);if(!clean)label('消失点',vp[0],vp[1]-28,colors[0])}
 }
 state.actors.forEach((a,i)=>{
  if(focus&&i!==state.active)return;
  const {x,y,top,badge}=coords(i),selected=i===state.active;
  if(state.measure&&!mode){
   const dx=x+Math.abs(y-top)*.26+12;
   stroke([dx,y],[dx,top],colors[i]);for(let m=0;m<=8;m++)stroke([dx,y+m*(top-y)/8],[dx+(m%4?6:12),y+m*(top-y)/8],colors[i]);
   label(a.d.toFixed(2)+' m',x,Math.max(30,top-25),colors[i])
  }
  if(!clean&&(!mode||mode===2)){
   if(selected&&!mode){c.strokeStyle=colors[i];c.lineWidth=2.4;c.beginPath();c.ellipse(x,y,Math.max(22,Math.abs(y-top)*.18),8,0,0,2*Math.PI);c.stroke()}
   dot(x,badge,17,'#fff9ee');dot(x,badge,15,selected?colors[0]:'#3b362e');label(letters[i],x,badge+1,'#fff',18,null)
  }
 });
 if(mode===1&&test.point){
  const [x,y]=test.point;if(test.ok)stroke(vp,test.point,'#333',1.6,[5,4]);
  dot(x,y,12,'#ffffffad');stroke([x-18,y],[x+18,y],'#272526',2);stroke([x,y-18],[x,y+18],'#272526',2)
 }
 if(mode===2){
  const {x,y,top}=coords(1);stroke([x-47,top],[x+47,top],colors[0],2.3);
  if(test.ok){const target=y-test.target*H/100;stroke([x-68,target],[x+69,target],colors[1],3,[8,3]);label('目标高度',x+73,target-22,colors[1])}
 }
}
function paint(clean=false){
 cancelAnimationFrame(frame);frame=0;
 poseAll();setupCamera();
 bodies.forEach(({carrier,feet},i)=>{
  carrier.visible=!focus||state.active===i;
  if(mode===2&&i===1){carrier.scale.multiplyScalar(test.guess/test.target);carrier.updateMatrixWorld(true)}
  feet.forEach(({shade})=>shade.visible=ground.visible&&carrier.visible&&!(mode===2&&i===1));
  if(clean)bodies[i].body.style('','',state.actors[i].mat)
 });
 renderer.render(world,camera);decorate(clean);
 if(mode===2)bodies[1].carrier.scale.multiplyScalar(test.target/test.guess)
}
function snapshot(){
 paint(true);const out=document.createElement('canvas');out.width=gl.width;out.height=gl.height;
 const g=out.getContext('2d');g.fillStyle='#f9f6ee';g.fillRect(0,0,out.width,out.height);
 g.drawImage(gl,0,0);g.drawImage(hud,0,0,out.width,out.height);paint();return out
}


const button=id=>$('[data-t="'+id+'"]'),input=id=>$('[data-k="'+id+'"]');
function set(id,v,label,min,max){
 const el=input(id);if(min!=null){el.min=min;el.max=max}
 el.value=v;el.previousElementSibling.textContent=label
}
function update(){
 const a=person(),j=a.joint,orbit=state.pitch||state.yaw||focus;
 root.classList.toggle('tt-test',!!mode);
 $('.tt-lesson').hidden=!mode;$('.tt-tag').textContent=letters[state.active];$('.tt-title').textContent=labels[j];
 const actives=['mode'+mode,'actor'+state.active,'joint-'+j,'pose-'+a.preset,'scene'+state.scene,'mat'+Number(a.mat==='plaster'),'tool'+['move','pose','orbit'].indexOf(tool)];
 if(!orbit)actives.push('eye'+[1.05,1.6,2.25].indexOf(state.eye));
 if(!state.pitch)actives.push('view'+[0,90,180].indexOf(Math.abs(state.yaw)));
 for(const b of all('[data-t]')){
  const id=b.dataset.t;
  if(/^(actor|joint-|pose-|scene|mat|tool|eye|view|mode)/.test(id)||['axis','grid','measure','highlight','ground','focus'].includes(id))
   b.setAttribute('aria-pressed',id==='focus'?focus:actives.includes(id)||state[id]===true)
 }
 state.actors.forEach((o,i)=>{const el=button('actor'+i);el.querySelector('span').textContent=presetLabel(o.preset);el.querySelector('small').textContent=meters(o.d)});
 for(const [i,k] of ['rx','ry','rz'].entries())set(k,a.pose[j][k],degrees(a.pose[j][k]),...limits(j,i));
 set('x',a.x,meters(a.x));set('d',a.d,meters(a.d));set('turn',a.yaw,degrees(a.yaw));
 set('cx',state.cx,Math.round(state.cx/W*100)+'%');set('cy',state.cy,Math.round(state.cy/H*100)+'%');
 for(const k of ['yaw','pitch','azimuth','elevation'])set(k,state[k],degrees(state[k]));
 $('.tt-dist').textContent=state.actors.map((o,i)=>i===state.active?'':letters[state.active]+'–'+letters[i]+'  '+meters(Math.hypot(a.x-o.x,a.d-o.d))).filter(Boolean).join('　');
 const t=rad(state.azimuth),r=(85-state.elevation)/75*42;
 $('.tt-light i').style.left=(50+r*Math.sin(t))+'%';$('.tt-light i').style.top=(50-r*Math.cos(t))+'%';
 button('zoom').textContent=Math.round(100*state.zoom)+'%';button('minus').disabled=state.zoom<=.6;button('plus').disabled=state.zoom>=2.2;
 button('focus').textContent=focus?'返回三人':'单人精调';
 button('undo').disabled=!undo.length;button('redo').disabled=!redo.length;
 button('award').disabled=recorded;button('award').textContent=recorded?'已记录 ✓':'完成动态 +10';
 button('wide').textContent=root.classList.contains('tt-wide')?'收起':'⛶';
 $('.tt-tip').textContent=mode?mode===1?'沿地砖或墙脚寻找交点，点击画面作答。':'三人同高，脚底不动。拖动 B 人物的头顶横线，估计正确身高。':focus?'单人精调只放大当前人物。拖动关节调姿，点击「返回三人」恢复构图。':tool==='pose'?'拖动肢体调整关节，按 Shift 拖动可扭转。拖脚下字母移动人物。':tool==='orbit'?'拖动空白处环绕观察，滚轮缩放。点击正面返回一点透视。':orbit?'拖动人物在地面上移动。点击正面或调节消失点，回到一点透视。':'拖动人物调整远近，双击肢体进入调姿。拖动红点或虚线调整透视。';
 if(mode){
  set('guess',test.guess,test.guess.toFixed(1)+'%');
  input('guess').disabled=test.ok;
  button('check').disabled=test.ok||mode===1&&!test.point;button('again').disabled=!test.ok;
 }
 if(!frame)frame=requestAnimationFrame(()=>paint())
}
function homeCamera(){focus=false;state.yaw=0;state.pitch=0;state.zoom=1}
function choose(i){state.active=i;hover=''}
function poseChange(k,v){
 const a=person(),axis=['rx','ry','rz'].indexOf(k);
 a.pose[a.joint][k]=clamp(Math.round(v),...limits(a.joint,axis));a.preset='edit'
}
function adjust(k,v){
 if(mode){if(k==='guess')test.guess=v;return}
 let a=person();
 if(k==='x'||k==='d'){a[k]=v}
 else if(k==='turn')a.yaw=v;
 else if(k==='rx'||k==='ry'||k==='rz')poseChange(k,v);
 else{
  if(k==='cx'||k==='cy'){if(focus||state.yaw||state.pitch)homeCamera()}
  state[k]=v
 }
}
function sample(){
 const original=test.original;test={original,ok:false,point:null,guess:18};
 state=initial();state.scene=original.scene;state.axis=false;state.highlight=false;
 state.cx=330+Math.random()*320;state.cy=218+Math.random()*72;
 state.actors=[startPerson('neutral',-1.19,4.25,0),startPerson('neutral',1.32,5.25+Math.random()*2.8,0,'plaster'),startPerson('neutral',-.46,10.4,0)];
 state.active=1;test.target=746*1.72/state.actors[1].d*100/H;
 $('.tt-lesson h2').textContent=mode===1?'找出消失点':'估算 B 的人物高度';
 $('.tt-lesson p').textContent=mode===1?'点击纵深方向的平行线在画面中的交点，再核对答案。':'三人都处于自然站姿，实际身高都是 1.72 米。用 A 和 C 的眼高作参考。';
 input('guess').parentElement.hidden=mode===1;$('.tt-lesson strong').textContent='';
 update()
}
function check(){
 test.ok=true;
 let delta=mode===1?Math.hypot(test.point[0]-state.cx,test.point[1]-state.cy)/W*100:Math.abs(test.guess/test.target-1)*100;
 const result=delta<=(mode===1?2.5:6)?'判断准确。':'再观察一下。';
 $('.tt-lesson strong').textContent=result+(mode===1?'交点偏差为画面宽度的 '+delta.toFixed(1)+'%。红点为正确位置。':'正确高度占画面 '+test.target.toFixed(1)+'%，相对误差 '+delta.toFixed(1)+'%。绿色虚线标出目标高度。')
}
function quiz(n){
 if(!mode)test={original:copy(state)};
 mode=n;focus=false;tool='move';
 if(mode)sample();else {state=test.original;test=null;update()}
}
function wide(on){root.classList.toggle('tt-wide',on);document.body.classList.toggle('trio-full',on);button('wide').setAttribute('aria-label',on?'收起画面':'展开画面')}
function rollback(back){
 const from=back?undo:redo,to=back?redo:undo;if(!from.length)return;
 to.push(JSON.stringify(state));state=JSON.parse(from.pop());recorded=false;focus=false;update();persist()
}
function arrangement(which){
 const a=state.actors;
 const place=(i,preset,x,d,yaw,changes={})=>{
  const target=a[i];
  Object.assign(target,startPerson(preset,x,d,yaw,target.mat));
  for(const [k,val] of Object.entries(changes)){Object.assign(target.pose[k],val);target.preset='edit'}
 };
 if(which===0){
  place(0,'walk',-1.24,4.3,68,{shoulderR:{rx:12},elbowR:{rx:-65},neck:{ry:-26}});
  place(1,'neutral',.18,4.66,-35,{shoulderR:{rx:-30},elbowR:{rx:-68},neck:{ry:-19}});
  place(2,'neutral',1.42,3.81,-100,{neck:{ry:13},elbowL:{rx:-54}})
 }else if(which===1){
  place(0,'walk',-1.36,3.95,17);
  place(1,'walk',1.14,5.28,165,{neck:{ry:25}});
  place(2,'walk',-.48,7.06,-18,{shoulderL:{rx:-85},elbowL:{rx:-72}})
 }else{
  place(0,'crouch',-1.21,3.43,55);
  place(1,'reach',1.28,4.3,-56);
  place(2,'reach',-.55,6.57,-8,{shoulderL:{rx:5,rz:145},shoulderR:{rx:-5,rz:-145}})
 }
 state.active=0;state.cx=500;state.cy=188;state.eye=1.60;tool='move';homeCamera()
}

function activate(key){
 if(key==='wide'){wide(!root.classList.contains('tt-wide'));update();return}
 if(key.startsWith('mode')){if(mode!==+key.at(-1))quiz(+key.at(-1));return}
 if(mode){
  if(key==='check')check();
  if(key==='next')sample();
  if(key==='again'){test.ok=false;$('.tt-lesson strong').textContent=''}
  update();return
 }
 if(key==='undo'||key==='redo'){rollback(key==='undo');return}
 const a=person(),i=Number(key.at(-1));
 if(key==='save'){
  const b=button('save');b.disabled=true;
  api.save(snapshot().toDataURL('image/png'),copy(state)).then(()=>{if(!dead)say('已保存到作品墙，可重新编辑三人构图')}).catch(()=>say('无法写入本机作品墙，请检查剩余空间')).finally(()=>b.disabled=false);
  return
 }
 if(key==='trace'){
  if(root.classList.contains('tt-wide'))wide(false);
  api.trace(snapshot());update();return
 }
 if(key==='award'){if(!recorded){api.award();recorded=true;say('三人动态已记入学习档案 · +10 积分')}update();return}
 if(key.startsWith('actor'))choose(i);
 else if(key.startsWith('joint-')){tool='pose';a.joint=key.slice(6)}
 else if(key.startsWith('tool')){tool=['move','pose','orbit'][i];if(tool==='move')focus=false}
 else if(key==='focus'){focus=!focus;tool=focus?'pose':'move'}
 else{
  remember();
  if(key.startsWith('arrange'))arrangement(i);
  else if(key==='reset'){state=initial();focus=false;tool='move'}
  else if(key==='neutral'||key.startsWith('pose-')){
   a.preset=key==='neutral'?'neutral':key.slice(5);a.pose=copy(poses[a.preset])
  }else if(key==='zero'){a.pose[a.joint]={rx:0,ry:0,rz:0};a.preset='edit'}
  else if(key==='place'){const p=initial().actors[state.active];Object.assign(a,{x:p.x,d:p.d,yaw:p.yaw})}
  else if(key==='sun'){state.azimuth=-34;state.elevation=49}
  else if(key==='camera')homeCamera();
  else if(key==='minus'||key==='plus'||key==='zoom'){state.zoom=key==='zoom'?1:clamp(Math.round((state.zoom+(key==='plus'?.1:-.1))*10)/10,.6,2.2)}
  else if(key.startsWith('mat'))a.mat=i?'plaster':'wood';
  else if(key.startsWith('view')){state.pitch=0;state.yaw=[0,90,180][i];if(!focus)state.zoom=1}
  else if(key.startsWith('eye')){homeCamera();state.eye=[1.05,1.6,2.25][i]}
  else if(key.startsWith('scene'))state.scene=i;
  else if(['grid','axis','highlight','measure','ground'].includes(key)){
   if(['axis','grid'].includes(key)&&(focus||state.yaw||state.pitch)){homeCamera();state[key]=true}
   else state[key]=!state[key]
  }
 }
 update();persist()
}
root.onclick=e=>{const b=e.target.closest('[data-t]');if(b)activate(b.dataset.t)};
root.onpointerdown=e=>{if(!mode&&e.target.dataset.k)remember()};
root.oninput=e=>{if(e.target.dataset.k){adjust(e.target.dataset.k,+e.target.value);update()}};
root.onchange=persist;
function keyPress(e){
 if(api.blocked())return;
 if(e.key==='Escape'&&root.classList.contains('tt-wide')){wide(false);update()}
 if(!mode&&(e.ctrlKey||e.metaKey)&&['z','y'].includes(e.key.toLowerCase())){e.preventDefault();rollback(!e.shiftKey&&e.key.toLowerCase()==='z');return}
 if(e.target.dataset?.k&&!mode&&!e.repeat)remember();
 if(e.target!==hud||!e.key.startsWith('Arrow'))return;e.preventDefault();
 const dx=+(e.key==='ArrowRight')-+(e.key==='ArrowLeft'),dy=+(e.key==='ArrowDown')-+(e.key==='ArrowUp');
 if(mode){if(test.ok)return;if(mode===1){const [x,y]=test.point||[500,245];test.point=[clamp(x+4*dx,0,W),clamp(y+4*dy,0,H)]}
 else test.guess=clamp(test.guess+(dx-dy)*.5,12,54)}
 else{if(!e.repeat)remember();if(e.shiftKey){homeCamera();state.cx=clamp(state.cx+dx*5,205,795);state.cy=clamp(state.cy+dy*5,100,390)}
 else{person().x=clamp(person().x+dx*.05,-2.65,2.65);person().d=clamp(person().d-dy*.1,2.5,26)}}
 update();persist()
}
window.addEventListener('keydown',keyPress);


function xy(e){const r=hud.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]}
function worldRay(x,y){ray.setFromCamera(new V2(x*2/W-1,1-y*2/H),camera);return ray.ray}
function hit(x,y){
 worldRay(x,y);
 return ray.intersectObjects(parts,false).find(h=>!focus||h.object.userData.actor===state.active)?.object.userData
}
function groundPoint(x,y){
 ray.setFromCamera(new V2(x*2/W-1,1-y*2/H),drag.frozenCamera);const {direction:d,origin:o}=ray.ray;
 if(Math.abs(d.y)<.0005)return null;
 const t=-o.y/d.y;if(t<=0)return null;
 return [o.x+d.x*t,-o.z-d.z*t]
}
function onMove(e){
 const [x,y]=xy(e);
 if(!drag){
  if(mode||tool!=='pose'||e.pointerType!=='mouse')return;
  const h=hit(x,y),id=h?h.actor+':'+h.id:'';
  if(id!==hover){hover=id;hud.style.cursor=id?'grab':'';update()}return
 }
 if(drag.id!==e.pointerId)return;
 const dx=x-drag.x,dy=y-drag.y;
 if(mode){
  if(mode===1)test.point=[clamp(x,0,W),clamp(y,0,H)];
  else test.guess=clamp((coords(1).y-y)*100/H,12,54)
 }else if(drag.type==='vp'||drag.type==='line'){
  if(drag.type==='vp')state.cx=clamp(Math.round(drag.cx+dx),205,795);
  state.cy=clamp(Math.round(drag.cy+dy),100,390)
 }else if(drag.type==='orbit'){
  state.yaw=Math.round((drag.yaw-dx*.36+1980)%360-180);
  state.pitch=clamp(Math.round(drag.pitch+dy*.24),-42,62)
 }else if(drag.type==='place'){
  const p=groundPoint(drag.fx+dx,drag.fy+dy);
  if(p){person().x=clamp(p[0],-2.65,2.65);person().d=clamp(p[1],2.5,26)}
 }else if(drag.type==='pose'){
  const k=e.shiftKey?'ry':'rz',sign=/^(spine|chest|head|neck)$/.test(person().joint)?-1:1;
  if(Math.hypot(dx,dy)>1){poseChange('rx',drag.base.rx+dy*.53);poseChange(k,drag.base[k]+dx*.54*(e.shiftKey?1:sign))}
 }
 update()
}
hud.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||mode&&test.ok)return;
 const [x,y]=xy(e),tol=e.pointerType==='touch'?33:20;
 let type='orbit',info={};
 if(!mode){
  const h=hit(x,y),front=!focus&&!state.yaw&&!state.pitch;
  const badge=state.actors.map((a,i)=>coords(i)).findIndex((p,i)=>(!focus||state.active===i)&&Math.hypot(x-p.x,y-p.badge)<tol);
  if(front&&(state.grid||state.axis)&&Math.hypot(x-state.cx,y-state.cy)<=tol){type='vp';info={cx:state.cx,cy:state.cy}}
  else if((h||badge>=0)&&tool!=='orbit'){
   const i=badge>=0?badge:h.actor;choose(i);
   if(h&&badge<0&&tool==='pose'){
    type='pose';person().joint=h.id;info.base=copy(person().pose[h.id])
   }else if(!focus){
    type='place';const p=coords(i);info={fx:p.x,fy:p.y,frozenCamera:camera.clone()}
   }
  }else if(front&&state.axis&&Math.abs(y-state.cy)<tol){type='line';info.cy=state.cy}
  else if(tool==='move')return;
  remember()
 }
 hud.setPointerCapture(e.pointerId);drag={id:e.pointerId,x,y,type,...info};hud.style.cursor='grabbing';
 if(mode)onMove(e);else update()
};
hud.ondblclick=e=>{
 if(mode)return;const h=hit(...xy(e));if(!h)return;
 choose(h.actor);person().joint=h.id;tool='pose';update();persist()
};
hud.onpointermove=onMove;
hud.onpointerup=hud.onpointercancel=hud.onlostpointercapture=()=>{if(drag){drag=null;hud.style.cursor='';persist()}};
hud.onpointerleave=()=>{if(!drag&&hover){hover='';update()}};
hud.addEventListener('wheel',e=>{
 if(!mode&&(e.ctrlKey||tool==='orbit'||focus)){e.preventDefault();activate(e.deltaY>0?'minus':'plus')}
},{passive:false});
const lightPad=$('.tt-light');
lightPad.onpointerdown=lightPad.onpointermove=e=>{
 if(e.type==='pointerdown'){remember();lightPad.setPointerCapture(e.pointerId)}
 if(!lightPad.hasPointerCapture(e.pointerId))return;
 const r=lightPad.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=.5-(e.clientY-r.top)/r.height;
 state.azimuth=Math.round(Math.atan2(x,y)*180/Math.PI);
 state.elevation=Math.round(85-75*clamp(Math.hypot(x,y)/.42,0,1));update()
};
lightPad.onpointerup=persist;
update();
return ()=>{
 dead=true;cancelAnimationFrame(frame);clearTimeout(toastId);wide(false);
 window.removeEventListener('keydown',keyPress);
 for(const {body} of bodies)Object.values(body.materials).forEach(m=>matter.add(m));
 world.traverse(m=>{if(m.geometry)matter.add(m.geometry);if(m.material)matter.add(m.material)});
 matter.forEach(m=>m.dispose());sun.shadow.dispose();renderer.dispose();
 root.oninput=root.onchange=root.onclick=root.onpointerdown=null;root.replaceChildren()
}
};

