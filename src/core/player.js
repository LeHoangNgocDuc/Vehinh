import {clamp,easeInOutCubic,easeOutQuad} from './geometry.js';
/**
 * Deterministic requestAnimationFrame timeline.  A step runs once per click;
 * the viewport and instruments both receive the same normalized timeline.
 * No CSS-only animation can drift away from the stroke position.
 */
export class ConstructionPlayer {
 constructor({onChange=()=>{},requestFrame=cb=>requestAnimationFrame(cb),cancelFrame=id=>cancelAnimationFrame(id),delay=(cb,ms)=>setTimeout(cb,ms),cancelDelay=id=>clearTimeout(id)}={}){
  Object.assign(this,{onChange,requestFrame,cancelFrame,delay,cancelDelay});
  this.speed=1;this.reducedMotion=false;this.steps=[];this.generation=0;this.resetState();
 }
 resetState(){this.cursor=0;this.progress=0;this.busy=false;this.paused=false;this.auto=false;this.lastTime=null;this.frame=null;this.timer=null;}
 get state(){return{
  cursor:this.cursor,progress:this.progress,
  movementProgress:easeInOutCubic(this.progress),strokeProgress:easeOutQuad(this.progress),
  busy:this.busy,paused:this.paused,auto:this.auto,total:this.steps.length
 };}
 emit(){this.onChange(this.state);}
 cancel(){
  ++this.generation;
  if(this.frame!==null)this.cancelFrame(this.frame);
  if(this.timer!==null)this.cancelDelay(this.timer);
  this.frame=null;this.timer=null;this.lastTime=null;
 }
 load(steps){this.cancel();this.steps=Array.isArray(steps)?steps:[];this.resetState();this.emit();}
 reset(){this.load(this.steps);}
 seek(n){this.cancel();this.cursor=Math.max(0,Math.min(this.steps.length,Math.trunc(n)));this.progress=0;this.busy=false;this.paused=false;this.auto=false;this.emit();}
 previous(){this.seek(this.busy?this.cursor:Math.max(0,this.cursor-1));}
 scheduleFrame(){const generation=this.generation;this.frame=this.requestFrame(now=>this.tick(now,generation));}
 next(manual=true){
  if(this.busy||this.cursor>=this.steps.length)return;
  if(manual)this.auto=false;
  this.cancel();this.busy=true;this.paused=false;this.progress=0;this.emit();this.scheduleFrame();
 }
 tick(now,generation=this.generation){
  if(generation!==this.generation||!this.busy||this.paused)return;
  const duration=this.reducedMotion?160:Math.max(100,this.steps[this.cursor]?.duration||1700);
  if(this.lastTime!==null){
   // Clamp long inactive-frame gaps (such as browser tab switching).
   const delta=clamp(now-this.lastTime,0,64);
   this.progress=clamp(this.progress+delta*Math.max(.1,this.speed)/duration,0,1);
  }
  this.lastTime=now;
  if(this.progress>=1){
   this.cursor++;this.busy=false;this.progress=0;this.lastTime=null;this.frame=null;
   if(this.cursor>=this.steps.length)this.auto=false;
   this.emit();
   if(this.auto){const token=this.generation;this.timer=this.delay(()=>{
    if(token!==this.generation||!this.auto)return;
    this.timer=null;this.next(false);
   },550);}
  }else{this.emit();this.scheduleFrame();}
 }
 togglePlay(){
  if(this.busy){
   this.paused=!this.paused;
   if(this.paused){if(this.frame!==null)this.cancelFrame(this.frame);this.frame=null;}
   else{this.lastTime=null;this.scheduleFrame();}
   this.emit();return;
  }
  if(this.auto){this.auto=false;this.cancel();this.emit();return;}
  if(this.cursor>=this.steps.length)this.cursor=0;
  this.auto=true;this.next(false);
 }
 pause(){
  if(this.busy&&!this.paused){this.paused=true;this.auto=false;this.cancel();}
  else if(!this.busy){this.auto=false;this.cancel();}
  this.emit();
 }
 dispose(){this.cancel();this.onChange=()=>{};}
}
