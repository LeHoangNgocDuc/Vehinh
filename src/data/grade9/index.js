import {createH901Lesson} from './H9-01.js';
import {createH902Lesson} from './H9-02.js';
import {createH903Lesson} from './H9-03.js';
import {createH904Lesson} from './H9-04.js';
import {createH905Lesson} from './H9-05.js';
import {createH906Lesson} from './H9-06.js';
import {createH907Lesson} from './H9-07.js';
import {createH908Lesson} from './H9-08.js';

export function createGrade9Lessons(){
 return [
  createH901Lesson(),
  createH902Lesson(),
  createH903Lesson(),
  createH904Lesson(),
  createH905Lesson(),
  createH906Lesson(),
  createH907Lesson(),
  createH908Lesson()
 ];
}
