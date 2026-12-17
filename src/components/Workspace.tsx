import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  MessageCircle,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { TOPICS } from '../data/topics';
import type {
  Exercise,
  FixOption,
  ThaiToken,
  TopicScope,
} from '../types/curriculum';
import { playSentenceAudio } from '../utils/audio';
import { BlankExerciseView } from './BlankExerciseView';
import { FixExerciseView } from './FixExerciseView';
import { TilesExerciseView } from './TilesExerciseView';

interface WorkspaceProps {
  exercise: Exercise | null;
  currentIndex: number;
  totalInDeck: number;
  topicScope: TopicScope;
  isSolved: boolean;
  bankTiles: ThaiToken[];
  fixOptions: FixOption[];
  placedIndices: number[];
  selectedChoiceIdx: number | null;
  checked: boolean;
  isCorrect: boolean;
  hintShown: boolean;
  onPlaceTile: (bankIdx: number) => void;
  onRemoveTile: (slotPos: number) => void;
  onSelectChoice: (idx: number) => void;
  onShowHint: () => void;
  onClear: () => void;
  onSkip: () => void;
  onCheck: () => void;
  onRetry: () => void;
  onNext: () => void;
  onResetFilters: () => void;
}

const MODE_LABELS: Record<Exercise['mode'], string> = {
  tiles: 'Tap Word Tiles',
  blank: 'Fill-in-the-Blank',
  fix: 'Spot & Fix',
};

function getFullSolution(ex: Exercise): { thai: string; phonetic: string } {
  if (ex.mode === 'tiles') {
    return {
      thai: ex.answer.map((t) => t.th).join(' '),
      phonetic: ex.answer.map((t) => t.ph).join(' '),
    };
  }
  if (ex.mode === 'blank') {
    const allParts = [...ex.sentenceBefore, ex.correctChoice, ...ex.sentenceAfter];
    return {
      thai: allParts.map((t) => t.th).join(' '),
      phonetic: allParts.map((t) => t.ph).join(' '),
    };
  }
  const correctOpt = ex.options.find((o) => o.isCorrect) || ex.options[0];
  return {
    thai: correctOpt.tokens.map((t) => t.th).join(' '),
    phonetic: correctOpt.tokens.map((t) => t.ph).join(' '),
  };
}

