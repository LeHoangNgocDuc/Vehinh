import {createH703BisectorLesson} from '../lessons/H7-03.js';
import {createH701VerticalAnglesLesson} from './H7-01.js';
import {createH721PerpendicularBisectorLesson} from './H7-21.js';
import {createGroupALessons} from './groupA-angles.js';
import {createGroupBLessons} from './groupB-congruence.js';
import {createGroupCLessons} from './groupC-special-triangles.js';
import {createGroupD1Lessons} from './groupD1-perpendicular.js';
import {createGroupD2Lessons} from './groupD2-concurrent.js';

/**
 * Keeps H7-03 first in the Grade 7 registry so legacy Grade 7 tab tests
 * preserve backward compatibility while exposing all Grade 7 lessons.
 */
export function createGrade7Lessons(){
 return [
  createH703BisectorLesson(),
  createH701VerticalAnglesLesson(),
  ...createGroupALessons(),
  ...createGroupBLessons(),
  ...createGroupCLessons(),
  createH721PerpendicularBisectorLesson(),
  ...createGroupD1Lessons(),
  ...createGroupD2Lessons()
 ];
}
