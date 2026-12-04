import test from 'node:test';
import assert from 'node:assert/strict';
import {demos} from '../src/data/demos.js';
import {assertGrade9Lesson} from './grade9-batch1-5.test.mjs';
import {createH921Lesson} from '../src/data/grade9/H9-21.js';
import {createH922Lesson} from '../src/data/grade9/H9-22.js';
import {createH923Lesson} from '../src/data/grade9/H9-23.js';
import {createH924Lesson} from '../src/data/grade9/H9-24.js';

test('Toán 9 Đợt 6 (H9-21..H9-24): Vị trí tương đối hai đường tròn (cắt nhau, tiếp xúc trong, đồng tâm, đựng nhau)',()=>{
 for(const id of ['H9-21','H9-22','H9-23','H9-24'])assertGrade9Lesson(demos[id]);
 assert.equal(demos['H9-21'].proof.intersectionCount,2);
 assert.equal(demos['H9-22'].proof.intersectionCount,1);
 assert.equal(demos['H9-23'].proof.intersectionCount,0);
 assert.equal(demos['H9-24'].proof.intersectionCount,0);
 assert.throws(()=>createH921Lesson({rCm:2.8,r2Cm:1.2,dCm:5.0}));
 assert.throws(()=>createH922Lesson({rCm:2.0,r2Cm:2.5}));
 assert.throws(()=>createH923Lesson({rCm:2.0,r2Cm:2.0}));
 assert.throws(()=>createH924Lesson({rCm:3.0,r2Cm:1.5,dCm:2.0}));
});
