/** @typedef {[number, number]} Point */
export const TAU=Math.PI*2;
export const EPS=1e-8;
export const mix=(a,b,t)=>a+(b-a)*t;
export const lerp=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
export const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const angle=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]);
export const polar=(c,r,a)=>[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)];
export const ease=t=>t*t*(3-2*t);
export const xy=p=>p.map(n=>+n.toFixed(3)).join(',');
export const linePath=(a,b)=>`M${xy(a)}L${xy(b)}`;
export const escapeXml=s=>String(s).replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
export const clamp=(x,min,max)=>Math.max(min,Math.min(max,x));
export function projectToLine(p,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],d=dx*dx+dy*dy;if(d<EPS)throw new Error('Hai điểm của đường thẳng phải phân biệt.');const t=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/d;return[a[0]+dx*t,a[1]+dy*t];}
export function pointSegmentDistance(p,a,b){const d=dist(a,b)**2;if(d<EPS)return dist(p,a);const t=clamp(((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/d,0,1);return dist(p,lerp(a,b,t));}
export function circleIntersections(a,ra,b,rb){const d=dist(a,b);if(d<EPS||d>ra+rb+EPS||d<Math.abs(ra-rb)-EPS)return[];const x=(ra*ra-rb*rb+d*d)/(2*d),h=Math.sqrt(Math.max(0,ra*ra-x*x)),m=lerp(a,b,x/d),nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d;return h<EPS?[m]:[[m[0]+h*nx,m[1]+h*ny],[m[0]-h*nx,m[1]-h*ny]];}
export function lineIntersection(a,b,c,d){const den=(a[0]-b[0])*(c[1]-d[1])-(a[1]-b[1])*(c[0]-d[0]);if(Math.abs(den)<EPS)return null;const t=((a[0]-c[0])*(c[1]-d[1])-(a[1]-c[1])*(c[0]-d[0]))/den;return lerp(a,b,t);}

/** Time easing is applied once to both the tool tip and the stroke. */
export const easeInOutCubic=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
export const easeOutQuad=t=>1-(1-t)*(1-t);
export function shortestAngleLerp(a,b,t){
 const delta=((b-a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;
 return a+delta*t;
}
export const cross2=(u,v)=>u[0]*v[1]-u[1]*v[0];
export function perpendicularFrame(target,lineA,lineB){
 const length=dist(lineA,lineB);
 if(length<EPS)throw new Error('Không thể đặt ê-ke trên đường thẳng suy biến.');
 const unit=[(lineB[0]-lineA[0])/length,(lineB[1]-lineA[1])/length];
 const foot=projectToLine(target,lineA,lineB);
 const delta=[target[0]-foot[0],target[1]-foot[1]];
 const altitude=dist(target,foot);
 // In an SVG coordinate system +Y points down. Local edge X follows B->C;
 // local edge Y is reflected so that the actual perpendicular edge points to A.
 const side=cross2(unit,delta)<-EPS?-1:1;
 const normal=[-unit[1]*side,unit[0]*side];
 return {foot,unit,normal,side,altitude,rotation:Math.atan2(unit[1],unit[0]),length};
}
