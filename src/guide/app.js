import {grades} from '../data/catalog.js';
import {demos,demoList} from '../data/demos.js';
import {ConstructionPlayer} from '../core/player.js';
import {renderGuidedScene,validateDemo} from './engine.js';
import {escapeXml} from '../core/geometry.js';

for(const lesson of demoList)validateDemo(lesson);
const $=id=>document.getElementById(id);
const lessonLookup=new Map(grades.flatMap(g=>g.chapters.flatMap(c=>c.lessons.map(l=>[l.id,{...l,grade:g.id,chapter:c}]))));
let grade=6,selected='H6-13',search='',grid='notebook',showAux=false,showTools=true,noticeTimer=null;
const player=new ConstructionPlayer({onChange:render});
player.reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches??false;
const instrumentNames={ruler:'Thước thẳng',compass:'Compa',setsquare:'Thước ê-ke',protractor:'Thước đo góc',pencil:'Bút chì',none:'Quan sát và kết luận'};
const normalize=value=>String(value).toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const pad2=n=>String(n).padStart(2,'0');

function note(text){const toast=$('toast');toast.textContent=text;toast.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{toast.hidden=true},4400);}

function tabUI(){
 document.querySelectorAll('[data-grade]').forEach(b=>{
  const active=Number(b.dataset.grade)===grade;
  b.classList.toggle('selected',active);
  b.setAttribute('aria-pressed',String(active));
 });
 const count=grades.find(g=>g.id===grade).chapters.reduce((n,c)=>n+c.lessons.length,0);
 $('gradeInfo').textContent=`${count} dạng bài · ${Object.values(demos).filter(x=>x.grade===grade).length} bài có hoạt ảnh`;
 $('catalogSummary').textContent=`${count} dạng · SGK Kết nối tri thức`;
}

function setDrawer(open){
 $('app').classList.toggle('menu-open',open);
 $('menuToggle').setAttribute('aria-expanded',String(open));
 $('backdrop').hidden=!open;
}

function renderCatalog(){
 const container=$('chapterList'),g=grades.find(g=>g.id===grade);
 container.replaceChildren();
 let visible=0;
 for(const ch of g.chapters){
  const lessons=ch.lessons.filter(l=>{
   if(!search)return true;
   const customTitle=demos[l.id]?.sidebarTitle||'';
   return normalize(`${l.id} ${l.title} ${customTitle}`).includes(normalize(search));
  });
  if(!lessons.length)continue;
  visible+=lessons.length;
  const chapter=document.createElement('details');
  chapter.className='chapter';
  chapter.open=Boolean(search)||ch.lessons.some(l=>l.id===selected);
  const summary=document.createElement('summary');
  const label=document.createElement('span');
  label.textContent=ch.title;
  label.style.flex='1';
  const count=document.createElement('span');
  count.className='count';
  count.textContent=String(lessons.length);
  summary.append(label,count);
  chapter.append(summary);
  const items=document.createElement('div');
  items.className='lesson-items';
  for(const l of lessons){
   const b=document.createElement('button');
   b.type='button';
   b.className='lesson-btn'+(selected===l.id?' active':'');
   b.setAttribute('aria-current',selected===l.id?'true':'false');
   const code=document.createElement('span');
   code.className='small-code';
   code.textContent=l.id;
   const name=document.createElement('span');
   name.className='lesson-name';
   name.textContent=demos[l.id]?.sidebarTitle||l.title;
   const state=document.createElement('span');
   state.className='status'+(demos[l.id]?' ready':'');
   state.textContent=demos[l.id]?'●':'○';
   state.title=demos[l.id]?'Có mô phỏng hoạt động':'Chưa biên soạn mô phỏng';
   b.append(code,name,state);
   b.addEventListener('click',()=>choose(l.id));
   items.append(b);
  }
  chapter.append(items);
  container.append(chapter);
 }
 if(!visible){
  const p=document.createElement('p');
  p.textContent='Không có dạng bài phù hợp trong lớp này.';
  p.style.cssText='font-size:13px;color:#77909b;padding:12px;line-height:1.6';
  container.append(p);
 }
}

