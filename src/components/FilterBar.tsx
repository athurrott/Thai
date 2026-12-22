import { Shuffle } from 'lucide-react';
import { TOPICS } from '../data/topics';
import type {
  CoreTopicId,
  Exercise,
  LevelId,
  ModeFilter,
  QuestionLimit,
  TopicScope,
} from '../types/curriculum';

interface FilterBarProps {
  selectedLevel: LevelId;
  selectedMode: ModeFilter;
  topicScope: TopicScope;
  selectedTopics: CoreTopicId[];
  randomOrder: boolean;
  questionLimit: QuestionLimit;
  exercises: Exercise[];
  solvedIds: string[];
  missedIds: string[];
  onSelectLevel: (lvl: LevelId) => void;
  onSelectMode: (mode: ModeFilter) => void;
  onSelectAllTopics: () => void;
  onSelectMistakes: () => void;
  onToggleCoreTopic: (topic: CoreTopicId) => void;
  onToggleRandomOrder: (random: boolean) => void;
  onChangeQuestionLimit: (limit: QuestionLimit) => void;
  onReshuffle: () => void;
}

const LEVELS: { id: LevelId; label: string }[] = [
  { id: 'all', label: 'All Levels' },
  { id: '1', label: 'Thai 1' },
  { id: '2', label: 'Thai 2' },
  { id: '3', label: 'Thai 3' },
];

const MODES: { id: ModeFilter; label: string }[] = [
  { id: 'all', label: 'Mixed' },
  { id: 'tiles', label: 'Word Tiles' },
  { id: 'blank', label: 'Fill-in-Blank' },
  { id: 'fix', label: 'Spot & Fix' },
];

const LIMITS: { id: QuestionLimit; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 10, label: '10' },
  { id: 20, label: '20' },
  { id: 30, label: '30' },
];

export function FilterBar({
  selectedLevel,
  selectedMode,
  topicScope,
  selectedTopics,
  randomOrder,
  questionLimit,
  exercises,
  solvedIds,
  missedIds,
  onSelectLevel,
  onSelectMode,
  onSelectAllTopics,
  onSelectMistakes,
  onToggleCoreTopic,
  onToggleRandomOrder,
  onChangeQuestionLimit,
  onReshuffle,
}: FilterBarProps) {
  return (
    <section className="card filter-card" aria-label="Curriculum and session filters">
      <div className="filter-row">
        <div className="control-group">
          <span className="group-label" id="level-filter-label">
            Level
          </span>
          <div className="segmented" role="group" aria-labelledby="level-filter-label">
            {LEVELS.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                className={`seg-btn${selectedLevel === lvl.id ? ' active' : ''}`}
                aria-pressed={selectedLevel === lvl.id}
                onClick={() => onSelectLevel(lvl.id)}
              >
                {lvl.label}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <span className="group-label" id="mode-filter-label">
            Exercise Type
          </span>
          <div className="segmented" role="group" aria-labelledby="mode-filter-label">
            {MODES.map((m) => (
              <button
                key={m.id}
                type="button"
                className={`seg-btn${selectedMode === m.id ? ' active' : ''}`}
                aria-pressed={selectedMode === m.id}
                onClick={() => onSelectMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <span className="group-label" id="limit-filter-label">
            Questions
          </span>
          <div className="segmented" role="group" aria-labelledby="limit-filter-label">
            {LIMITS.map((lim) => (
              <button
                key={String(lim.id)}
                type="button"
                className={`seg-btn${questionLimit === lim.id ? ' active' : ''}`}
                aria-pressed={questionLimit === lim.id}
                onClick={() => onChangeQuestionLimit(lim.id)}
              >
                {lim.label}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <span className="group-label" id="order-filter-label">
            Order
          </span>
          <div className="order-controls">
            <div className="segmented" role="group" aria-labelledby="order-filter-label">
              <button
                type="button"
                className={`seg-btn${!randomOrder ? ' active' : ''}`}
                aria-pressed={!randomOrder}
                onClick={() => onToggleRandomOrder(false)}
              >
                In Order
              </button>
              <button
                type="button"
                className={`seg-btn${randomOrder ? ' active' : ''}`}
                aria-pressed={randomOrder}
                onClick={() => onToggleRandomOrder(true)}
              >
                Random
              </button>
            </div>
            {randomOrder && (
              <button
                type="button"
                className="btn btn-quiet"
                style={{ padding: '6px 12px', minHeight: '36px', fontSize: '0.8125rem' }}
                onClick={onReshuffle}
                title="Generate a new random set of questions"
              >
                <Shuffle className="icon-sm" aria-hidden="true" />
                <span>Reshuffle</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="control-group">
        <span className="group-label" id="topic-filter-label">
          Grammar Focus (tap multiple topics to combine)
        </span>
        <div className="topic-chips" role="group" aria-labelledby="topic-filter-label">
          {(() => {
            const eligibleExercises = exercises.filter(
              (ex) =>
                (selectedLevel === 'all' || ex.level === selectedLevel) &&
                (selectedMode !== 'fix' || ex.mode === 'fix'),
            );

            return TOPICS.map((t) => {
              let countText = '';
              let isActive = false;
              let isDisabled = false;

              if (t.id === 'mistakes') {
                const mistakeCount = eligibleExercises.filter((ex) =>
                  missedIds.includes(ex.id),
                ).length;
                countText = String(mistakeCount);
                isActive = topicScope === 'mistakes';
              } else if (t.id === 'all') {
                const solvedInEligible = eligibleExercises.filter((ex) =>
                  solvedIds.includes(ex.id),
                ).length;
                countText = `${solvedInEligible}/${eligibleExercises.length}`;
                isActive = topicScope === 'all';
              } else {
                const inTopic = eligibleExercises.filter((ex) => ex.topic === t.id);
                const solvedInTopic = inTopic.filter((ex) => solvedIds.includes(ex.id));
                countText = `${solvedInTopic.length}/${inTopic.length}`;
                isActive = topicScope === 'custom' && selectedTopics.includes(t.id);
                isDisabled = inTopic.length === 0 && !isActive;
              }

              const handleClick = () => {
                if (t.id === 'all') {
                  onSelectAllTopics();
                } else if (t.id === 'mistakes') {
                  onSelectMistakes();
                } else {
                  onToggleCoreTopic(t.id);
                }
              };

              return (
                <button
                  key={t.id}
                  type="button"
                  className={`chip${isActive ? ' active' : ''}`}
                  aria-pressed={isActive}
                  disabled={isDisabled}
                  onClick={handleClick}
                >
                  <span>{t.label}</span>
                  <span className="chip-count">{countText}</span>
                </button>
              );
            });
          })()}
        </div>
      </div>
    </section>
  );
}
