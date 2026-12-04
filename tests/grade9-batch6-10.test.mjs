import test from 'node:test';
import assert from 'node:assert/strict';
import {demos} from '../src/data/demos.js';
import {assertGrade9Lesson} from './grade9-batch1-5.test.mjs';
import {createH921Lesson} from '../src/data/grade9/H9-21.js';
import {createH922Lesson} from '../src/data/grade9/H9-22.js';
import {createH923Lesson} from '../src/data/grade9/H9-23.js';
import {createH924Lesson} from '../src/data/grade9/H9-24.js';
import {createH925Lesson} from '../src/data/grade9/H9-25.js';
import {createH927Lesson} from '../src/data/grade9/H9-27.js';
import {createH928Lesson} from '../src/data/grade9/H9-28.js';
import {createH932Lesson} from '../src/data/grade9/H9-32.js';
import {createH933Lesson} from '../src/data/grade9/H9-33.js';
import {createH935Lesson} from '../src/data/grade9/H9-35.js';
import {createH936Lesson} from '../src/data/grade9/H9-36.js';
import {createH937Lesson} from '../src/data/grade9/H9-37.js';
import {createH938Lesson} from '../src/data/grade9/H9-38.js';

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

test('Toán 9 Đợt 7 (H9-25..H9-28): Góc nội tiếp và nâng cấp V4.1 đường tròn ngoại tiếp H9-28',()=>{
 for(const id of ['H9-25','H9-26','H9-27','H9-28'])assertGrade9Lesson(demos[id]);
 assert.equal(demos['H9-28'].variants.length,2);
 for(const v of demos['H9-28'].variants)assertGrade9Lesson(v.lesson);
 assert.ok(demos['H9-28'].measure.OA>0);
 assert.throws(()=>createH925Lesson({rCm:3,centralDeg:180}));
 assert.throws(()=>createH927Lesson({rCm:3,cDeg:10}));
 assert.throws(()=>createH928Lesson({mode:'invalid'}));
});

test('Toán 9 Đợt 8 (H9-29..H9-33): Đồng quy trung trực/phân giác, đường tròn nội tiếp và tứ giác nội tiếp',()=>{
 for(const id of ['H9-29','H9-30','H9-31','H9-32','H9-33'])assertGrade9Lesson(demos[id]);
 assert.equal(demos['H9-29'].proof.concurrent,true);
 assert.equal(demos['H9-31'].proof.concurrent,true);
 assert.equal(demos['H9-33'].variants.length,2);
 for(const v of demos['H9-33'].variants)assertGrade9Lesson(v.lesson);
 assert.throws(()=>createH932Lesson({rCm:0.8}));
 assert.throws(()=>createH933Lesson({mode:'invalid'}));
});

test('Toán 9 Đợt 9 (H9-34..H9-38): Hình thang cân nội tiếp và đa giác đều nội tiếp (tam giác đều, vuông, lục giác đều)',()=>{
 for(const id of ['H9-34','H9-35','H9-36','H9-37','H9-38'])assertGrade9Lesson(demos[id]);
 assert.throws(()=>createH935Lesson({n:2}));
 assert.throws(()=>createH936Lesson({rCm:0.8}));
 assert.throws(()=>createH937Lesson({rCm:5.0}));
 assert.throws(()=>createH938Lesson({rCm:1.0}));
});
