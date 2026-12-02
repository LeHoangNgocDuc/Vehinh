import {createBatch1Lessons} from './batch1-quads-base.js';
import {createBatch2Lessons} from './batch2-quads-special.js';
import {createBatch3Lessons} from './batch3-rhombus-square.js';
import {createBatch4Lessons} from './batch4-thales.js';

export function createGrade8Lessons(){
 return [
  ...createBatch1Lessons(),
  ...createBatch2Lessons(),
  ...createBatch3Lessons(),
  ...createBatch4Lessons()
 ];
}
