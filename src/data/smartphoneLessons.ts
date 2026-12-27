import type { SmartphoneLesson } from '../types';
import { SMARTPHONE_LESSONS_A } from './smartphoneLessonsA';
import { SMARTPHONE_LESSONS_B } from './smartphoneLessonsB';

export const SMARTPHONE_LESSONS: SmartphoneLesson[] = [
  ...SMARTPHONE_LESSONS_A,
  ...SMARTPHONE_LESSONS_B,
];
