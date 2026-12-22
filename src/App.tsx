import type { CSSProperties } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { FilterBar } from './components/FilterBar';
import { HeaderStats } from './components/HeaderStats';
import { Sidebar } from './components/Sidebar';
import { Workspace } from './components/Workspace';
import { EXERCISES } from './data/exercises';
import type {
  AppState,
  CoreTopicId,
  Exercise,
  FixOption,
  LevelId,
  ModeFilter,
  QuestionLimit,
  ThaiFontId,
  ThaiToken,
} from './types/curriculum';
import { playSentenceAudio, playTone, stopSentenceAudio } from './utils/audio';
import { adaptExerciseForMode } from './utils/exerciseAdapter';
import { shuffleArray } from './utils/shuffle';
import { DEFAULT_APP_STATE, loadAppState, saveAppState } from './utils/storage';

const EMPTY_IDS: string[] = [];

const THAI_FONT_STACKS: Record<ThaiFontId, string> = {
  noto: "'Noto Sans Thai', 'DM Sans', sans-serif",
  sarabun: "'Sarabun', 'DM Sans', sans-serif",
  prompt: "'Prompt', 'DM Sans', sans-serif",
  mali: "'Mali', 'DM Sans', sans-serif",
};

interface RoundState {
  roundKey: string;
  bankTiles: ThaiToken[];
  fixOptions: FixOption[];
  placedIndices: number[];
  selectedChoiceIdx: number | null;
  checked: boolean;
  isCorrect: boolean;
  hintShown: boolean;
}

function makeRoundKey(ex: Exercise | null, sessionSeed: number): string {
  return ex ? `${ex.id}:${ex.mode}:${sessionSeed}` : `none:${sessionSeed}`;
}

function buildRound(ex: Exercise | null, attemptSeed: number, sessionSeed: number): RoundState {
  const roundKey = makeRoundKey(ex, sessionSeed);
  if (!ex) {
    return {
      roundKey,
      bankTiles: [],
      fixOptions: [],
      placedIndices: [],
      selectedChoiceIdx: null,
      checked: false,
      isCorrect: false,
      hintShown: false,
    };
  }

  if (ex.mode === 'tiles') {
    const raw = ex.answer.concat(ex.distractors ?? []);
    return {
      roundKey,
      bankTiles: shuffleArray(raw, `${ex.id}:${attemptSeed}:${sessionSeed}`),
      fixOptions: [],
      placedIndices: [],
      selectedChoiceIdx: null,
      checked: false,
      isCorrect: false,
      hintShown: false,
    };
  }

  if (ex.mode === 'blank') {
    return {
      roundKey,
      bankTiles: shuffleArray(ex.choices, `${ex.id}:blank:${attemptSeed}:${sessionSeed}`),
      fixOptions: [],
      placedIndices: [],
      selectedChoiceIdx: null,
      checked: false,
      isCorrect: false,
      hintShown: false,
    };
  }

  return {
    roundKey,
    bankTiles: [],
    fixOptions: shuffleArray(ex.options, `${ex.id}:fix:${attemptSeed}:${sessionSeed}`),
    placedIndices: [],
    selectedChoiceIdx: null,
    checked: false,
    isCorrect: false,
    hintShown: false,
  };
}

