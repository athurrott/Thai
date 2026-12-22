import type {
  BlankExercise,
  Exercise,
  ModeFilter,
  ThaiToken,
  TilesExercise,
} from '../types/curriculum';

const GRAMMAR_PRIORITY = new Set([
  'ของ',
  'กว่า',
  'มากกว่า',
  'น้อยกว่า',
  'ที่สุด',
  'อยู่',
  'ที่',
  'ใน',
  'บน',
  'ใต้',
  'ใกล้',
  'ไกล',
  'ตรงข้าม',
  'ข้างๆ',
  'ไม่',
  'ไม่ได้',
  'ได้',
  'เคย',
  'กำลัง',
  'จะ',
  'ไหม',
  'รึยัง',
  'อะไร',
  'ที่ไหน',
  'เท่าไหร่',
  'กี่',
  'ทำไม',
  'เป็น',
  'และ',
  'แต่',
  'ใส่',
  'ไม่ใส่',
  'ได้ไหม',
  'เป็นยังไง',
  'ละ',
  'หน่อย',
  'ตั้งแต่',
  'ถึง',
  'ก่อน',
  'หลัง',
  'คน',
  'ตัว',
  'ใบ',
  'เล่ม',
  'แก้ว',
  'จาน',
  'ถ้วย',
  'ถุง',
  'ชั่วโมง',
  'ปี',
  'กิโลกรัม',
  'เซนติเมตร',
  'หลาย',
  'บ้าง',
]);

const POLITE_PARTICLES = new Set(['ครับ', 'ค่ะ', 'คะ']);

const FALLBACK_TOKENS: ThaiToken[] = [
  { th: 'เป็น', ph: 'bpen' },
  { th: 'อยู่', ph: 'yùu' },
  { th: 'มี', ph: 'mii' },
  { th: 'ไม่', ph: 'mâi' },
  { th: 'ได้', ph: 'dâay' },
  { th: 'ของ', ph: 'khɔ̌ɔŋ' },
  { th: 'กว่า', ph: 'gwàa' },
  { th: 'ที่ไหน', ph: 'thîi-nǎi' },
  { th: 'อะไร', ph: 'à-rai' },
  { th: 'เท่าไหร่', ph: 'thâw-rài' },
  { th: 'กี่', ph: 'gìi' },
  { th: 'ไหม', ph: 'mǎi' },
];

export function getFullTokens(ex: Exercise): ThaiToken[] {
  if (ex.mode === 'tiles') return ex.answer;
  if (ex.mode === 'blank') {
    return [...ex.sentenceBefore, ex.correctChoice, ...ex.sentenceAfter];
  }
  const correctOpt = ex.options.find((o) => o.isCorrect) || ex.options[0];
  return correctOpt.tokens;
}

export function toTilesExercise(ex: Exercise): TilesExercise {
  if (ex.mode === 'tiles') return ex;

  if (ex.mode === 'blank') {
    const answer = [...ex.sentenceBefore, ex.correctChoice, ...ex.sentenceAfter];
    const distractors = ex.choices
      .filter((c) => c.th !== ex.correctChoice.th)
      .slice(0, 2);
    return {
      id: ex.id,
      level: ex.level,
      topic: ex.topic,
      mode: 'tiles',
      bookRef: ex.bookRef,
      english: ex.english,
      speaker: ex.speaker,
      answer,
      distractors,
      hint: ex.hint,
      explanation: ex.explanation,
    };
  }

  const correctOpt = ex.options.find((o) => o.isCorrect) || ex.options[0];
  const answerSet = new Set(correctOpt.tokens.map((t) => t.th));
  const distractors = ex.buggySentence
    .filter((t) => !answerSet.has(t.th))
    .slice(0, 2);

  return {
    id: ex.id,
    level: ex.level,
    topic: ex.topic,
    mode: 'tiles',
    bookRef: ex.bookRef,
    english: ex.english,
    speaker: ex.speaker,
    answer: correctOpt.tokens,
    distractors,
    hint: ex.hint,
    explanation: ex.explanation,
  };
}

function pickBlankIndex(tokens: ThaiToken[]): number {
  const grammarIdx = tokens.findIndex((t) => GRAMMAR_PRIORITY.has(t.th));
  if (grammarIdx !== -1) return grammarIdx;

  const nonParticleIndices = tokens
    .map((t, idx) => ({ t, idx }))
    .filter(({ t }) => !POLITE_PARTICLES.has(t.th));
  if (nonParticleIndices.length > 0) {
    return nonParticleIndices[Math.floor(nonParticleIndices.length / 2)].idx;
  }
  return Math.max(0, tokens.length - 1);
}

function buildBlankHint(ex: Exercise, correctChoice: ThaiToken): string {
  if (ex.mode === 'fix') {
    return 'Choose the word that completes the natural Thai sentence structure shown in the Grammar Spotlight.';
  }
  const leaksThai = ex.hint.includes(correctChoice.th);
  const leaksPhonetic =
    correctChoice.ph.length >= 2 &&
    ex.hint.toLowerCase().includes(correctChoice.ph.toLowerCase());
  if (leaksThai || leaksPhonetic) {
    return 'Look at the words before and after the blank and check the Grammar Spotlight for the missing grammar word.';
  }
  return ex.hint;
}

export function toBlankExercise(ex: Exercise, pool: Exercise[]): BlankExercise {
  if (ex.mode === 'blank') return ex;

  const tokens = getFullTokens(ex);
  const blankIdx = pickBlankIndex(tokens);
  const correctChoice = tokens[blankIdx];

  const choiceMap = new Map<string, ThaiToken>();
  choiceMap.set(correctChoice.th, correctChoice);

  if (ex.mode === 'tiles' && ex.distractors) {
    for (const d of ex.distractors) {
      if (choiceMap.size >= 4) break;
      if (!choiceMap.has(d.th)) choiceMap.set(d.th, d);
    }
  }

  for (const other of pool) {
    if (choiceMap.size >= 4) break;
    if (other.topic !== ex.topic || other.id === ex.id) continue;
    for (const t of getFullTokens(other)) {
      if (choiceMap.size >= 4) break;
      if (!choiceMap.has(t.th) && GRAMMAR_PRIORITY.has(t.th)) {
        choiceMap.set(t.th, t);
      }
    }
  }

  for (const fb of FALLBACK_TOKENS) {
    if (choiceMap.size >= 4) break;
    if (!choiceMap.has(fb.th)) choiceMap.set(fb.th, fb);
  }

  return {
    id: ex.id,
    level: ex.level,
    topic: ex.topic,
    mode: 'blank',
    bookRef: ex.bookRef,
    english: ex.english,
    speaker: ex.speaker,
    sentenceBefore: tokens.slice(0, blankIdx),
    sentenceAfter: tokens.slice(blankIdx + 1),
    correctChoice,
    choices: Array.from(choiceMap.values()),
    hint: buildBlankHint(ex, correctChoice),
    explanation: ex.explanation,
  };
}

export function adaptExerciseForMode(
  ex: Exercise,
  mode: ModeFilter,
  pool: Exercise[],
): Exercise | null {
  if (mode === 'all') return ex;
  if (mode === 'tiles') return toTilesExercise(ex);
  if (mode === 'blank') return toBlankExercise(ex, pool);
  return ex.mode === 'fix' ? ex : null;
}
