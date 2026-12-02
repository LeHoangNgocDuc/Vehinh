import test from 'node:test';
import assert from 'node:assert/strict';
import {demos} from '../src/data/demos.js';
import {
 createH821SimilarAALesson,
 createH822SimilarSSSLesson,
 createH823SimilarSASLesson,
 createH824ParallelSimilarTriangleLesson
} from '../src/data/grade8/batch6-similarity.js';
import {renderGuidedScene,validateDemo} from '../src/guide/engine.js';
import {easeInOutCubic,easeOutQuad} from '../src/core/geometry.js';
import {resolveStepSpeech} from '../src/guide/voice-guide.js';

test('Toán 8 Đợt 6 (H8-21..H8-24): Tam giác đồng dạng g.g, c.c.c, c.g.c và đường song song chuẩn V4',()=>{
 for(const id of ['H8-21','H8-22','H8-23','H8-24']){
  const l=demos[id];
  assert.ok(l,`Thiếu ${id}`);
  assert.ok(validateDemo(l),id);
  assert.equal(l.grade,8);
  assert.equal(l.template,'v4');
  assert.equal(l.proof.verified,true,id);
  assert.ok(l.steps.length>=10,id);
  for(let i=0;i<l.steps.length;i++){
   assert.ok(resolveStepSpeech(l.steps[i]).length>=10,`${id} bước ${i+1}`);
   const svg=renderGuidedScene(l,{cursor:i,busy:true,progress:.5,movementProgress:easeInOutCubic(.5),strokeProgress:easeOutQuad(.5)},{grid:'notebook',showAux:false,showTools:true});
   assert.doesNotMatch(svg,/\b(?:NaN|undefined|Infinity)\b/,`${id} bước ${i+1}`);
  }
  const done=renderGuidedScene(l,{cursor:l.steps.length,busy:false,progress:0},{grid:'notebook',showAux:false,showTools:false});
  assert.match(done,/Đã hoàn thành bài dựng/,id);
 }
 assert.throws(()=>createH821SimilarAALesson({angA:100,angB:90}));
 assert.throws(()=>createH822SimilarSSSLesson({abCm:1,acCm:2,bcCm:10}));
 assert.throws(()=>createH822SimilarSSSLesson({scaleK:0}));
 assert.throws(()=>createH823SimilarSASLesson({angA:190}));
 assert.throws(()=>createH824ParallelSimilarTriangleLesson({ratio:1}));
});
