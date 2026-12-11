import { useEffect, useState } from 'react';
import { PHONETIC_LEGEND, TOPIC_GUIDES, TOPICS } from '../data/topics';
import type { CoreTopicId, Exercise, TopicScope } from '../types/curriculum';

interface SidebarProps {
  currentExercise: Exercise | null;
  topicScope: TopicScope;
  selectedTopics: CoreTopicId[];
  showFormula: boolean;
  exercises: Exercise[];
  solvedIds: string[];
  onToggleFormula: () => void;
  onResetProgress: () => void;
}

export function Sidebar({
  currentExercise,
  topicScope,
  selectedTopics,
  showFormula,
  exercises,
  solvedIds,
  onToggleFormula,
  onResetProgress,
}: SidebarProps) {
  const [resetArmed, setResetArmed] = useState(false);

  useEffect(() => {
    if (!resetArmed) return;
    const timer = window.setTimeout(() => setResetArmed(false), 3500);
    return () => window.clearTimeout(timer);
  }, [resetArmed]);

  const topicKey: CoreTopicId = currentExercise
    ? currentExercise.topic
    : topicScope === 'custom' && selectedTopics.length > 0
      ? selectedTopics[0]
      : 'possessive';

  const guide = TOPIC_GUIDES[topicKey] || TOPIC_GUIDES.possessive;
  const coreTopics = TOPICS.filter((t) => t.id !== 'all' && t.id !== 'mistakes');

  const handleResetClick = () => {
    if (!resetArmed) {
      setResetArmed(true);
      return;
    }
    setResetArmed(false);
    onResetProgress();
  };

  return (
    <aside className="sidebar-stack" aria-label="Grammar spotlight and progress">
      <div className="card sky-shadow">
        <div className="sidebar-head">
          <h2 className="section-title">Grammar Spotlight</h2>
          <button
            type="button"
            className="btn btn-quiet"
            style={{ padding: '4px 12px', minHeight: '36px', fontSize: '0.8125rem' }}
            onClick={onToggleFormula}
          >
            {showFormula ? 'Hide' : 'Show'}
          </button>
        </div>
        {showFormula ? (
          <div className="formula-pill">
            <div className="badge badge-grape" style={{ justifySelf: 'start' }}>
              {guide.title}
            </div>
            <div className="formula-pattern">{guide.pattern}</div>
            <div className="formula-example">
              <span className="thai-text" style={{ fontSize: '1.05rem' }}>
                {guide.exampleThai}
              </span>
              <div className="phonetic-text">{guide.examplePhonetic}</div>
              <div style={{ color: 'var(--on-surface-variant)', marginTop: '2px' }}>
                {guide.exampleEnglish}
              </div>
            </div>
            <p className="formula-tip">{guide.tip}</p>
          </div>
        ) : (
          <p className="formula-tip">
            Formula peek hidden for self-testing. Click Show to review the word-order rule.
          </p>
        )}
      </div>

      <div className="card grape-shadow">
        <div className="sidebar-head">
          <h2 className="section-title">Topic Mastery</h2>
          <button
            type="button"
            className="btn btn-quiet"
            style={{ padding: '4px 12px', minHeight: '36px', fontSize: '0.8125rem' }}
            onClick={handleResetClick}
          >
            {resetArmed ? 'Click again to reset' : 'Reset'}
          </button>
        </div>
        <div className="mastery-list">
          {coreTopics.map((t) => {
            const items = exercises.filter((ex) => ex.topic === t.id);
            const solved = items.filter((ex) => solvedIds.includes(ex.id)).length;
            const pct = items.length > 0 ? Math.round((solved / items.length) * 100) : 0;
            return (
              <div key={t.id} className="mastery-item">
                <div className="mastery-row">
                  <span>{t.label}</span>
                  <span className="mastery-count">
                    {solved}/{items.length} ({pct}%)
                  </span>
                </div>
                <div className="mastery-track">
                  <div className="mastery-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="card">
        <div className="sidebar-head">
          <h2 className="section-title">Phonetic System Key</h2>
        </div>
        <p className="formula-tip" style={{ marginBottom: 'var(--space-sm)' }}>
          Standardized IPA &amp; tone marks from your flashcard deck:
        </p>
        <div className="phonetic-legend">
          {PHONETIC_LEGEND.map((item) => (
            <div key={item.ipa} className="legend-item">
              <span className="legend-ipa">{item.ipa}</span> — {item.desc}
              {item.example && <em>{item.example}</em>}
              {item.suffix || ''}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
