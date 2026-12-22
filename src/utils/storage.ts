import { EXERCISES } from '../data/exercises';
import type {
  AppState,
  CoreTopicId,
  LevelId,
  ModeFilter,
  QuestionLimit,
  ThaiFontId,
  TopicScope,
} from '../types/curriculum';

const STORAGE_KEY = 'thai-sentence-builder:v2';

const VALID_LEVELS = new Set<LevelId>(['all', '1', '2', '3']);
const VALID_MODES = new Set<ModeFilter>(['all', 'tiles', 'blank', 'fix']);
const VALID_SCOPES = new Set<TopicScope>(['all', 'mistakes', 'custom']);
const VALID_LIMITS = new Set<QuestionLimit>(['all', 10, 20, 30]);
const VALID_FONTS = new Set<ThaiFontId>(['noto', 'sarabun', 'prompt', 'mali']);
const VALID_CORE_TOPICS = new Set<CoreTopicId>([
  'possessive',
  'comparative',
  'shopping',
  'spatial',
  'food',
  'routines',
  'questions',
  'tenses',
  'family',
  'descriptions',
]);
const VALID_EXERCISE_IDS = new Set<string>(EXERCISES.map((ex) => ex.id));

export const DEFAULT_APP_STATE: AppState = {
  selectedLevel: 'all',
  topicScope: 'all',
  selectedTopics: [],
  selectedMode: 'all',
  randomOrder: false,
  questionLimit: 'all',
  sessionSeed: 1,
  showPhonetics: true,
  showFormula: true,
  soundOn: true,
  thaiFont: 'noto',
  streak: 0,
  bestStreak: 0,
  attempts: 0,
  correctCount: 0,
  solvedIds: [],
  missedIds: [],
  currentIndex: 0,
};

function sanitizeInt(value: unknown, fallback: number, min = 0): number {
  return typeof value === 'number' && Number.isInteger(value) && value >= min ? value : fallback;
}

function sanitizeBool(value: unknown, fallback: boolean): boolean {
  return typeof value === 'boolean' ? value : fallback;
}

function sanitizeIdList(value: unknown, validIds: Set<string>): string[] {
  if (!Array.isArray(value)) return [];
  return Array.from(
    new Set(value.filter((item): item is string => typeof item === 'string' && validIds.has(item))),
  );
}

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('thai-sentence-builder:v1');
    if (!raw) return { ...DEFAULT_APP_STATE };
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ...DEFAULT_APP_STATE };
    }
    const data = parsed as Record<string, unknown>;

    const selectedLevel = VALID_LEVELS.has(data.selectedLevel as LevelId)
      ? (data.selectedLevel as LevelId)
      : DEFAULT_APP_STATE.selectedLevel;
    const selectedMode = VALID_MODES.has(data.selectedMode as ModeFilter)
      ? (data.selectedMode as ModeFilter)
      : DEFAULT_APP_STATE.selectedMode;
    const questionLimit = VALID_LIMITS.has(data.questionLimit as QuestionLimit)
      ? (data.questionLimit as QuestionLimit)
      : DEFAULT_APP_STATE.questionLimit;
    const thaiFont = VALID_FONTS.has(data.thaiFont as ThaiFontId)
      ? (data.thaiFont as ThaiFontId)
      : DEFAULT_APP_STATE.thaiFont;

    let selectedTopics = Array.isArray(data.selectedTopics)
      ? Array.from(
          new Set(
            data.selectedTopics.filter(
              (item): item is CoreTopicId =>
                typeof item === 'string' && VALID_CORE_TOPICS.has(item as CoreTopicId),
            ),
          ),
        )
      : [];

    let topicScope: TopicScope = DEFAULT_APP_STATE.topicScope;
    if (VALID_SCOPES.has(data.topicScope as TopicScope)) {
      topicScope = data.topicScope as TopicScope;
    } else if (typeof data.selectedTopic === 'string') {
      // Legacy v1 migration
      if (data.selectedTopic === 'mistakes') {
        topicScope = 'mistakes';
        selectedTopics = [];
      } else if (VALID_CORE_TOPICS.has(data.selectedTopic as CoreTopicId)) {
        topicScope = 'custom';
        selectedTopics = [data.selectedTopic as CoreTopicId];
      } else {
        topicScope = 'all';
        selectedTopics = [];
      }
    }

    if (topicScope === 'custom' && selectedTopics.length === 0) {
      topicScope = 'all';
    }

    const streak = sanitizeInt(data.streak, DEFAULT_APP_STATE.streak, 0);
    const rawBestStreak = sanitizeInt(data.bestStreak, DEFAULT_APP_STATE.bestStreak, 0);
    const bestStreak = Math.max(rawBestStreak, streak);
    const attempts = sanitizeInt(data.attempts, DEFAULT_APP_STATE.attempts, 0);
    const rawCorrectCount = sanitizeInt(data.correctCount, DEFAULT_APP_STATE.correctCount, 0);
    const correctCount = Math.min(rawCorrectCount, attempts);

    return {
      selectedLevel,
      topicScope,
      selectedTopics,
      selectedMode,
      randomOrder: sanitizeBool(data.randomOrder, DEFAULT_APP_STATE.randomOrder),
      questionLimit,
      sessionSeed: sanitizeInt(data.sessionSeed, DEFAULT_APP_STATE.sessionSeed, 1),
      showPhonetics: sanitizeBool(data.showPhonetics, DEFAULT_APP_STATE.showPhonetics),
      showFormula: sanitizeBool(data.showFormula, DEFAULT_APP_STATE.showFormula),
      soundOn: sanitizeBool(data.soundOn, DEFAULT_APP_STATE.soundOn),
      thaiFont,
      streak,
      bestStreak,
      attempts,
      correctCount,
      solvedIds: sanitizeIdList(data.solvedIds, VALID_EXERCISE_IDS),
      missedIds: sanitizeIdList(data.missedIds, VALID_EXERCISE_IDS),
      currentIndex: sanitizeInt(data.currentIndex, DEFAULT_APP_STATE.currentIndex, 0),
    };
  } catch {
    return { ...DEFAULT_APP_STATE };
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private mode errors
  }
}
