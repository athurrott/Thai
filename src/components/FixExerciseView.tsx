import type { FixExercise, FixOption } from '../types/curriculum';

interface FixExerciseViewProps {
  exercise: FixExercise;
  options: FixOption[];
  selectedOptionIdx: number | null;
  checked: boolean;
  isCorrect: boolean;
  onSelectOption: (idx: number) => void;
}

export function FixExerciseView({
  exercise,
  options,
  selectedOptionIdx,
  checked,
  isCorrect,
  onSelectOption,
}: FixExerciseViewProps) {
  return (
    <>
      <div className="answer-tray-wrap">
        <span className="tray-label">Sentence With a Grammar / Word-Order Bug</span>
        <div className="buggy-sentence-box">
          <div className="buggy-tokens">
            {exercise.buggySentence.map((seg, i) => (
              <span key={i} className="blank-chunk">
                <span className="thai-text">{seg.th}</span>
                <span className="phonetic-text">{seg.ph}</span>
              </span>
            ))}
          </div>
          <p className="buggy-note">{exercise.buggyNote}</p>
        </div>
      </div>

      <div className="answer-tray-wrap">
        <span className="tray-label">Pick the Natural Thai Correction</span>
        <div className="fix-options-list">
          {options.map((opt, idx) => {
            let cls = 'fix-option-btn';
            if (checked) {
              if (opt.isCorrect) {
                cls += ' correct-reveal';
              } else if (idx === selectedOptionIdx && !isCorrect) {
                cls += ' wrong-reveal';
              }
            } else if (idx === selectedOptionIdx) {
              cls += ' selected';
            }

            return (
              <button
                key={idx}
                type="button"
                className={cls}
                disabled={checked}
                onClick={() => onSelectOption(idx)}
              >
                <span className="thai-text">
                  {opt.tokens.map((t) => t.th).join(' ')}
                </span>
                <span className="phonetic-text">
                  {opt.tokens.map((t) => t.ph).join(' ')}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