export default function App() {
  const [appState, setAppState] = useState<AppState>(() => loadAppState());
  const [pinnedMistakeId, setPinnedMistakeId] = useState<string | null>(null);

  const activeMissedIds = appState.topicScope === 'mistakes' ? appState.missedIds : EMPTY_IDS;
  const activePinnedMistakeId = appState.topicScope === 'mistakes' ? pinnedMistakeId : null;

  const filteredExercises = useMemo(() => {
    const base = EXERCISES.filter((ex) => {
      if (appState.selectedLevel !== 'all' && ex.level !== appState.selectedLevel) {
        return false;
      }
      if (appState.topicScope === 'mistakes') {
        return activeMissedIds.includes(ex.id) || ex.id === activePinnedMistakeId;
      }
      if (appState.topicScope === 'custom') {
        return appState.selectedTopics.includes(ex.topic);
      }
      return true;
    });

    const adapted = base
      .map((ex) => adaptExerciseForMode(ex, appState.selectedMode, EXERCISES))
      .filter((ex): ex is Exercise => ex !== null);

    const ordered = appState.randomOrder
      ? shuffleArray(
          adapted,
          `deck:${appState.sessionSeed}:${appState.selectedLevel}:${appState.topicScope}:${appState.selectedTopics.join(',')}:${appState.selectedMode}`,
        )
      : adapted;

    if (appState.questionLimit !== 'all') {
      return ordered.slice(0, appState.questionLimit);
    }
    return ordered;
  }, [
    appState.selectedLevel,
    appState.topicScope,
    appState.selectedTopics,
    appState.selectedMode,
    appState.randomOrder,
    appState.questionLimit,
    appState.sessionSeed,
    activeMissedIds,
    activePinnedMistakeId,
  ]);

  const safeIndex =
    filteredExercises.length > 0 &&
    Number.isInteger(appState.currentIndex) &&
    appState.currentIndex >= 0 &&
    appState.currentIndex < filteredExercises.length
      ? appState.currentIndex
      : 0;
  const currentExercise = filteredExercises[safeIndex] ?? null;

  const [roundState, setRoundState] = useState<RoundState>(() =>
    buildRound(currentExercise, appState.attempts, appState.sessionSeed),
  );

  // Sync round synchronously when currentExercise, mode, or sessionSeed changes
  const targetRoundKey = makeRoundKey(currentExercise, appState.sessionSeed);
  if (roundState.roundKey !== targetRoundKey) {
    setRoundState(buildRound(currentExercise, appState.attempts, appState.sessionSeed));
  }

  // Persist appState changes
  useEffect(() => {
    saveAppState(appState);
  }, [appState]);

  const handleSelectLevel = (selectedLevel: LevelId) => {
    stopSentenceAudio();
    setPinnedMistakeId(null);
    setAppState((prev) => ({ ...prev, selectedLevel, currentIndex: 0 }));
  };

  const handleSelectMode = (selectedMode: ModeFilter) => {
    stopSentenceAudio();
    setPinnedMistakeId(null);
    setAppState((prev) => ({ ...prev, selectedMode, currentIndex: 0 }));
  };

  const handleSelectAllTopics = () => {
    stopSentenceAudio();
    setPinnedMistakeId(null);
    setAppState((prev) => ({
      ...prev,
      topicScope: 'all',
      selectedTopics: [],
      currentIndex: 0,
    }));
  };

  const handleSelectMistakes = () => {
    stopSentenceAudio();
    setPinnedMistakeId(null);
    setAppState((prev) => ({
      ...prev,
      topicScope: 'mistakes',
      currentIndex: 0,
    }));
  };

  const handleToggleCoreTopic = (topic: CoreTopicId) => {
    stopSentenceAudio();
    setPinnedMistakeId(null);
    setAppState((prev) => {
      const baseTopics = prev.topicScope === 'custom' ? prev.selectedTopics : [];
      const exists = baseTopics.includes(topic);
      const nextTopics = exists
        ? baseTopics.filter((t) => t !== topic)
        : [...baseTopics, topic];

      if (nextTopics.length === 0) {
        return {
          ...prev,
          topicScope: 'all',
          selectedTopics: [],
          currentIndex: 0,
        };
      }

      return {
        ...prev,
        topicScope: 'custom',
        selectedTopics: nextTopics,
        currentIndex: 0,
      };
    });
  };

  const handleToggleRandomOrder = (randomOrder: boolean) => {
    stopSentenceAudio();
    setPinnedMistakeId(null);
    setAppState((prev) => ({
      ...prev,
      randomOrder,
      sessionSeed: randomOrder ? prev.sessionSeed + 1 : prev.sessionSeed,
      currentIndex: 0,
    }));
  };

  const handleChangeQuestionLimit = (questionLimit: QuestionLimit) => {
    stopSentenceAudio();
    setPinnedMistakeId(null);
    setAppState((prev) => ({ ...prev, questionLimit, currentIndex: 0 }));
  };

  const handleReshuffle = () => {
    stopSentenceAudio();
    setPinnedMistakeId(null);
    playTone('tap', appState.soundOn);
    setAppState((prev) => ({
      ...prev,
      sessionSeed: prev.sessionSeed + 1,
      currentIndex: 0,
    }));
  };

  const handleResetFilters = () => {
    stopSentenceAudio();
    setPinnedMistakeId(null);
    setAppState((prev) => ({
      ...prev,
      selectedLevel: 'all',
      topicScope: 'all',
      selectedTopics: [],
      selectedMode: 'all',
      questionLimit: 'all',
      currentIndex: 0,
    }));
  };

  const handleTogglePhonetics = () => {
    setAppState((prev) => ({ ...prev, showPhonetics: !prev.showPhonetics }));
  };

  const handleChangeThaiFont = (thaiFont: ThaiFontId) => {
    setAppState((prev) => ({ ...prev, thaiFont }));
  };

  const handleToggleSound = () => {
    setAppState((prev) => {
      const nextSound = !prev.soundOn;
      if (nextSound) {
        playTone('tap', true);
      } else {
        stopSentenceAudio();
      }
      return { ...prev, soundOn: nextSound };
    });
  };

  const handleToggleFormula = () => {
    setAppState((prev) => ({ ...prev, showFormula: !prev.showFormula }));
  };

  const handlePlaceTile = (bankIdx: number) => {
    if (roundState.checked || roundState.placedIndices.includes(bankIdx)) return;
    playTone('tap', appState.soundOn);
    setRoundState((prev) => ({
      ...prev,
      placedIndices: [...prev.placedIndices, bankIdx],
    }));
  };

  const handleRemoveTile = (slotPos: number) => {
    if (roundState.checked) return;
    playTone('tap', appState.soundOn);
    setRoundState((prev) => ({
      ...prev,
      placedIndices: prev.placedIndices.filter((_, i) => i !== slotPos),
    }));
  };

  const handleSelectChoice = (idx: number) => {
    if (roundState.checked) return;
    playTone('tap', appState.soundOn);
    setRoundState((prev) => ({ ...prev, selectedChoiceIdx: idx }));
  };

  const handleShowHint = () => {
    if (roundState.checked) return;
    playTone('tap', appState.soundOn);
    setRoundState((prev) => ({ ...prev, hintShown: true }));
  };

  const handleClear = () => {
    if (roundState.checked) return;
    playTone('tap', appState.soundOn);
    setRoundState((prev) => ({
      ...prev,
      placedIndices: [],
      selectedChoiceIdx: null,
    }));
  };

  const handleCheck = () => {
    if (roundState.checked || !currentExercise) return;

    let correct = false;
    if (currentExercise.mode === 'tiles') {
      if (roundState.placedIndices.length === 0) return;
      const userSeq = roundState.placedIndices.map((i) => roundState.bankTiles[i].th);
      const targetSeq = currentExercise.answer.map((t) => t.th);
      correct =
        userSeq.length === targetSeq.length &&
        userSeq.every((val, idx) => val === targetSeq[idx]);
    } else if (currentExercise.mode === 'blank') {
      if (roundState.selectedChoiceIdx === null) return;
      const chosen = roundState.bankTiles[roundState.selectedChoiceIdx];
      correct = Boolean(chosen && chosen.th === currentExercise.correctChoice.th);
    } else {
      if (roundState.selectedChoiceIdx === null) return;
      const chosenOpt = roundState.fixOptions[roundState.selectedChoiceIdx];
      correct = Boolean(chosenOpt && chosenOpt.isCorrect);
    }

    setRoundState((prev) => ({ ...prev, checked: true, isCorrect: correct }));
    playTone(correct ? 'correct' : 'wrong', appState.soundOn);
    if (correct && appState.soundOn) {
      playSentenceAudio(currentExercise.id);
    }
    if (correct && appState.topicScope === 'mistakes') {
      setPinnedMistakeId(currentExercise.id);
    }

    setAppState((prev) => {
      const nextStreak = correct ? prev.streak + 1 : 0;
      const nextBest = Math.max(prev.bestStreak, nextStreak);
      const solvedIds =
        correct && !prev.solvedIds.includes(currentExercise.id)
          ? [...prev.solvedIds, currentExercise.id]
          : prev.solvedIds;
      const missedIds = correct
        ? prev.missedIds.filter((id) => id !== currentExercise.id)
        : prev.missedIds.includes(currentExercise.id)
          ? prev.missedIds
          : [...prev.missedIds, currentExercise.id];

      return {
        ...prev,
        attempts: prev.attempts + 1,
        correctCount: prev.correctCount + (correct ? 1 : 0),
        streak: nextStreak,
        bestStreak: nextBest,
        solvedIds,
        missedIds,
      };
    });
  };

  const handleRetry = () => {
    stopSentenceAudio();
    setPinnedMistakeId(null);
    setRoundState(buildRound(currentExercise, appState.attempts, appState.sessionSeed));
  };

  const handleNext = () => {
    stopSentenceAudio();
    if (filteredExercises.length === 0) return;
    if (pinnedMistakeId !== null) {
      const nextList = filteredExercises.filter((ex) => ex.id !== pinnedMistakeId);
      const nextIdx = nextList.length > 0 ? safeIndex % nextList.length : 0;
      setPinnedMistakeId(null);
      setAppState((prev) => ({ ...prev, currentIndex: nextIdx }));
      setRoundState(buildRound(nextList[nextIdx] ?? null, appState.attempts, appState.sessionSeed));
      return;
    }
    if (appState.randomOrder && safeIndex + 1 >= filteredExercises.length) {
      setAppState((prev) => ({
        ...prev,
        currentIndex: 0,
        sessionSeed: prev.sessionSeed + 1,
      }));
      return;
    }
    const nextIdx = (safeIndex + 1) % filteredExercises.length;
    setAppState((prev) => ({ ...prev, currentIndex: nextIdx }));
    setRoundState(buildRound(filteredExercises[nextIdx], appState.attempts, appState.sessionSeed));
  };

  const handleSkip = () => {
    stopSentenceAudio();
    playTone('tap', appState.soundOn);
    handleNext();
  };

  const handleResetProgress = () => {
    stopSentenceAudio();
    setPinnedMistakeId(null);
    setAppState((prev) => ({
      ...DEFAULT_APP_STATE,
      showPhonetics: prev.showPhonetics,
      showFormula: prev.showFormula,
      soundOn: prev.soundOn,
      thaiFont: prev.thaiFont,
    }));
  };

  return (
    <div
      className={`page-grid${appState.showPhonetics ? '' : ' phonetics-hidden'}`}
      style={{
        '--font-thai': THAI_FONT_STACKS[appState.thaiFont] ?? THAI_FONT_STACKS.noto,
      } as CSSProperties}
    >
      <HeaderStats
        streak={appState.streak}
        solvedCount={appState.solvedIds.length}
        totalCount={EXERCISES.length}
        attempts={appState.attempts}
        correctCount={appState.correctCount}
        showPhonetics={appState.showPhonetics}
        soundOn={appState.soundOn}
        thaiFont={appState.thaiFont}
        onTogglePhonetics={handleTogglePhonetics}
        onToggleSound={handleToggleSound}
        onChangeThaiFont={handleChangeThaiFont}
      />

      <FilterBar
        selectedLevel={appState.selectedLevel}
        selectedMode={appState.selectedMode}
        topicScope={appState.topicScope}
        selectedTopics={appState.selectedTopics}
        randomOrder={appState.randomOrder}
        questionLimit={appState.questionLimit}
        exercises={EXERCISES}
        solvedIds={appState.solvedIds}
        missedIds={appState.missedIds}
        onSelectLevel={handleSelectLevel}
        onSelectMode={handleSelectMode}
        onSelectAllTopics={handleSelectAllTopics}
        onSelectMistakes={handleSelectMistakes}
        onToggleCoreTopic={handleToggleCoreTopic}
        onToggleRandomOrder={handleToggleRandomOrder}
        onChangeQuestionLimit={handleChangeQuestionLimit}
        onReshuffle={handleReshuffle}
      />

      <main className="main-layout">
        <Workspace
          exercise={currentExercise}
          currentIndex={safeIndex}
          totalInDeck={filteredExercises.length}
          topicScope={appState.topicScope}
          isSolved={Boolean(currentExercise && appState.solvedIds.includes(currentExercise.id))}
          bankTiles={roundState.bankTiles}
          fixOptions={roundState.fixOptions}
          placedIndices={roundState.placedIndices}
          selectedChoiceIdx={roundState.selectedChoiceIdx}
          checked={roundState.checked}
          isCorrect={roundState.isCorrect}
          hintShown={roundState.hintShown}
          onPlaceTile={handlePlaceTile}
          onRemoveTile={handleRemoveTile}
          onSelectChoice={handleSelectChoice}
          onShowHint={handleShowHint}
          onClear={handleClear}
          onSkip={handleSkip}
          onCheck={handleCheck}
          onRetry={handleRetry}
          onNext={handleNext}
          onResetFilters={handleResetFilters}
        />

        <Sidebar
          currentExercise={currentExercise}
          topicScope={appState.topicScope}
          selectedTopics={appState.selectedTopics}
          showFormula={appState.showFormula}
          exercises={EXERCISES}
          solvedIds={appState.solvedIds}
          onToggleFormula={handleToggleFormula}
          onResetProgress={handleResetProgress}
        />
      </main>

      <footer className="source-footer">
        Grounded in TSL School Chiang Mai Speaking &amp; Listening Books 1–3 and the standardized
        phonetic system from Phonetic Flashcard Setup.
      </footer>
    </div>
  );
}
