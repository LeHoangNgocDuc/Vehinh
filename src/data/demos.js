import {
 SVG_UNITS_PER_CM,
 dist,
 lerp,
 angle,
 polar,
 unitVector,
 circleIntersections,
 lineIntersection,
 triangleCircumcenter
} from '../core/geometry.js';
import {alignLessonWithVariants} from '../core/gridAlign.js';
import {createGrade6Lessons} from './grade6/index.js';
import {createGrade7Lessons} from './grade7/index.js';
import {createGrade8Lessons} from './grade8/index.js';
import {createGrade9Lessons} from './grade9/index.js';

const step=(title,teacher,warning,action,instrument='none',duration=1250,afterTool=null,check='',speechText='')=>({
 title,
 teacher,
 speechText:speechText||teacher,
 warning,
 action,
 instrument,
 duration,
 afterTool,
 check
});

/**
 * H9-28 – Dựng đường tròn ngoại tiếp tam giác (chuẩn V4).
 * Kịch bản mô phỏng thao tác dụng cụ bổ trợ, không trích nguyên văn SGK.
 */
export function createH928CircumcircleLesson(){
 const A=[290,390],B=[650,370],C=[480,120];
 const midAB=lerp(A,B,.5),midAC=lerp(A,C,.5);
 const perp=(u,v)=>[-(v[1]-u[1]),v[0]-u[0]];
 const dab=perp(A,B),dac=perp(A,C);
 const O=lineIntersection(midAB,[midAB[0]+dab[0],midAB[1]+dab[1]],midAC,[midAC[0]+dac[0],midAC[1]+dac[1]]);
 const Ocheck=triangleCircumcenter(A,B,C);
 if(!O||!Ocheck||dist(O,Ocheck)>1e-5)throw new Error('H9-28: Ba điểm A, B, C không tạo thành tam giác hợp lệ.');

 const RA=dist(O,A),RB=dist(O,B),RC=dist(O,C);
 const rAB=Math.round(dist(A,B)*.64);
 const rAC=Math.round(dist(A,C)*.64);
 const abCuts=circleIntersections(A,rAB,B,rAB);
 const acCuts=circleIntersections(A,rAC,C,rAC);
 if(abCuts.length!==2||acCuts.length!==2)throw new Error('H9-28: Không tìm được giao điểm các cung dựng trung trực.');

 const [D,E]=[...abCuts].sort((u,v)=>u[1]-v[1]);
 const [F,G]=[...acCuts].sort((u,v)=>u[0]-v[0]);
 const extendSeg=(p,q,pad=24)=>{const u=unitVector(p,q);return [[p[0]-u[0]*pad,p[1]-u[1]*pad],[q[0]+u[0]*pad,q[1]+u[1]*pad]];};
 const [ab0,ab1]=extendSeg(D,E,24);
 const [ac0,ac1]=extendSeg(F,G,24);

 const span=.3;
 const aAD=angle(A,D),aAE=angle(A,E),aBD=angle(B,D),aBE=angle(B,E);
 const aAF=angle(A,F),aAG=angle(A,G),aCF=angle(C,F),aCG=angle(C,G);
 const angOA=angle(O,A);
 const rCm=(RA/SVG_UNITS_PER_CM).toFixed(2).replace('.',',');

 const equalRadii=Math.abs(RA-RB)<1e-5&&Math.abs(RA-RC)<1e-5;
 const proof={OA:RA,OB:RB,OC:RC,equalRadii,verified:equalRadii};
 const checkItems=[
  'Đường trung trực DE đi qua trung điểm của AB và vuông góc với AB.',
  'Đường trung trực FG đi qua trung điểm của AC và vuông góc với AC.',
  `Tâm O cách đều ba đỉnh: OA = OB = OC ≈ ${rCm} cm; đường tròn (O; OA) đi qua cả A, B, C.`
 ];

 return {
  id:'H9-28',
  grade:9,
  chapter:'Chương IX · Đường tròn ngoại tiếp và đường tròn nội tiếp',
  template:'v4',
  sourceType:'SGK – Kiến thức',
  status:'testing',
  reviewStatus:'Chờ nghiệm thu',
  title:'Dựng đường tròn ngoại tiếp tam giác',
  sidebarTitle:'Dựng đường tròn ngoại tiếp tam giác',
  subtitle:'Dựng hai đường trung trực tìm tâm ngoại tiếp O rồi quay đường tròn (O; OA)',
  problem:'Cho tam giác ABC nhọn. Dùng thước thẳng và compa dựng tâm O và vẽ đường tròn ngoại tiếp đi qua ba đỉnh A, B, C.',
  tools:['Thước thẳng','Compa','Bút chì'],
  source:'SGK Toán 9 – Kết nối tri thức với cuộc sống – Tập 2 – Bài 28: Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác',
  sourceNote:'Mô phỏng chi tiết các cung compa là kịch bản thực hành bổ trợ, không phải phần trích nguyên văn SGK.',
  check:checkItems.join(' '),
  checkItems,
  geometry:{A,B,C,D,E,F,G,O,ab0,ab1,ac0,ac1,rAB,rAC,R:RA},
  proof,
  measure:{OA:RA,OB:RB,OC:RC,center:O},
  steps:[
   step('Chấm đỉnh A','Em chấm điểm A ở góc dưới bên trái vùng vẽ.','Chừa khoảng trống xung quanh để đủ chỗ quay đường tròn ngoại tiếp.',{type:'point',p:A,name:'A',dx:-20,dy:18,smoothTouch:true},'pencil',750,null,'','Em chấm đỉnh A ở phía dưới bên trái.'),
   step('Chấm đỉnh B','Em chấm điểm B ở phía dưới bên phải, phân biệt với A.','Hai đỉnh A và B phải rõ ràng.',{type:'point',p:B,name:'B',dx:20,dy:18,smoothTouch:true},'pencil',750,null,'','Em chấm đỉnh B ở phía dưới bên phải.'),
   step('Chấm đỉnh C','Em chấm đỉnh C ở phía trên để ba điểm A, B, C không thẳng hàng.','Ba điểm thẳng hàng sẽ không dựng được đường tròn đi qua cả ba.',{type:'point',p:C,name:'C',dx:0,dy:-18,smoothTouch:true},'pencil',750,null,'','Em chấm đỉnh C ở phía trên tạo ba điểm không thẳng hàng.'),
   step('Kẻ cạnh AB','Em đặt thước thẳng nối hai đỉnh A và B.','Kẻ nét thẳng đi đúng qua tâm hai điểm A, B.',{type:'line',a:A,b:B,rulerSpan:[A,B]},'ruler',1100,null,'','Em dùng thước thẳng kẻ cạnh A B.'),
   step('Kẻ cạnh BC','Em dùng thước nối tiếp đỉnh B với đỉnh C.','Dừng bút đúng tại đỉnh C.',{type:'line',a:B,b:C,rulerSpan:[B,C]},'ruler',1100,null,'','Em nối tiếp cạnh B C.'),
   step('Kẻ cạnh CA','Em nối đỉnh C về đỉnh A để khép kín tam giác ABC.','Ta đã có tam giác ABC cần dựng đường tròn ngoại tiếp.',{type:'line',a:C,b:A,rulerSpan:[C,A]},'ruler',1100,null,'','Em nối cạnh C A khép kín tam giác A B C.'),
   step('Đặt compa tại A và mở rộng hơn nửa AB','Em đặt mũi kim vào A, mở khẩu độ compa lớn hơn một nửa độ dài cạnh AB.','Nếu mở nhỏ hơn hoặc bằng một nửa AB thì hai cung sẽ không cắt nhau.',{type:'compassOpen',center:A,fromRadius:95,radius:rAB,angle:aAD-span,badge:'Khẩu độ r₁ > AB/2',focusPoints:[A,B]},'compass',1100,{kind:'compass',center:A,radius:rAB,angle:aAD-span},'','Em đặt mũi kim tại A và mở com pa lớn hơn một nửa cạnh A B.'),
   step('Quay hai cung tâm A về hai phía AB','Giữ kim tại A, em quay cung phía trên rồi cung phía dưới đoạn thẳng AB.','Không thay đổi độ mở compa khi quay.',{type:'arc',center:A,radius:rAB,start:aAD-span,end:aAD+span,aux:true,focusPoints:[A]},'compass',1150,{kind:'compass',center:A,radius:rAB,angle:aAD+span},'','Giữ kim tại A, em quay cung thứ nhất phía trên cạnh A B.'),
   step('Quay cung phía dưới từ tâm A','Em tiếp tục quay cung phụ ở phía dưới cạnh AB với cùng khẩu độ.','Giữ chắc mũi kim tại A.',{type:'arc',center:A,radius:rAB,start:aAE-span,end:aAE+span,aux:true,focusPoints:[A]},'compass',1100,{kind:'compass',center:A,radius:rAB,angle:aAE+span},'','Em quay tiếp cung phụ phía dưới cạnh A B.'),
   step('Dời compa sang B (giữ nguyên khẩu độ)','Em nhấc compa khỏi A và đặt mũi kim sang đỉnh B, giữ nguyên độ mở r₁.','Tuyệt đối không làm hai chân compa khép lại hay mở thêm.',{type:'compassTransfer',from:A,to:B,radius:rAB,fromAngle:aAE+span,angle:aBD-span,startLift:24,badge:'Giữ nguyên r₁',focusPoints:[B]},'compass',1250,{kind:'compass',center:B,radius:rAB,angle:aBD-span},'','Giữ nguyên độ mở, em dời mũi kim com pa từ A sang B.'),
   step('Quay cung phía trên từ tâm B','Giữ kim tại B, em quay cung cắt cung phía trên tâm A tại giao điểm D.','Hai cung phải cắt nhau rõ nét.',{type:'arc',center:B,radius:rAB,start:aBD-span,end:aBD+span,aux:true,focusPoints:[B]},'compass',1150,{kind:'compass',center:B,radius:rAB,angle:aBD+span},'','Từ tâm B, em quay cung cắt cung phía trên của A.'),
   step('Quay cung phía dưới từ tâm B','Em quay tiếp cung phía dưới cắt cung tâm A tại giao điểm E.','Hai giao điểm nằm về hai phía của cạnh AB.',{type:'arc',center:B,radius:rAB,start:aBE-span,end:aBE+span,aux:true,focusPoints:[B]},'compass',1150,{kind:'compass',center:B,radius:rAB,angle:aBE+span},'','Em quay tiếp cung phía dưới từ tâm B để được giao điểm thứ hai.'),
   step('Đánh dấu hai giao điểm D và E','Em chấm hai giao điểm của cặp cung vừa vẽ, đặt tên là D và E.','D và E cách đều hai đầu mút A, B.',{type:'point',p:D,name:'D',aux:true,dx:16,dy:-10,smoothTouch:true},'pencil',750,null,'','Em đánh dấu giao điểm phía trên là D.'),
   step('Đánh dấu giao điểm E','Em chấm giao điểm còn lại ở phía dưới là E.','Chuẩn bị nối D với E tạo trung trực cạnh AB.',{type:'point',p:E,name:'E',aux:true,dx:16,dy:16,smoothTouch:true},'pencil',700,null,'','Em đánh dấu giao điểm phía dưới là E.'),
   step('Kẻ đường trung trực thứ nhất DE','Em đặt thước thẳng đi qua D và E rồi kẻ nét đứt làm đường trung trực của cạnh AB.','Mọi điểm trên đường DE đều cách đều A và B.',{type:'line',a:ab0,b:ab1,aux:true,rulerSpan:[ab0,ab1]},'ruler',1350,null,'','Em đặt thước qua D và E kẻ đường trung trực thứ nhất của cạnh A B.'),
   step('Đặt lại compa tại A, mở rộng hơn nửa AC','Em đưa mũi kim về lại A và chỉnh khẩu độ r₂ lớn hơn một nửa cạnh AC.','Dựng tiếp đường trung trực thứ hai cho cạnh AC.',{type:'compassOpen',center:A,fromRadius:95,radius:rAC,angle:aAF-span,badge:'Khẩu độ r₂ > AC/2',focusPoints:[A,C]},'compass',1100,{kind:'compass',center:A,radius:rAC,angle:aAF-span},'','Em đặt lại com pa tại A và mở khẩu độ lớn hơn một nửa cạnh A C.'),
   step('Quay cung thứ nhất từ A cho cạnh AC','Em quay cung phụ bên trái cạnh AC từ tâm A.','Không nhầm với cung dựng trung trực AB trước đó.',{type:'arc',center:A,radius:rAC,start:aAF-span,end:aAF+span,aux:true,focusPoints:[A]},'compass',1100,{kind:'compass',center:A,radius:rAC,angle:aAF+span},'','Em quay cung phụ bên trái cạnh A C từ tâm A.'),
   step('Quay cung thứ hai từ A cho cạnh AC','Em quay tiếp cung phụ bên phải cạnh AC với cùng bán kính r₂.','Giữ nguyên khẩu độ r₂.',{type:'arc',center:A,radius:rAC,start:aAG-span,end:aAG+span,aux:true,focusPoints:[A]},'compass',1100,{kind:'compass',center:A,radius:rAC,angle:aAG+span},'','Em quay tiếp cung phụ phía đối diện cạnh A C.'),
   step('Dời compa từ A sang C','Giữ nguyên độ mở r₂, em chuyển mũi kim từ A lên đỉnh C.','Không làm thay đổi khẩu độ khi di chuyển compa.',{type:'compassTransfer',from:A,to:C,radius:rAC,fromAngle:aAG+span,angle:aCF-span,startLift:24,badge:'Giữ nguyên r₂',focusPoints:[C]},'compass',1250,{kind:'compass',center:C,radius:rAC,angle:aCF-span},'','Giữ nguyên độ mở, em chuyển mũi kim com pa từ A lên đỉnh C.'),
   step('Quay hai cung tâm C cắt hai cung tâm A','Từ tâm C, em quay cung cắt cung bên trái tâm A tại F.','Lấy đúng giao điểm với cặp cung của cạnh AC.',{type:'arc',center:C,radius:rAC,start:aCF-span,end:aCF+span,aux:true,focusPoints:[C]},'compass',1100,{kind:'compass',center:C,radius:rAC,angle:aCF+span},'','Từ tâm C, em quay cung cắt cung bên trái của A.'),
   step('Quay cung còn lại từ tâm C','Em quay tiếp cung bên phải cắt cung tâm A tại G.','Ta thu được đủ hai điểm xác định trung trực cạnh AC.',{type:'arc',center:C,radius:rAC,start:aCG-span,end:aCG+span,aux:true,focusPoints:[C]},'compass',1100,{kind:'compass',center:C,radius:rAC,angle:aCG+span},'','Em quay cung còn lại từ tâm C để xác định giao điểm thứ hai.'),
   step('Đánh dấu F, G và kẻ trung trực thứ hai FG','Em chấm hai giao điểm F, G để chuẩn bị kẻ trung trực cạnh AC.','F và G nằm hai phía cạnh AC.',{type:'point',p:F,name:'F',aux:true,dx:-18,dy:-8,smoothTouch:true},'pencil',700,null,'','Em đánh dấu giao điểm F.'),
   step('Đánh dấu giao điểm G','Em chấm giao điểm G còn lại của cặp cung dựng trên AC.','Không chấm nhầm sang các cung cũ.',{type:'point',p:G,name:'G',aux:true,dx:18,dy:10,smoothTouch:true},'pencil',700,null,'','Em đánh dấu giao điểm G.'),
   step('Kẻ đường trung trực FG của cạnh AC','Em đặt thước qua F và G rồi kẻ đường trung trực thứ hai cắt đường DE.','Hai đường trung trực của hai cạnh tam giác luôn cắt nhau tại một điểm.',{type:'line',a:ac0,b:ac1,aux:true,rulerSpan:[ac0,ac1]},'ruler',1350,null,'','Em đặt thước qua F và G kẻ đường trung trực thứ hai của cạnh A C.'),
   step('Xác định tâm đường tròn ngoại tiếp O','Hai đường trung trực DE và FG cắt nhau tại O; em chấm và đặt tên tâm O.','Vì O thuộc cả hai trung trực nên OA = OB và OA = OC, suy ra OA = OB = OC.',{type:'point',p:O,name:'O',dx:18,dy:6,smoothTouch:true,focusPoints:[O]},'pencil',950,null,'','Em chấm giao điểm của hai đường trung trực và gọi là tâm O.'),
   step('Đặt compa tại O, mở bán kính đúng bằng OA','Em đặt mũi kim tại tâm O và mở đầu chì chạm đúng vào đỉnh A.','Kiểm tra thử đầu chì cũng đi qua đúng B và C trước khi quay.',{type:'compassOpen',center:O,fromRadius:70,radius:RA,angle:angOA,badge:'Bán kính R = OA',focusPoints:[O,A]},'compass',1300,{kind:'compass',center:O,radius:RA,angle:angOA},'','Em đặt mũi kim vào tâm O và mở đầu chì chạm đúng vào đỉnh A.'),
   step('Quay đường tròn ngoại tiếp (O; OA)','Giữ cố định mũi kim tại O, em quay compa trọn một vòng vẽ đường tròn đi qua cả ba đỉnh A, B, C.','Giữ đều tay để mũi kim không trượt khỏi tâm O.',{type:'circle',center:O,radius:RA,aux:false,result:true,focusPoints:[O]},'compass',2400,{kind:'compass',center:O,radius:RA,angle:-Math.PI/2},'','Giữ chắc mũi kim tại O, em quay trọn một vòng vẽ đường tròn ngoại tiếp đi qua cả ba đỉnh A, B và C.'),
   step('Cất compa và làm gọn nét dựng phụ','Em nhấc compa ra ngoài và làm mờ các nét dựng phụ để nổi bật đường tròn ngoại tiếp.','Có thể bật công tắc Nét phụ bất cứ lúc nào để xem lại hai đường trung trực.',{type:'fadeAux'},'none',900,null,'','Em nhấc com pa ra và làm gọn các nét phụ để quan sát rõ kết quả.'),
   step('Kiểm tra và kết luận','Tâm O là giao điểm các đường trung trực nên OA = OB = OC; đường tròn (O; OA) đi qua cả A, B, C là đường tròn ngoại tiếp tam giác ABC.','Nếu đường tròn lệch một đỉnh, hãy kiểm tra lại khẩu độ compa ở bước dựng trung trực.',{
    type:'finishSummary',
    vertex:O,
    highlightSegments:[{a:A,b:B},{a:B,b:C},{a:C,b:A}],
    conclusion:'(O; OA) là đường tròn ngoại tiếp ΔABC (OA = OB = OC)',
    items:['O = DE ∩ FG','OA = OB = OC','Đi qua cả 3 đỉnh A, B, C']
   },'none',1400,null,'Đạt nếu OA = OB = OC và đường tròn tâm O đi qua A, B, C.','Tâm O cách đều ba đỉnh A, B, C nên đường tròn tâm O bán kính O A chính là đường tròn ngoại tiếp tam giác A B C.')
  ]
 };
}

const LOCKED_GRID_IDS=new Set(['H6-10','H7-01','H7-03','H7-21']);

const rawLessons=[
 ...createGrade6Lessons(),
 ...createGrade7Lessons(),
 ...createGrade8Lessons(),
 ...createGrade9Lessons(),
 createH928CircumcircleLesson()
];

export const demos=Object.fromEntries(
 rawLessons.map(lesson=>{
  const prepared=LOCKED_GRID_IDS.has(lesson.id)?{...lesson,lockGrid:true}:lesson;
  const aligned=alignLessonWithVariants(prepared);
  return [aligned.id,aligned];
 })
);
export const demoList=Object.values(demos);
