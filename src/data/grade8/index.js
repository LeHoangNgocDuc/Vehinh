import {createBatch1Lessons} from './batch1-quads-base.js';
import {createBatch2Lessons} from './batch2-quads-special.js';

export function createGrade8Lessons(){
 return [
  ...createBatch1Lessons(),
  ...createBatch2Lessons()
 ];
}
