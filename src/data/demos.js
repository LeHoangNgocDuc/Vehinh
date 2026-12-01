import {dist,lerp,angle,polar,projectToLine,circleIntersections,lineIntersection,TAU} from '../core/geometry.js';

/** Teacher-authored demonstration scripts. These are NOT verbatim textbook procedures. */
const S=(title,teacher,warning,action,instrument='none',duration=1350,check='')=>({title,teacher,warning,action,instrument,duration,check});
const PT=(p,name,aux=false,extra={})=>({type:'point',p,name,aux,...extra});
const L=(a,b,aux=false,extra={})=>({type:'line',a,b,aux,...extra});
const CIRCLE=(center,radius,aux=true,extra={})=>({type:'circle',center,radius,aux,...extra});
const ARC=(center,radius,start,end,aux=true)=>({type:'arc',center,radius,start,end,aux});
const MARK=(a,b,count=1)=>({type:'ticks',a,b,count});
const TOOL=(tool,from,to,extra={})=>({type:'toolMove',tool,from,to,...extra});
const CHECK=(message)=>({type:'check',message});

function midpoint(){
 const A=[220,335],B=[620,335],M=lerp(A,B,.5);
 return {id:'H6-13',grade:6,title:'Xác định trung điểm của đoạn thẳng',subtitle:'Đo AB bằng thước rồi đánh dấu đúng nửa độ dài',tools:['Thước thẳng','Bút chì'],source:'SGK Toán 6, tập 2 · Bài 35. Trung điểm của đoạn thẳng',sourceNote:'Các lời hướng dẫn mô phỏng được biên soạn bổ trợ, không phải lời nguyên văn SGK.',check:'Kiểm tra: A, M, B thẳng hàng; AM = MB = 4 cm; M nằm giữa A và B.',measure:{AB:dist(A,B)/50,AM:dist(A,M)/50,MB:dist(M,B)/50},steps:[
  S('Chấm điểm A','Em đặt một chấm nhỏ tại vị trí A.','Chấm nhỏ, rõ ràng, không vẽ thành vòng tròn lớn.',PT(A,'A'),'pencil',800),
  S('Chấm điểm B','Em chấm thêm điểm B ở bên phải A.','Hai điểm A và B phải khác nhau.',PT(B,'B'),'pencil',850),
  S('Đặt thước qua A và B','Em đặt cạnh thẳng của thước đi qua cả A và B.','Căn mép thước, không dùng mép cong hoặc đầu thước.',TOOL('ruler',[A[0]+60,A[1]-90],A,{along:B}),'ruler',1350),
  S('Kẻ đoạn thẳng AB','Em giữ thước rồi kéo đầu chì từ A đến B.','Dừng bút đúng tại B, không kéo quá đầu mút.',L(A,B,false,{result:true}),'ruler',1700),
  S('Đo độ dài AB','Đặt vạch 0 tại A. Em nhìn vạch thước ở điểm B: AB dài 8 cm.','Không đo từ mép ngoài thước; bắt đầu tại vạch số 0.',{type:'measure',a:A,b:B,label:'AB = 8 cm'},'ruler',1450),
  S('Xác định nửa độ dài','Ta lấy 8 chia 2, được 4 cm.','Trung điểm phải cách hai đầu mút bằng nhau.',{type:'highlight',p:M,label:'Một nửa AB = 4 cm'},'ruler',1100),
  S('Đánh dấu trung điểm M','Tại vạch 4 cm tính từ A, em chấm điểm M.','M phải nằm ngay trên AB, không lệch lên hay xuống.',PT(M,'M'),'pencil',1000),
  S('Đánh dấu AM','Em gạch một nét nhỏ trên đoạn AM.','Dấu gạch phải nằm giữa A và M.',MARK(A,M),'pencil',850),
  S('Đánh dấu MB','Em gạch một nét giống như vậy trên đoạn MB.','Hai dấu bằng nhau cùng kiểu, không dùng hai kiểu gạch khác nhau.',MARK(M,B),'pencil',850),
  S('Kiểm tra hình','Em nhìn lại: M nằm giữa A, B và AM = MB = 4 cm.','Nếu M không đúng tại vạch 4 cm, hãy đo lại.',CHECK('AM = MB = 4 cm'),'none',750,'Đạt nếu M nằm trên AB và AM = MB = AB/2.')
 ]};
}
function bisector(){
 const O=[310,405],X=[690,405],Y=polar(O,355,-Math.PI/3),r=160;
 const M=polar(O,r,0),N=polar(O,r,-Math.PI/3);
 const rad=157, inter=circleIntersections(M,rad,N,rad);
 const P=inter.find(p=>p[0]>440&&p[1]<405);
 if(!P)throw new Error('Không tìm được giao điểm cung compa của tia phân giác.');
 const end=polar(O,415,-Math.PI/6);
 const aM=angle(M,P),aN=angle(N,P);
 return {id:'H7-03',grade:7,title:'Dựng tia phân giác bằng thước và compa',subtitle:'Hai cung bằng nhau → hai điểm → tia phân giác',tools:['Thước thẳng','Compa','Bút chì'],source:'SGK Toán 7, tập 1 · Bài 8. Góc ở vị trí đặc biệt. Tia phân giác của một góc',sourceNote:'Quy trình compa là phương án thực hành mở rộng, không trình bày như trích nguyên văn SGK.',check:'Kiểm tra bằng thước đo góc: ∠XOP = ∠POY = 30°. Điểm P phải thuộc miền trong góc XOY.',measure:{whole:60,half:30,OM:dist(O,M),ON:dist(O,N),MP:dist(M,P),NP:dist(N,P)},steps:[
  S('Chấm đỉnh O','Em chấm điểm O làm đỉnh của góc.','Chỉ có một đỉnh O chung cho hai tia.',PT(O,'O'),'pencil',780),
  S('Kẻ tia OX','Em đặt thước nằm ngang và kẻ tia OX sang phải.','Đầu tia phải bắt đầu từ điểm O.',L(O,X),'ruler',1450),
  S('Đánh dấu X','Em đặt tên X tại điểm cuối giúp dễ nhận ra tia OX.','Tên X cần nằm cạnh đầu tia, không viết đè lên nét.',PT(X,'X'),'pencil',650),
  S('Kẻ tia OY','Em quay thước lên trên và kẻ tia OY.','Đừng đổi gốc: cả hai tia đều đi từ O.',L(O,Y),'ruler',1450),
  S('Đánh dấu Y','Em ghi tên Y cạnh tia nghiêng để phân biệt hai cạnh của góc.','Không đặt nhãn Y ở bên tia OX.',PT(Y,'Y'),'pencil',650),
  S('Đặt mũi kim tại O','Em đưa compa tới và cố định đầu nhọn tại O.','Mũi kim phải đúng O, không trượt trong khi quay.',TOOL('compass',[O[0]+100,O[1]-80],O,{radius:r,angle:-Math.PI/3}),'compass',1300),
  S('Mở compa đến bán kính 160','Giữ nguyên đầu kim, mở chân chì đến độ rộng đã chọn.','Không thay tâm O trong lúc chỉnh khẩu độ.',{type:'toolOpen',center:O,fromRadius:45,radius:r,angle:-Math.PI/3},'compass',1000),
  S('Quay cung qua hai tia','Em quay compa để vẽ cung đi qua cả hai cạnh góc.','Chỉ quay compa, không thay độ mở.',ARC(O,r,-Math.PI/3,0),'compass',1550),
  S('Đánh dấu M','Giao điểm cung với tia OX được gọi là M.','M phải nằm trên tia OX.',PT(M,'M',true),'pencil',650),
  S('Đánh dấu N','Giao điểm cung với tia OY được gọi là N.','Đảm bảo OM và ON cùng bằng bán kính vừa chọn.',PT(N,'N',true),'pencil',650),
  S('Đặt compa tại M','Em nhấc compa và chuyển mũi kim đến M.','Không cần đổi độ mở 157 khi đã chọn bán kính cung mới.',TOOL('compass',O,M,{radius:rad,angle:aM}),'compass',1200),
  S('Vẽ cung tâm M','Giữ kim tại M rồi vẽ một cung bên trong góc.','Cung phải hướng vào phía trong góc XOY.',ARC(M,rad,aM-.48,aM+.48),'compass',1600),
  S('Dời compa sang N','Giữ nguyên độ mở, em dời mũi kim từ M sang N.','Nếu thay khẩu độ, hai cung sẽ không đúng nhau.',TOOL('compass',M,N,{radius:rad,angle:aN}),'compass',1300),
  S('Vẽ cung tâm N','Em quay compa vẽ cung thứ hai, cắt cung thứ nhất.','Cố gắng giữ nguyên đúng độ mở ở bước trước.',ARC(N,rad,aN-.48,aN+.48),'compass',1600),
  S('Chấm giao điểm P','Em đánh dấu P ở giao điểm hai cung phía trong góc.','Nếu có hai giao điểm, chọn điểm nằm trong góc.',PT(P,'P',true),'pencil',900),
  S('Đặt thước qua O và P','Em xoay thước để cùng một mép đi qua O và P.','Không nhầm P với M hoặc N.',TOOL('ruler',[O[0]+90,O[1]-75],O,{along:P}),'ruler',1250),
  S('Kẻ tia phân giác OP','Em kẻ tia bắt đầu tại O, đi qua P.','Tia phải đi qua P, không chỉ gần P.',L(O,end,false,{result:true}),'ruler',1900),
  S('Kiểm tra hai góc','Em dùng thước đo góc kiểm tra: mỗi góc nhỏ bằng 30°.','Đừng dùng thước để đo từ vạch 180° thay vì 0°.',CHECK('∠XOP = ∠POY = 30°'),'protractor',920,'Hai góc nhỏ bằng một nửa góc XOY = 60°.')
 ]};
}
function parallel(){
 const A=[225,455],B=[515,160],C=[735,455],M=lerp(A,B,.5),N=lerp(A,C,.5);
 const foot=projectToLine(M,B,C),vector=[C[0]-B[0],C[1]-B[1]];
 const P=[foot[0]+vector[0],foot[1]+vector[1]], Q=[M[0]+vector[0],M[1]+vector[1]];
 return {id:'H8-13',grade:8,title:'Qua một điểm kẻ đường song song với một cạnh tam giác',subtitle:'Đặt ê-ke theo BC, giữ thước dẫn rồi trượt song song',tools:['Thước thẳng','Ê-ke','Bút chì'],source:'SGK Toán 8, tập 1 · Bài 15. Định lí Thalès trong tam giác',sourceNote:'Cách dùng ê-ke trượt là kịch bản dụng cụ bổ trợ theo kiến thức đường song song.',check:'Kiểm tra: MN ∥ BC; AM/AB = AN/AC = 1/2. Cạnh nằm sát mép ê-ke phải giữ nguyên hướng BC.',measure:{parallelCross:(N[0]-M[0])*(C[1]-B[1])-(N[1]-M[1])*(C[0]-B[0]),ratios:[dist(A,M)/dist(A,B),dist(A,N)/dist(A,C)]},steps:[
  S('Chấm điểm A','Em chấm điểm A ở góc trái phía dưới.','A là đỉnh của tam giác, không phải trung điểm.',Ppoint(A,'A'),'pencil',700),
  S('Chấm điểm B','Em chấm B phía trên A.','Ba điểm của tam giác không thẳng hàng.',Ppoint(B,'B'),'pencil',700),
  S('Chấm điểm C','Em chấm C ở bên phải.','C phải khác A và B.',Ppoint(C,'C'),'pencil',700),
  S('Kẻ cạnh AB','Em dùng thước kẻ từ A đến B.','Kẻ đúng hai đầu mút A, B.',L(A,B),'ruler',1200),
  S('Kẻ cạnh BC','Em dùng thước kẻ từ B đến C.','Giữ mép thước đi qua đúng hai điểm B, C.',L(B,C),'ruler',1200),
  S('Kẻ cạnh CA','Em nối C về A để khép tam giác.','Đây là cạnh CA, không tạo thêm đỉnh.',L(C,A),'ruler',1200),
  S('Chấm điểm M','Em lấy M là trung điểm của đoạn AB.','Phải đo hai nửa bằng nhau.',Ppoint(M,'M'),'pencil',800),
  S('Áp ê-ke lên BC','Đặt một cạnh góc vuông của ê-ke trùng với BC.','Không dùng cạnh huyền của ê-ke để dóng song song.',{type:'setSquarePlace',at:foot,along:vector,side:1},'setsquare',1450),
  S('Đặt thước dẫn','Giữ thước thẳng sát cạnh vuông góc còn lại của ê-ke.','Đừng xê dịch thước dẫn khi trượt ê-ke.',{type:'guideRuler',a:foot,b:M,along:vector},'ruler',1150),
  S('Trượt ê-ke đến M','Em đẩy ê-ke dọc thước dẫn cho cạnh dựng đi qua M.','Cạnh dựng phải vẫn song song với BC.',{type:'setSquareSlide',from:foot,to:M,along:vector,guide:[foot,M],side:1},'setsquare',1900),
  S('Kẻ đoạn MN','Giữ ê-ke tại M, kẻ theo cạnh song song với BC cho tới AC.','Không xoay ê-ke sau khi đã trượt đúng vị trí.',L(M,N,false,{result:true,withSetSquare:true,along:vector}),'setsquare',1700),
  S('Chấm giao điểm N','Em gọi giao điểm của nét vừa kẻ với AC là N.','N phải nằm trên cạnh AC.',Ppoint(N,'N'),'pencil',700),
  S('Kiểm tra song song','Em kiểm tra hai đoạn MN, BC có cùng hướng.','Hai đường gần song song nhưng lệch góc vẫn là sai.',CHECK('MN ∥ BC; AM/AB = AN/AC = 1/2'),'none',900,'Tích có hướng của MN và BC bằng 0.')
 ]};
}
function Ppoint(p,name,aux=false){return PT(p,name,aux)}
function circumcircle(){
 const A=[290,440],B=[655,410],C=[480,145];
 const AB=lerp(A,B,.5),AC=lerp(A,C,.5);
 const perp=(u,v)=>[-(v[1]-u[1]),v[0]-u[0]];
 const dab=perp(A,B),dac=perp(A,C);
 const O=lineIntersection(AB,[AB[0]+dab[0],AB[1]+dab[1]],AC,[AC[0]+dac[0],AC[1]+dac[1]]);
 if(!O)throw new Error('Ba điểm không tạo thành tam giác.');
 const RA=dist(O,A),RB=dist(O,B),RC=dist(O,C);
 const rAB=dist(A,B)*.68,rAC=dist(A,C)*.7;
 const abCuts=circleIntersections(A,rAB,B,rAB),acCuts=circleIntersections(A,rAC,C,rAC);
 if(abCuts.length!==2||acCuts.length!==2)throw new Error('Không tìm được giao điểm các cung dựng trung trực.');
 const longLine=(p,q,range=1.35)=>[lerp(p,q,.5-range/2),lerp(p,q,.5+range/2)];
 const [D,E]=abCuts,[F,G]=acCuts;
 const abLine=longLine(D,E,1.2), acLine=longLine(F,G,1.25);
 return {id:'H9-28',grade:9,title:'Dựng đường tròn ngoại tiếp tam giác',subtitle:'Dựng hai đường trung trực để tìm tâm O rồi quay compa',tools:['Thước thẳng','Compa','Bút chì'],source:'SGK Toán 9, tập 2 · Bài 28. Đường tròn ngoại tiếp và đường tròn nội tiếp của một tam giác',sourceNote:'Mô phỏng chi tiết các cung compa là bổ trợ thực hành, không trích lời SGK.',check:'Kiểm tra: OA = OB = OC. Đường tròn tâm O bán kính OA phải đi qua cả ba đỉnh A, B, C.',measure:{OA:RA,OB:RB,OC:RC,center:O},steps:[
  S('Chấm đỉnh A','Em chấm điểm A ở phía dưới bên trái.','Để đủ chỗ cho đường tròn, không đặt A sát mép giấy.',PT(A,'A'),'pencil',650),
  S('Chấm đỉnh B','Em chấm điểm B ở phía dưới bên phải.','A và B là hai điểm khác nhau.',PT(B,'B'),'pencil',650),
  S('Chấm đỉnh C','Em chấm điểm C phía trên.','Ba điểm phải không thẳng hàng.',PT(C,'C'),'pencil',650),
  S('Kẻ cạnh AB','Em dùng thước nối A với B.','Đường AB đi qua đúng hai chấm.',L(A,B),'ruler',1100),
  S('Kẻ cạnh BC','Em tiếp tục nối B với C.','Không vẽ vượt quá đỉnh C.',L(B,C),'ruler',1100),
  S('Kẻ cạnh CA','Em nối C trở về A.','Chúng ta đã có tam giác ABC.',L(C,A),'ruler',1100),
  S('Đặt compa tại A','Đặt mũi nhọn compa vào A để dựng trung trực của AB.','Mũi kim không được đặt lệch điểm A.',TOOL('compass',[350,310],A,{radius:rAB,angle:0}),'compass',1100),
  S('Mở compa hơn nửa AB','Mở compa đủ rộng để hai cung có giao điểm.','Khẩu độ phải lớn hơn AB/2.',{type:'toolOpen',center:A,fromRadius:70,radius:rAB,angle:0},'compass',950),
  S('Quay cung tâm A','Giữ kim tại A, quay một cung xác định hai phía đường AB.','Không thay bán kính khi quay.',CIRCLE(A,rAB,true),'compass',1450),
  S('Dời compa đến B','Giữ nguyên độ mở, chuyển mũi kim từ A sang B.','Đây là bước rất quan trọng: tuyệt đối không đổi khẩu độ.',TOOL('compass',A,B,{radius:rAB,angle:Math.PI}),'compass',1250),
  S('Quay cung tâm B','Giữ kim tại B, quay cung thứ hai cắt cung tâm A.','Hai cung phải có cùng bán kính.',CIRCLE(B,rAB,true),'compass',1500),
  S('Đánh dấu D','Em chấm một giao điểm của hai cung, đặt là D.','D không phải trung điểm AB.',PT(D,'D',true),'pencil',700),
  S('Đánh dấu E','Em chấm giao điểm còn lại, đặt là E.','D và E nằm ở hai phía AB.',PT(E,'E',true),'pencil',700),
  S('Kẻ trung trực DE','Đặt thước qua D, E rồi kẻ đường trung trực thứ nhất.','Trung trực phải đi qua trung điểm của AB.',L(...abLine,true),'ruler',1550),
  S('Đưa compa về A','Đặt lại mũi kim tại A để dựng trung trực của AC.','Giữ đúng tâm A, không chấm điểm mới.',TOOL('compass',B,A,{radius:rAC,angle:-1.1}),'compass',1150),
  S('Điều chỉnh khẩu độ cho AC','Em mở compa rộng hơn nửa AC.','Bán kính của cặp cung này phải đủ lớn.',{type:'toolOpen',center:A,fromRadius:rAB,radius:rAC,angle:-1.1},'compass',1000),
  S('Quay cung tâm A lần hai','Em vẽ cung từ tâm A với bán kính mới.','Không nhầm cung này với cung dựng AB.',CIRCLE(A,rAC,true),'compass',1500),
  S('Dời compa đến C','Giữ nguyên khẩu độ, dời kim từ A sang C.','Đừng làm hai chân compa mở thêm hay khép lại.',TOOL('compass',A,C,{radius:rAC,angle:1}),'compass',1350),
  S('Quay cung tâm C','Em vẽ cung tâm C cắt cung mới tâm A.','Hai cung để dựng trung trực AC phải cùng bán kính.',CIRCLE(C,rAC,true),'compass',1600),
  S('Chấm giao điểm F','Em đánh dấu một giao điểm hai cung mới là F.','F là giao hai cung tâm A và C.',PT(F,'F',true),'pencil',650),
  S('Chấm giao điểm G','Em đánh dấu giao điểm còn lại là G.','Chọn giao điểm còn lại, không đặt trùng F.',PT(G,'G',true),'pencil',650),
  S('Kẻ trung trực FG','Em dùng thước nối qua F và G.','Đường này là trung trực của AC.',L(...acLine,true),'ruler',1550),
  S('Chấm tâm O','Hai đường trung trực cắt nhau tại O. Em chấm O.','Phải lấy đúng giao điểm, không chọn theo mắt thường.',PT(O,'O'),'pencil',800),
  S('Đo bán kính OA','Em đặt kim vào O, mở đầu chì tới đúng A.','Không đo từ O tới điểm bất kì khác A.',{type:'toolOpen',center:O,fromRadius:45,radius:RA,angle:angle(O,A)},'compass',1450),
  S('Quay đường tròn ngoại tiếp','Giữ nguyên tâm O và khẩu độ OA. Em quay trọn một vòng.','Không để mũi kim rời khỏi O khi quay.',CIRCLE(O,RA,false,{result:true}),'compass',2600),
  S('Kiểm tra ba đỉnh','Em kiểm tra cả A, B, C đều nằm đúng trên đường tròn.','Nếu một đỉnh nằm ngoài, tâm hoặc bán kính đã đặt sai.',CHECK('OA = OB = OC'),'none',900,'Đường tròn tâm O đi qua ba đỉnh A, B, C.')
 ]};
}
export const demos=Object.fromEntries([midpoint(),bisector(),parallel(),circumcircle()].map(l=>[l.id,l]));
export const demoList=Object.values(demos);
