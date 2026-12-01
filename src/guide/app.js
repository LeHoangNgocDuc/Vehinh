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
const instrumentNames={ruler:'Thước thẳng',compass:'Compa',setsquare:'Thước ê-ke',protractor:'Thước đo góc',pencil:'Bút chì',none:'Quan sát hình'};
const normalize=value=>String(value).toLowerCase().replace(/đ/g,'d').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function note(text){const toast=$('toast');toast.textContent=text;toast.hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>{toast.hidden=true},4400);}
function tabUI(){document.querySelectorAll('[data-grade]').forEach(b=>{const active=Number(b.dataset.grade)===grade;b.classList.toggle('selected',active);b.setAttribute('aria-pressed',String(active))});
 const count=grades.find(g=>g.id===grade).chapters.reduce((n,c)=>n+c.lessons.length,0);$('gradeInfo').textContent=`${count} dạng bài · ${Object.values(demos).filter(x=>x.grade===grade).length} bài có hoạt ảnh`;
 $('catalogSummary').textContent=`${count} dạng · SGK Kết nối tri thức`;
}
function setDrawer(open){$('app').classList.toggle('menu-open',open);$('menuToggle').setAttribute('aria-expanded',String(open));$('backdrop').hidden=!open;}
function renderCatalog(){
 const container=$('chapterList'),g=grades.find(g=>g.id===grade);container.replaceChildren();
 let visible=0;
 for(const ch of g.chapters){const lessons=ch.lessons.filter(l=>!search||normalize(`${l.id} ${l.title}`).includes(normalize(search)));
  if(!lessons.length)continue;visible+=lessons.length;
  const chapter=document.createElement('details');chapter.className='chapter';chapter.open=Boolean(search)||ch.lessons.some(l=>l.id===selected);
  const summary=document.createElement('summary');
  const label=document.createElement('span');label.textContent=ch.title;label.style.flex='1';
  const count=document.createElement('span');count.className='count';count.textContent=String(lessons.length);
  summary.append(label,count);chapter.append(summary);
  const items=document.createElement('div');items.className='lesson-items';
  for(const l of lessons){const b=document.createElement('button');b.type='button';b.className='lesson-btn'+(selected===l.id?' active':'');b.setAttribute('aria-current',selected===l.id?'true':'false');
   const code=document.createElement('span');code.className='small-code';code.textContent=l.id;
   const name=document.createElement('span');name.className='lesson-name';name.textContent=l.title;
   const state=document.createElement('span');state.className='status'+(demos[l.id]?' ready':'');state.textContent=demos[l.id]?'●':'○';state.title=demos[l.id]?'Có mô phỏng hoạt động':'Chưa biên soạn mô phỏng';
   b.append(code,name,state);b.addEventListener('click',()=>choose(l.id));items.append(b);
  }
  chapter.append(items);container.append(chapter);
 }
 if(!visible){const p=document.createElement('p');p.textContent='Không có dạng bài phù hợp trong lớp này.';p.style.cssText='font-size:13px;color:#77909b;padding:12px;line-height:1.6';container.append(p)}
}
function choose(id){const item=lessonLookup.get(id);if(!item)return;
 selected=id;grade=item.grade;const lesson=demos[id];
 history.replaceState(null,'',`#${encodeURIComponent(id)}`);
 player.load(lesson?.steps||[]);tabUI();renderCatalog();render();setDrawer(false);
 if(!lesson)note('Bài này đã có trong mục lục nhưng chưa có kịch bản và hoạt ảnh. Hãy chọn một bài có dấu ● để xem mẫu.');
}
function switchGrade(g){grade=g;search='';$('lessonSearch').value='';
 const demo=demoList.find(l=>l.grade===g);choose(demo?.id||grades.find(x=>x.id===g)?.chapters[0]?.lessons[0]?.id);
}
function placeholder(id){
 const item=lessonLookup.get(id);
 const title=item?.title||'Bài dựng hình';
 return `<rect width="960" height="650" fill="#f7fbfa"/><g><circle cx="480" cy="238" r="63" fill="#e4f3ef"/><text x="480" y="256" text-anchor="middle" fill="#147c75" font-size="58" font-family="Georgia">Đ</text><text x="480" y="362" font-size="27" font-weight="700" fill="#285668" text-anchor="middle">Chưa có kịch bản mô phỏng</text><text x="480" y="410" text-anchor="middle" font-size="17" fill="#6c8993">${escapeXml(id)} · Đã có trong danh mục Toán ${grade}</text><text x="480" y="449" text-anchor="middle" font-size="15" fill="#668089">Chọn một bài có dấu ● để xem thao tác dụng cụ.</text></g>`;
}
function render(state=player.state){
 const item=lessonLookup.get(selected),lesson=demos[selected];
 if(!item)return;
 $('lessonCode').textContent=selected;
 $('lessonTitle').textContent=lesson?.title||item.title;
 $('lessonSubtitle').textContent=lesson?.subtitle||'Đang xây dựng kịch bản và hoạt ảnh hướng dẫn';
 $('sourceLabel').textContent=lesson?.source||`Mục lục KNTT · ${item.chapter.title}`;
 $('sourceNote').textContent=lesson?.sourceNote||'Mới phân loại theo dạng; chưa có quy trình dựng đã kiểm chứng.';
 const isReady=Boolean(lesson),total=lesson?.steps.length||0,cursor=state.cursor,complete=isReady&&cursor===total&&!state.busy;
 const index=Math.min(cursor,Math.max(0,total-1)),step=lesson?.steps[index];
 $('stepCounter').textContent=isReady?complete?`Đã hoàn thành ${total}/${total} bước`:`Bước ${cursor+1} / ${total}`:'Chưa có bước mô phỏng';
 $('progressbar').setAttribute('aria-valuemax',String(Math.max(1,total)));
 $('progressbar').setAttribute('aria-valuenow',String(cursor));
 $('progressfill').style.width=`${total?100*(cursor+(state.busy?state.progress:0))/total:0}%`;
 $('actionTitle').textContent=isReady?complete?'Hoàn thành bài dựng':step?.title||'Hãy chọn bước đầu':'Bài đang biên soạn';
 $('teacherText').textContent=isReady?complete?'Em đã hoàn thành tất cả thao tác. Hãy quan sát hình, đọc câu hỏi kiểm tra và đo lại trên vở.':step?.teacher||'Bấm Bước tiếp theo để bắt đầu.':'Dạng bài này đã có trong mục lục nhưng chưa đủ dữ liệu mô phỏng. Các nét vẽ sẽ chỉ xuất hiện khi kịch bản được biên soạn và kiểm tra toán học.';
 $('warningText').textContent=isReady?complete?'Kiểm tra các quan hệ hình học bằng thước hoặc compa; đừng chỉ ước lượng bằng mắt.':step?.warning||'Đặt và giữ dụng cụ đúng vị trí.':'Không dùng hình minh họa suy đoán thay cho một quy trình dựng có kiểm chứng.';
 $('currentInstrument').textContent=isReady?(complete?'Đo và kiểm tra':instrumentNames[step?.instrument]||'Dụng cụ'): 'Chưa có';
 $('toolName').textContent=isReady?(instrumentNames[step?.instrument]||'Dụng cụ'):'Chưa có mô phỏng';
 $('boardHint').textContent=isReady?state.busy?`Đang thực hiện: ${step?.title}`:complete?'Đã dựng xong':`Sẵn sàng: ${step?.title}`:'Chưa có dữ liệu động';
 const showCheck=isReady&&(cursor>=total-1||complete);
 $('finishCard').hidden=!showCheck;
 $('checkText').textContent=showCheck?lesson.check:'';
 const svg=$('drawing');svg.innerHTML=lesson?renderGuidedScene(lesson,state,{grid,showAux,showTools}):placeholder(selected);
 if(lesson&&$('stepJump').dataset.lesson!==selected){$('stepJump').replaceChildren();for(let i=0;i<total;i++){let li=document.createElement('li'),b=document.createElement('button');b.type='button';b.textContent=lesson.steps[i].title;b.onclick=()=>{player.seek(i);$('stepMenu').open=false;player.next();};li.append(b);$('stepJump').append(li)}$('stepJump').dataset.lesson=selected;}
 if(!lesson){$('stepJump').replaceChildren();$('stepJump').dataset.lesson='';}
 [...$('stepJump').children].forEach((li,i)=>li.classList.toggle('current',i===(complete?total-1:cursor)));
 const playbackStatus=state.busy&&state.paused?'▶ Tiếp tục':state.busy||state.auto?'Ⅱ Tạm dừng':'▶ Tự động vẽ cả bài';
 $('play').textContent=playbackStatus;
 $('next').disabled=!isReady||state.busy||complete;
 $('prev').disabled=!isReady||(cursor===0&&!state.busy);
 $('replay').disabled=!isReady||(cursor===0&&!state.busy);
 $('reset').disabled=!isReady;
 $('play').disabled=!isReady;
 $('exportButton').disabled=!isReady;
}
function exportSvg(){const lesson=demos[selected];if(!lesson)return;
 const body=renderGuidedScene(lesson,player.state,{grid,showAux,showTools:false});
 const style='<style>.geo-label{font:italic bold 23px Georgia,serif;fill:#234b5a;stroke:#fff;stroke-width:5;paint-order:stroke;stroke-linejoin:round}</style>';
 const content=`<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg" width="960" height="650" viewBox="0 0 960 650">${style}${body}<text x="938" y="636" text-anchor="end" font-family="Arial" font-weight="700" font-size="11" fill="#679b91">SMART HÌNH HỌC · Đ</text></svg>`;
 const url=URL.createObjectURL(new Blob([content],{type:'image/svg+xml;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`SmartHinhHoc_${selected}.svg`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);note('Đã tạo ảnh SVG theo trạng thái hiện tại.');
}
$('gradeTabs').addEventListener('click',e=>{const b=e.target.closest('[data-grade]');if(b)switchGrade(Number(b.dataset.grade))});
$('lessonSearch').addEventListener('input',e=>{search=e.target.value.trim();renderCatalog()});
$('menuToggle').addEventListener('click',()=>setDrawer(!$('app').classList.contains('menu-open')));
$('menuClose').addEventListener('click',()=>setDrawer(false));$('backdrop').addEventListener('click',()=>setDrawer(false));
$('prev').onclick=()=>player.previous();$('next').onclick=()=>player.next();
$('replay').onclick=()=>{if(!demos[selected])return;player.seek(Math.max(0,player.state.cursor-1));player.next();};
$('play').onclick=()=>player.togglePlay();$('reset').onclick=()=>player.reset();
$('speed').onchange=()=>{player.speed=Number($('speed').value)};
$('gridToggle').onchange=()=>{grid=$('gridToggle').checked?'notebook':'white';render()};
$('auxToggle').onchange=()=>{showAux=$('auxToggle').checked;render()};
$('toolToggle').onchange=()=>{showTools=$('toolToggle').checked;render()};
$('exportButton').onclick=exportSvg;
document.addEventListener('visibilitychange',()=>{if(document.hidden)player.pause()});
document.addEventListener('keydown',e=>{if(['INPUT','SELECT','TEXTAREA','BUTTON'].includes(e.target.tagName))return;if(e.key==='Escape')setDrawer(false);if(e.key==='ArrowRight'){e.preventDefault();player.next();}else if(e.key==='ArrowLeft'){e.preventDefault();player.previous();}else if(e.code==='Space'){e.preventDefault();player.togglePlay()}});
const initial=decodeURIComponent(window.location.hash.replace('#',''));
choose(lessonLookup.has(initial)?initial:'H6-13');
