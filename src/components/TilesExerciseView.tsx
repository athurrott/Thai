import type { ThaiToken, TilesExercise } from '../types/curriculum';

interface TilesExerciseViewProps {
  exercise: TilesExercise;
  bankTiles: ThaiToken[];
  placedIndices: number[];
  checked: boolean;
  isCorrect: boolean;
  hintShown: boolean;
  onPlaceTile: (bankIdx: number) => void;
  onRemoveTile: (slotPos: number) => void;
}

export function TilesExerciseView({
  exercise,
  bankTiles,
  placedIndices,
  checked,
  isCorrect,
  hintShown,
  onPlaceTile,
  onRemoveTile,
}: TilesExerciseViewProps) {
  const trayStateClass = checked
    ? isCorrect
      ? ' state-correct'
      : ' state-wrong'
    : placedIndices.length > 0
      ? ' has-tiles'
      : '';

  let nextExpectedTh: string | null = null;
  if (hintShown && !checked && placedIndices.length < exercise.answer.length) {
    nextExpectedTh = exercise.answer[placedIndices.length].th;
  }

  return (
    <>
      <div className="answer-tray-wrap">
        <span className="tray-label">Your Thai Sentence</span>
        <div className={`answer-tray${trayStateClass}`}>
          {placedIndices.length === 0 ? (
            <span className="tray-placeholder">
              Tap Thai word tiles below in the correct order…
            </span>
          ) : (
            placedIndices.map((bankIdx, slotPos) => {
              const tile = bankTiles[bankIdx];
              return (
                <button
                  key={`${slotPos}-${bankIdx}`}
                  type="button"
                  className="word-tile placed"
                  disabled={checked}
                  onClick={() => onRemoveTile(slotPos)}
                >
                  <span className="thai-text">{tile.th}</span>
                  <span className="phonetic-text">{tile.ph}</span>
                </button>
              );
            })
          )}
        </div>
      </div>

      <div className="answer-tray-wrap">
        <span className="tray-label">Word Bank (includes grammar distractors)</span>
        <div className="word-bank">
          {bankTiles.map((tile, bankIdx) => {
            const isUsed = placedIndices.includes(bankIdx);
            if (isUsed) {
              return (
                <button
                  key={bankIdx}
                  type="button"
                  className="word-tile ghost"
                  disabled
                  aria-hidden="true"
                >
                  <span className="thai-text">{tile.th}</span>
                  <span className="phonetic-text">{tile.ph}</span>
                </button>
              );
            }
            const glowClass = nextExpectedTh && tile.th === nextExpectedTh ? ' hint-glow' : '';
            return (
              <button
                key={bankIdx}
                type="button"
                className={`word-tile${glowClass}`}
                disabled={checked}
                onClick={() => onPlaceTile(bankIdx)}
              >
                <span className="thai-text">{tile.th}</span>
                <span className="phonetic-text">{tile.ph}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