function choose(id){
 const item=lessonLookup.get(id);
 if(!item)return;
 selected=id;
 grade=item.grade;
 const lesson=demos[id];
 $('app').dataset.lesson=id;
 $('app').dataset.template=lesson?.template==='v4'?'v4':'v3';
 history.replaceState(null,'',`#${encodeURIComponent(id)}`);
 player.load(lesson?.steps||[]);
 tabUI();
 renderCatalog();
 render();
 setDrawer(false);
 if(!lesson)note('Bài này đã có trong mục lục nhưng chưa có kịch bản và hoạt ảnh. Hãy chọn một bài có dấu ● để xem mẫu.');
}

function switchGrade(g){
 grade=g;
 search='';
 $('lessonSearch').value='';
 const demo=demoList.find(l=>l.grade===g);
 choose(demo?.id||grades.find(x=>x.id===g)?.chapters[0]?.lessons[0]?.id);
}

function placeholder(id){
 const item=lessonLookup.get(id);
 return `<rect width="960" height="650" fill="#f7fbfa"/><g><circle cx="480" cy="238" r="63" fill="#e4f3ef"/><text x="480" y="256" text-anchor="middle" fill="#147c75" font-size="58" font-family="Georgia">Đ</text><text x="480" y="362" font-size="27" font-weight="700" fill="#285668" text-anchor="middle">Chưa có kịch bản mô phỏng</text><text x="480" y="410" text-anchor="middle" font-size="17" fill="#6c8993">${escapeXml(id)} · Đã có trong danh mục Toán ${grade}</text><text x="480" y="449" text-anchor="middle" font-size="15" fill="#668089">Chọn một bài có dấu ● để xem thao tác dụng cụ.</text></g>`;
}

function activeStepIndex(state,total){
 if(!total)return 0;
 return state.busy?Math.min(state.cursor,total-1):Math.min(Math.max(0,state.cursor-1),total-1);
}

