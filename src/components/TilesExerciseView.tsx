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

  const firstMismatchPos = placedIndices.findIndex(
    (bankIdx, slotPos) => bankTiles[bankIdx]?.th !== exercise.answer[slotPos]?.th,
  );
  const prefixMatches = firstMismatchPos === -1;

  let hintBankIdx: number | null = null;
  if (hintShown && !checked && prefixMatches && placedIndices.length < exercise.answer.length) {
    const expectedTh = exercise.answer[placedIndices.length].th;
    const matchIdx = bankTiles.findIndex(
      (tile, idx) => !placedIndices.includes(idx) && tile.th === expectedTh,
    );
    if (matchIdx !== -1) hintBankIdx = matchIdx;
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
              const mismatchClass =
                hintShown && !checked && slotPos === firstMismatchPos ? ' hint-mismatch' : '';
              return (
                <button
                  key={`${slotPos}-${bankIdx}`}
                  type="button"
                  className={`word-tile placed${mismatchClass}`}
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
            const glowClass = bankIdx === hintBankIdx ? ' hint-glow' : '';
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
