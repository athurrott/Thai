import type { Exercise } from '../types/curriculum';
import { LEGACY_EXERCISES } from './legacyExercises';
import { EXPANDED_EXERCISES } from './expandedExercises';
import { BOOK_EXERCISES } from './bookExercises';
import { VARIATION_EXERCISES } from './variationExercises';

export const EXERCISES: Exercise[] = [
  ...LEGACY_EXERCISES,
  ...EXPANDED_EXERCISES,
  ...BOOK_EXERCISES,
  ...VARIATION_EXERCISES,
];
