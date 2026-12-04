import {createH901Lesson} from './H9-01.js';
import {createH902Lesson} from './H9-02.js';
import {createH903Lesson} from './H9-03.js';
import {createH904Lesson} from './H9-04.js';

export function createGrade9Lessons(){
 return [
  createH901Lesson(),
  createH902Lesson(),
  createH903Lesson(),
  createH904Lesson()
 ];
}