export function Workspace({
  exercise,
  currentIndex,
  totalInDeck,
  topicScope,
  isSolved,
  bankTiles,
  fixOptions,
  placedIndices,
  selectedChoiceIdx,
  checked,
  isCorrect,
  hintShown,
  onPlaceTile,
  onRemoveTile,
  onSelectChoice,
  onShowHint,
  onClear,
  onSkip,
  onCheck,
  onRetry,
  onNext,
  onResetFilters,
}: WorkspaceProps) {
  if (!exercise) {
    const isMistakeEmpty = topicScope === 'mistakes';
    return (
      <section className="card card-lg workspace-card" aria-live="polite">
        <div className="empty-state">
          <div className="badge badge-bubblegum">
            {isMistakeEmpty ? 'All Clear' : 'No Matching Prompts'}
          </div>
          <h2 className="prompt-text">
            {isMistakeEmpty
              ? 'No missed sentences to review!'
              : 'No prompts match these combined filters.'}
          </h2>
          <p className="subtitle">
            {isMistakeEmpty
              ? 'Every prompt you miss gets saved here for targeted retry. Switch back to All Topics to keep practicing.'
              : 'Try switching Level or Exercise Type back to All to see available Thai 1–3 prompts.'}
          </p>
          <button type="button" className="btn btn-primary" onClick={onResetFilters}>
            Show All Prompts
          </button>
        </div>
      </section>
    );
  }

  const topicMeta = TOPICS.find((t) => t.id === exercise.topic) || {
    label: exercise.topic,
  };
  const deckPct = Math.round(((currentIndex + 1) / totalInDeck) * 100);
  const canCheck =
    exercise.mode === 'tiles' ? placedIndices.length > 0 : selectedChoiceIdx !== null;
  const solution = getFullSolution(exercise);

  return (
    <section className="card card-lg workspace-card" aria-live="polite">
      <div className="deck-meta">
        <div className="deck-badges">
          <div className="badge-group">
            <span className="badge badge-bubblegum">{exercise.bookRef}</span>
            <span className="badge badge-grape">{topicMeta.label}</span>
            <span className="badge badge-sky">{MODE_LABELS[exercise.mode]}</span>
            {isSolved && <span className="badge badge-bubblegum">Mastered</span>}
          </div>
          <span className="stat-label">
            Prompt {currentIndex + 1} of {totalInDeck}
          </span>
        </div>
        <div className="progress-track" aria-label="Deck position">
          <div className="progress-fill" style={{ width: `${deckPct}%` }} />
        </div>
      </div>

      <div className="prompt-section">
        <span className="prompt-kicker">
          {exercise.mode === 'fix' ? 'Fix the Thai sentence for' : 'Translate into Thai'}
        </span>
        <h2 className="prompt-text">“{exercise.english}”</h2>
        <div className="speaker-note">
          <MessageCircle className="icon-sm" aria-hidden="true" />
          <span>Context: {exercise.speaker}</span>
        </div>
      </div>

      {exercise.mode === 'tiles' && (
        <TilesExerciseView
          exercise={exercise}
          bankTiles={bankTiles}
          placedIndices={placedIndices}
          checked={checked}
          isCorrect={isCorrect}
          hintShown={hintShown}
          onPlaceTile={onPlaceTile}
          onRemoveTile={onRemoveTile}
        />
      )}

      {exercise.mode === 'blank' && (
        <BlankExerciseView
          exercise={exercise}
          choices={bankTiles}
          selectedChoiceIdx={selectedChoiceIdx}
          checked={checked}
          isCorrect={isCorrect}
          onSelectChoice={onSelectChoice}
        />
      )}

      {exercise.mode === 'fix' && (
        <FixExerciseView
          exercise={exercise}
          options={fixOptions}
          selectedOptionIdx={selectedChoiceIdx}
          checked={checked}
          isCorrect={isCorrect}
          onSelectOption={onSelectChoice}
        />
      )}

      <div className={`hint-box${hintShown ? ' visible' : ''}`}>
        <strong>Hint:</strong> {exercise.hint}
      </div>

      <div className="action-row">
        <div className="action-left">
          <button
            type="button"
            className="btn btn-outline"
            disabled={checked}
            onClick={onShowHint}
          >
            <Lightbulb className="icon-sm" aria-hidden="true" />
            <span>Hint</span>
          </button>
          <button
            type="button"
            className="btn btn-quiet"
            disabled={checked}
            onClick={onClear}
          >
            <RotateCcw className="icon-sm" aria-hidden="true" />
            <span>Clear</span>
          </button>
          <button type="button" className="btn btn-quiet" onClick={onSkip}>
            Skip
          </button>
        </div>
        <div className="action-right">
          {checked && !isCorrect && (
            <button type="button" className="btn btn-secondary" onClick={onRetry}>
              Try Again
            </button>
          )}
          {checked ? (
            <button type="button" className="btn btn-primary" onClick={onNext}>
              <span>Next Prompt</span>
              <ArrowRight className="icon-sm" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              disabled={!canCheck}
              onClick={onCheck}
            >
              <span>Check Answer</span>
            </button>
          )}
        </div>
      </div>

      <div
        className={`feedback-banner${
          checked ? (isCorrect ? ' visible is-correct' : ' visible is-wrong') : ''
        }`}
      >
        <div className="feedback-title">
          {isCorrect ? (
            <CheckCircle2 className="icon-sm" aria-hidden="true" />
          ) : (
            <AlertCircle className="icon-sm" aria-hidden="true" />
          )}
          <span>
            {isCorrect
              ? 'Nice work — exact Thai word order!'
              : 'Not quite — compare with the TSL solution:'}
          </span>
        </div>
        <div className="solution-row">
          <div className="solution-readout">
            <div className="thai-text">{solution.thai}</div>
            <div className="phonetic-text">{solution.phonetic}</div>
          </div>
          <button
            type="button"
            className="btn btn-outline listen-btn"
            onClick={() => playSentenceAudio(exercise.id)}
            title="Listen to Thai pronunciation"
          >
            <Volume2 className="icon-sm" aria-hidden="true" />
            <span>Listen</span>
          </button>
        </div>
        <p className="grammar-explain">{exercise.explanation}</p>
      </div>
    </section>
  );
}
