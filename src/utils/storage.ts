import type { AppState } from '../types/curriculum';

const STORAGE_KEY = 'thai-sentence-builder:v2';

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

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('thai-sentence-builder:v1');
    if (!raw) return { ...DEFAULT_APP_STATE };
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...DEFAULT_APP_STATE,
      ...parsed,
      selectedTopics: Array.isArray(parsed.selectedTopics) ? parsed.selectedTopics : [],
      solvedIds: Array.isArray(parsed.solvedIds) ? parsed.solvedIds : [],
      missedIds: Array.isArray(parsed.missedIds) ? parsed.missedIds : [],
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