function render(state=player.state){
 const item=lessonLookup.get(selected),lesson=demos[selected];
 if(!item)return;
 const isV4=lesson?.template==='v4';
 $('app').dataset.lesson=selected;
 $('app').dataset.template=isV4?'v4':'v3';
 $('lessonCode').textContent=selected;
 $('lessonTitle').textContent=lesson?.title||item.title;
 $('lessonSubtitle').textContent=lesson?.subtitle||'Đang xây dựng kịch bản và hoạt ảnh hướng dẫn';
 $('sourceLabel').textContent=lesson?.source||`Mục lục KNTT · ${item.chapter.title}`;
 $('sourceNote').textContent=lesson?.sourceNote||'Mới phân loại theo dạng; chưa có quy trình dựng đã kiểm chứng.';

 const problemBanner=$('problemBanner'),problemText=$('problemText');
 if(problemBanner&&problemText){
  if(lesson?.problem){
   problemBanner.hidden=false;
   problemText.textContent=lesson.problem;
  }else{
   problemBanner.hidden=true;
   problemText.textContent='';
  }
 }

 const isReady=Boolean(lesson),total=lesson?.steps.length||0,cursor=state.cursor,complete=isReady&&cursor===total&&!state.busy;
 const shownIdx=isV4?activeStepIndex(state,total):Math.min(cursor,Math.max(0,total-1));
 const step=lesson?.steps[shownIdx];

 if(!isReady){
  $('stepCounter').textContent='Chưa có bước mô phỏng';
 }else if(isV4){
  $('stepCounter').textContent=`${pad2(shownIdx+1)}/${pad2(total)}`;
 }else{
  $('stepCounter').textContent=complete?`Đã hoàn thành ${total}/${total} bước`:`Bước ${cursor+1} / ${total}`;
 }

 $('progressbar').setAttribute('aria-valuemax',String(Math.max(1,total)));
 $('progressbar').setAttribute('aria-valuenow',String(cursor));
 $('progressfill').style.width=`${total?100*(cursor+(state.busy?state.progress:0))/total:0}%`;

 if(!isReady){
  $('actionTitle').textContent='Bài đang biên soạn';
  $('teacherText').textContent='Dạng bài này đã có trong mục lục nhưng chưa đủ dữ liệu mô phỏng. Các nét vẽ sẽ chỉ xuất hiện khi kịch bản được biên soạn và kiểm tra toán học.';
  $('warningText').textContent='Không dùng hình minh họa suy đoán thay cho một quy trình dựng có kiểm chứng.';
 }else if(isV4){
  $('actionTitle').textContent=`Bước ${pad2(shownIdx+1)} – ${step.title}`;
  $('teacherText').textContent=step.teacher;
  $('warningText').textContent=step.warning;
 }else{
  $('actionTitle').textContent=complete?'Hoàn thành bài dựng':step?.title||'Hãy chọn bước đầu';
  $('teacherText').textContent=complete?'Em đã hoàn thành tất cả thao tác. Hãy quan sát hình, đọc câu hỏi kiểm tra và đo lại trên vở.':step?.teacher||'Bấm Bước tiếp theo để bắt đầu.';
  $('warningText').textContent=complete?'Kiểm tra các quan hệ hình học bằng thước hoặc compa; đừng chỉ ước lượng bằng mắt.':step?.warning||'Đặt và giữ dụng cụ đúng vị trí.';
 }

 $('currentInstrument').textContent=isReady?(complete&&!isV4?'Đo và kiểm tra':instrumentNames[step?.instrument]||'Dụng cụ'):'Chưa có';
 $('toolName').textContent=isReady?(instrumentNames[step?.instrument]||'Dụng cụ'):'Chưa có mô phỏng';

 if(!isReady){
  $('boardHint').textContent='Chưa có dữ liệu động';
 }else if(isV4&&cursor===0&&!state.busy){
  $('boardHint').textContent=`Sẵn sàng · Bấm "Bước tiếp theo" hoặc "Tự động vẽ" để bắt đầu Bước 01`;
 }else if(state.busy&&state.paused){
  $('boardHint').textContent=`Đang tạm dừng: ${step?.title}`;
 }else if(state.busy){
  $('boardHint').textContent=`Đang thực hiện: ${step?.title}`;
 }else if(complete){
  $('boardHint').textContent='Đã hoàn thành bài dựng';
 }else{
  $('boardHint').textContent=isV4?`Đã xong Bước ${pad2(shownIdx+1)}: ${step?.title}`:`Sẵn sàng: ${step?.title}`;
 }

 const showCheck=isReady&&(isV4?(shownIdx===total-1&&(state.busy||complete)):(cursor>=total-1||complete));
 $('finishCard').hidden=!showCheck;
 const checkList=$('checkList');
 if(showCheck&&Array.isArray(lesson.checkItems)&&checkList){
  $('checkText').textContent='';
  $('checkText').hidden=true;
  checkList.hidden=false;
  checkList.replaceChildren(...lesson.checkItems.map(txt=>{
   const li=document.createElement('li');
   li.textContent=txt;
   return li;
  }));
 }else{
  $('checkText').hidden=false;
  $('checkText').textContent=showCheck?lesson.check:'';
  if(checkList){checkList.hidden=true;checkList.replaceChildren();}
 }

 const svg=$('drawing');
 svg.innerHTML=lesson?renderGuidedScene(lesson,state,{grid,showAux,showTools}):placeholder(selected);

 if(lesson&&$('stepJump').dataset.lesson!==selected){
  $('stepJump').replaceChildren();
  for(let i=0;i<total;i++){
   const li=document.createElement('li'),b=document.createElement('button');
   b.type='button';
   b.textContent=isV4?`${pad2(i+1)}. ${lesson.steps[i].title}`:lesson.steps[i].title;
   b.onclick=()=>{player.seek(i);$('stepMenu').open=false;player.next();};
   li.append(b);
   $('stepJump').append(li);
  }
  $('stepJump').dataset.lesson=selected;
 }
 if(!lesson){$('stepJump').replaceChildren();$('stepJump').dataset.lesson='';}
 [...$('stepJump').children].forEach((li,i)=>li.classList.toggle('current',i===(isV4?shownIdx:(complete?total-1:cursor))));

 const isRunning=!state.paused&&(state.busy||state.auto);
 $('play').textContent=state.busy&&state.paused?'▶ Tiếp tục':isRunning?'▶ Đang tự vẽ':'▶ Tự động vẽ';
 if($('pause'))$('pause').disabled=!isReady||!isRunning;
 $('next').disabled=!isReady||(state.busy&&!state.paused)||complete;
 $('prev').disabled=!isReady||(cursor===0&&!state.busy);
 $('replay').disabled=!isReady||(!isV4&&cursor===0&&!state.busy);
 $('reset').disabled=!isReady;
 $('play').disabled=!isReady||isRunning;
 $('exportButton').disabled=!isReady;
}

