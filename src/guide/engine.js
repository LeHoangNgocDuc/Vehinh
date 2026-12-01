import {defs,ruler,compass,setSquare,protractor,pencil} from '../instruments/index.js';
import {dist,lerp,mix,polar,angle,clamp,easeInOutCubic,easeOutQuad,escapeXml,TAU} from '../core/geometry.js';
const coords=p=>`${Number(p[0].toFixed(3))} ${Number(p[1].toFixed(3))}`;
const line=(a,b)=>`M${coords(a)} L${coords(b)}`;
const stroke=(d,{aux=false,result=false}={})=>`<path d="${d}" fill="none" stroke="${aux?'#83aab7':result?'#0c7866':'#263b4f'}" stroke-width="${result?4:3}" stroke-linecap="round" stroke-linejoin="round" ${aux?'stroke-dasharray="7 7"':''}/>`;
function arcPath(c,r,a,b,t=1){const count=Math.max(2,Math.ceil(Math.abs(b-a)*24*t));let output='';for(let i=0;i<count;i++){const theta=a+(b-a)*t*i/(count-1);output+=`${i?' L':'M'}${coords(polar(c,r,theta))}`;}return output;}
function textLabel(p,text,dy=-20){const content=escapeXml(text),at=`x="${p[0]}" y="${p[1]+dy}" text-anchor="middle" font-family="Georgia,serif" font-size="23" font-style="italic" font-weight="700"`;return `<text ${at} fill="none" stroke="#fff" stroke-width="6" stroke-linejoin="round">${content}</text><text ${at} fill="#234b5a" stroke="none">${content}</text>`;}
function draw(a,t){if(!a)return '';const u=clamp(t,0,1);
 switch(a.type){
  case 'point':return `<g opacity="${u}"><circle cx="${a.p[0]}" cy="${a.p[1]}" r="5.5" fill="${a.aux?'#83aab7':'#173e57'}" stroke="white" stroke-width="1.5"/>${a.name?textLabel([a.p[0]+(a.dx??0),a.p[1]+(a.dy??0)],a.name):''}</g>`;
  case 'line':return stroke(line(a.a,lerp(a.a,a.b,u)),a);
  case 'circle':return stroke(arcPath(a.center,a.radius,-Math.PI/2,-Math.PI/2+TAU,u),a);
  case 'arc':return stroke(arcPath(a.center,a.radius,a.start,a.end,u),a);
  case 'ticks':{
   const mid=lerp(a.a,a.b,.5),theta=angle(a.a,a.b)+Math.PI/2,drawn=Math.max(1,a.count||1);return Array.from({length:drawn},(_,i)=>{const c=polar(mid,(i-(drawn-1)/2)*7,theta-Math.PI/2);return `<path d="${line(polar(c,9*u,theta),polar(c,-9*u,theta))}" stroke="#0c7866" stroke-width="3"/>`}).join('');
  }
  default:return '';
 }
}
const anchor=a=>a?.center||a?.p||a?.to||a?.a||a?.at||a?.from||null;
function tipMove(markup,p,t){const rise=20*Math.sin(Math.PI*t),scale=1+.03*Math.sin(Math.PI*t);return `<g transform="translate(${p[0]} ${p[1]-rise}) scale(${scale}) translate(${-p[0]} ${-p[1]})">${markup}</g>`;}
function toolVisual(a,t,lesson){if(!a)return '';const u=clamp(t,0,1),rTool=(from,to,now)=>ruler(from,to,'g',now);
 const attached=(tool,center,opts={})=>{
  if(tool==='compass')return compass(center,opts.radius??145,opts.angle??0);
  if(tool==='ruler'){const v=opts.vector||[300,0];return ruler(center,[center[0]+v[0],center[1]+v[1]]);}
  if(tool==='setsquare'){const v=opts.vector||[240,0];return setSquare(center,[center[0]+v[0],center[1]+v[1]],'g',1,{side:opts.side||1,size:300});}
  if(tool==='protractor')return protractor(center,opts.degrees??null,'g',1,opts.rotation??0,opts.face??1);
  return pencil(center,-45,.8);
 };
 if(a.type==='toolMove'){
  const p=lerp(a.from,a.to,easeInOutCubic(u));
  const vector=a.along?[a.along[0]-a.to[0],a.along[1]-a.to[1]]:null;
  return tipMove(attached(a.tool,p,{radius:a.radius,angle:a.angle,vector}),p,u);
 }
 if(a.type==='toolOpen')return compass(a.center,mix(a.fromRadius,a.radius,easeInOutCubic(u)),a.angle||0);
 if(a.type==='setSquarePlace'){
  const at=lerp([a.at[0]+60,a.at[1]-70],a.at,easeInOutCubic(u));return tipMove(attached('setsquare',at,{vector:a.along,side:a.side}),at,u);
 }
 if(a.type==='guideRuler')return ruler(a.a,a.b)+attached('setsquare',a.a,{vector:a.along});
 if(a.type==='setSquareSlide'){
  const at=lerp(a.from,a.to,easeInOutCubic(u));return ruler(a.from,a.to)+tipMove(attached('setsquare',at,{vector:a.along,side:a.side}),at,u);
 }
 if(a.type==='line'){
  const p=lerp(a.a,a.b,u);
  if(a.withSetSquare){return attached('setsquare',a.a,{vector:a.along})+pencil(p,-48,.7);}
  return ruler(a.a,a.b)+pencil(p,-48,.7);
 }
 if(a.type==='circle')return compass(a.center,a.radius,-Math.PI/2+TAU*u);
 if(a.type==='arc')return compass(a.center,a.radius,mix(a.start,a.end,u));
 if(a.type==='measure')return ruler(a.a,a.b)+pencil(lerp(a.a,a.b,u),-43,.7);
 if(a.type==='highlight')return pencil(a.p,-45,.75);
 if(a.type==='point'||a.type==='ticks')return pencil(a.p||lerp(a.a,a.b,.5),-45,.7,'g');
 if(a.type==='check'&&lesson.id==='H7-03')return protractor([310,405],30,'g',.92,0,1);
 return '';
}
function transient(a,t){if(!a)return '';const e=easeOutQuad(t);
 if(a.type==='measure')return stroke(line(a.a,lerp(a.a,a.b,e)),{result:true})+textLabel(lerp(a.a,a.b,.5),a.label,-38);
 if(a.type==='highlight')return `<circle cx="${a.p[0]}" cy="${a.p[1]}" r="${6+25*e}" stroke="#edb44a" stroke-width="3" fill="#fcd977" fill-opacity=".12" opacity="${1-e*.45}"/>${textLabel(a.p,a.label,-43)}`;
 if(a.type==='check')return `<g opacity="${t}"><rect x="300" y="562" width="360" height="46" rx="14" fill="#e7f5ef" stroke="#67b49c"/><text x="480" y="591" text-anchor="middle" font-size="19" font-weight="700" fill="#146353">${escapeXml(a.message)}</text></g>`;
 return '';
}
function highlight(a,t){const p=anchor(a);if(!p)return '';const u=t%1;return `<g pointer-events="none"><circle cx="${p[0]}" cy="${p[1]}" r="${11+17*u}" fill="none" stroke="#f0b548" stroke-width="3" opacity="${(.7*(1-u)).toFixed(3)}"/><circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#ffd674" opacity=".7"/></g>`;}
export function renderGuidedScene(lesson,state,{grid='notebook',showAux=false,showTools=true}={}){
 const done=lesson.steps.slice(0,state.cursor);
 const current=state.busy?lesson.steps[state.cursor]:null;
 const resultAt=lesson.steps.findIndex(s=>s.action?.result&&(s.action.type==='line'||s.action.type==='circle'));
 const resultDone=resultAt>=0&&(state.cursor>resultAt||(state.cursor===resultAt&&state.busy));
 const fade=current?.action?.result&&resultDone?Math.max(0,1-(state.progress-.65)/.35):resultDone?0:1;
 const auxAlpha=showAux?.58:.63*clamp(fade,0,1);
 let completed=done.map(s=>{const a=s.action;if(!a||!['point','line','arc','circle','ticks'].includes(a.type))return '';return a.aux?`<g opacity="${auxAlpha}">${draw(a,1)}</g>`:draw(a,1)}).join('');
 if(current){const a=current.action;const pen=['line','arc','circle'].includes(a.type);const u=pen?(state.strokeProgress??easeOutQuad(state.progress)):state.progress;
  const body=draw(a,u);
  completed+=(a.aux?`<g opacity="${auxAlpha}">${body}</g>`:body);
  completed+=transient(a,state.progress);
 }
 const position=current?highlight(current.action,state.progress):'';
 const tool=current&&showTools?toolVisual(current.action,current.action?.type==='line'||current.action?.type==='arc'||current.action?.type==='circle'?(state.strokeProgress??state.progress):(state.movementProgress??state.progress),lesson):'';
 const gridMarkup=grid==='notebook'?'<rect x="0" y="0" width="960" height="650" fill="url(#gnotebook)"/>':grid==='dots'?'<rect x="0" y="0" width="960" height="650" fill="url(#ggrid)"/>':'';
 const finish=state.cursor===lesson.steps.length&&!state.busy?`<g><rect x="298" y="565" width="364" height="46" rx="14" fill="#e7f5ef" stroke="#67b49c"/><text x="480" y="594" text-anchor="middle" font-size="20" font-weight="700" fill="#146353">Đã hoàn thành bài dựng</text></g>`:'';
 return `<title>${escapeXml(lesson.title)}</title>${defs()}<rect width="960" height="650" fill="#ffffff"/>${gridMarkup}<g>${completed}${position}${tool}${finish}</g>`;
}
export function validateDemo(lesson){
 if(!lesson||!lesson.id||!Array.isArray(lesson.steps)||!lesson.steps.length)throw new Error('Bài học phải có id và danh sách bước.');
 for(let i=0;i<lesson.steps.length;i++){let s=lesson.steps[i];if(!s.title||!s.teacher||!s.warning||!s.action||!s.instrument||!Number.isFinite(s.duration))throw new Error(`Bài ${lesson.id}, bước ${i+1}: thiếu trường bắt buộc.`);}
 return true;
}
