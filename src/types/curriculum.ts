export type LevelId = 'all' | '1' | '2' | '3';
export type ExerciseLevel = '1' | '2' | '3';

export type ExerciseMode = 'tiles' | 'blank' | 'fix';
export type ModeFilter = 'all' | ExerciseMode;
export type ThaiFontId = 'noto' | 'sarabun' | 'prompt' | 'mali';

export type CoreTopicId =
  | 'possessive'
  | 'comparative'
  | 'shopping'
  | 'spatial'
  | 'food'
  | 'routines'
  | 'questions'
  | 'tenses'
  | 'family'
  | 'descriptions';

export type TopicFilterId = 'all' | 'mistakes' | CoreTopicId;
export type TopicScope = 'all' | 'mistakes' | 'custom';
export type QuestionLimit = 10 | 20 | 30 | 'all';

export interface ThaiToken {
  th: string;
  ph: string;
}

export interface TopicMeta {
  id: TopicFilterId;
  label: string;
  levelHint: string;
}

export interface TopicGuide {
  title: string;
  pattern: string;
  exampleThai: string;
  examplePhonetic: string;
  exampleEnglish: string;
  tip: string;
}

interface BaseExercise {
  id: string;
  level: ExerciseLevel;
  topic: CoreTopicId;
  bookRef: string;
  english: string;
  speaker: string;
  hint: string;
  explanation: string;
}

export interface TilesExercise extends BaseExercise {
  mode: 'tiles';
  answer: ThaiToken[];
  distractors?: ThaiToken[];
}

export interface BlankExercise extends BaseExercise {
  mode: 'blank';
  sentenceBefore: ThaiToken[];
  sentenceAfter: ThaiToken[];
  correctChoice: ThaiToken;
  choices: ThaiToken[];
}

export interface FixOption {
  tokens: ThaiToken[];
  isCorrect: boolean;
}

export interface FixExercise extends BaseExercise {
  mode: 'fix';
  buggySentence: ThaiToken[];
  buggyNote: string;
  options: FixOption[];
}

export type Exercise = TilesExercise | BlankExercise | FixExercise;

export interface AppState {
  selectedLevel: LevelId;
  topicScope: TopicScope;
  selectedTopics: CoreTopicId[];
  selectedMode: ModeFilter;
  randomOrder: boolean;
  questionLimit: QuestionLimit;
  sessionSeed: number;
  showPhonetics: boolean;
  showFormula: boolean;
  soundOn: boolean;
  thaiFont: ThaiFontId;
  streak: number;
  bestStreak: number;
  attempts: number;
  correctCount: number;
  solvedIds: string[];
  missedIds: string[];
  currentIndex: number;
}