function exportSvg(){
 const lesson=demos[selected];
 if(!lesson)return;
 const body=renderGuidedScene(lesson,player.state,{grid,showAux,showTools:false});
 const style='<style>.geo-label{font:italic bold 23px Georgia,serif;fill:#234b5a;stroke:#fff;stroke-width:5;paint-order:stroke;stroke-linejoin:round}</style>';
 const content=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="960" height="650" viewBox="0 0 960 650">${style}${body}<text x="938" y="636" text-anchor="end" font-family="Arial" font-weight="700" font-size="11" fill="#679b91">SMART HÌNH HỌC · Đ</text></svg>`;
 const url=URL.createObjectURL(new Blob([content],{type:'image/svg+xml;charset=utf-8'}));
 const a=document.createElement('a');
 a.href=url;
 a.download=`SmartHinhHoc_${selected}.svg`;
 a.click();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
 note('Đã tạo ảnh SVG theo trạng thái hiện tại.');
}

$('gradeTabs').addEventListener('click',e=>{const b=e.target.closest('[data-grade]');if(b)switchGrade(Number(b.dataset.grade));});
$('lessonSearch').addEventListener('input',e=>{search=e.target.value.trim();renderCatalog();});
$('menuToggle').addEventListener('click',()=>setDrawer(!$('app').classList.contains('menu-open')));
$('menuClose').addEventListener('click',()=>setDrawer(false));
$('backdrop').addEventListener('click',()=>setDrawer(false));

$('prev').onclick=()=>player.previous();
$('next').onclick=()=>{
 const lesson=demos[selected];
 if(!lesson)return;
 if(player.state.busy&&player.state.paused){
  const nextIdx=player.state.cursor+1;
  player.seek(nextIdx);
  if(nextIdx<lesson.steps.length)player.next();
  return;
 }
 player.next();
};
$('replay').onclick=()=>{
 const lesson=demos[selected];
 if(!lesson)return;
 const idx=lesson.template==='v4'?activeStepIndex(player.state,lesson.steps.length):(player.state.busy?player.state.cursor:Math.max(0,player.state.cursor-1));
 player.seek(idx);
 player.next();
};
$('play').onclick=()=>player.togglePlay();
if($('pause')){
 $('pause').onclick=()=>{
  if(player.state.busy&&!player.state.paused)player.togglePlay();
  else if(player.state.auto)player.pause();
 };
}
$('reset').onclick=()=>player.reset();
$('speed').onchange=()=>{player.speed=Number($('speed').value);};
$('gridToggle').onchange=()=>{grid=$('gridToggle').checked?'notebook':'white';render();};
$('auxToggle').onchange=()=>{showAux=$('auxToggle').checked;render();};
$('toolToggle').onchange=()=>{showTools=$('toolToggle').checked;render();};
$('exportButton').onclick=exportSvg;

document.addEventListener('visibilitychange',()=>{if(document.hidden)player.pause();});
document.addEventListener('keydown',e=>{
 if(['INPUT','SELECT','TEXTAREA','BUTTON'].includes(e.target.tagName))return;
 if(e.key==='Escape')setDrawer(false);
 if(e.key==='ArrowRight'){e.preventDefault();$('next').click();}
 else if(e.key==='ArrowLeft'){e.preventDefault();player.previous();}
 else if(e.code==='Space'){e.preventDefault();if((player.state.busy&&!player.state.paused)||player.state.auto)$('pause')?.click();else player.togglePlay();}
});

const initial=decodeURIComponent(window.location.hash.replace('#',''));
choose(lessonLookup.has(initial)?initial:'H6-13');
