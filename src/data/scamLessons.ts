import type { ScamLesson } from '../types';
import { SCAM_LESSONS_A } from './scamLessonsA';
import { SCAM_LESSONS_B } from './scamLessonsB';

export const SCAM_LESSONS: ScamLesson[] = [...SCAM_LESSONS_A, ...SCAM_LESSONS_B];
