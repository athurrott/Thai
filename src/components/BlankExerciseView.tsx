import type { BlankExercise, ThaiToken } from '../types/curriculum';

interface BlankExerciseViewProps {
  exercise: BlankExercise;
  choices: ThaiToken[];
  selectedChoiceIdx: number | null;
  checked: boolean;
  isCorrect: boolean;
  onSelectChoice: (idx: number) => void;
}

export function BlankExerciseView({
  exercise,
  choices,
  selectedChoiceIdx,
  checked,
  isCorrect,
  onSelectChoice,
}: BlankExerciseViewProps) {
  let slotClass = 'blank-slot';
  const picked = selectedChoiceIdx !== null ? choices[selectedChoiceIdx] : null;
  if (picked) slotClass += ' filled';
  if (checked) slotClass += isCorrect ? ' state-correct' : ' state-wrong';

  return (
    <>
      <div className="answer-tray-wrap">
        <span className="tray-label">Complete the Thai Sentence</span>
        <div className="blank-sentence-box">
          {exercise.sentenceBefore.map((seg, i) => (
            <span key={`b-${i}`} className="blank-chunk">
              <span className="thai-text">{seg.th}</span>
              <span className="phonetic-text">{seg.ph}</span>
            </span>
          ))}

          <div className={slotClass}>
            {picked ? (
              <>
                <span className="thai-text">{picked.th}</span>
                <span className="phonetic-text">{picked.ph}</span>
              </>
            ) : (
              <span>[ ? ]</span>
            )}
          </div>

          {exercise.sentenceAfter.map((seg, i) => (
            <span key={`a-${i}`} className="blank-chunk">
              <span className="thai-text">{seg.th}</span>
              <span className="phonetic-text">{seg.ph}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="answer-tray-wrap">
        <span className="tray-label">Choose the Missing Word</span>
        <div className="choice-grid">
          {choices.map((ch, idx) => {
            let cls = 'choice-btn';
            if (checked) {
              if (ch.th === exercise.correctChoice.th) {
                cls += ' correct-reveal';
              } else if (idx === selectedChoiceIdx && !isCorrect) {
                cls += ' wrong-reveal';
              }
            } else if (idx === selectedChoiceIdx) {
              cls += ' selected';
            }

            return (
              <button
                key={idx}
                type="button"
                className={cls}
                disabled={checked}
                onClick={() => onSelectChoice(idx)}
              >
                <span className="thai-text">{ch.th}</span>
                <span className="phonetic-text">{ch.ph}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}
