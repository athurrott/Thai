import { CheckCircle2, Eye, Flame, Type, Volume2 } from 'lucide-react';
import type { ThaiFontId } from '../types/curriculum';

interface HeaderStatsProps {
  streak: number;
  solvedCount: number;
  totalCount: number;
  attempts: number;
  correctCount: number;
  showPhonetics: boolean;
  soundOn: boolean;
  thaiFont: ThaiFontId;
  onTogglePhonetics: () => void;
  onToggleSound: () => void;
  onChangeThaiFont: (font: ThaiFontId) => void;
}

const THAI_FONT_OPTIONS: { id: ThaiFontId; label: string }[] = [
  { id: 'noto', label: 'Noto Sans Thai' },
  { id: 'sarabun', label: 'Sarabun (Looped)' },
  { id: 'prompt', label: 'Prompt (Modern)' },
  { id: 'mali', label: 'Mali (Handwritten)' },
];

export function HeaderStats({
  streak,
  solvedCount,
  totalCount,
  attempts,
  correctCount,
  showPhonetics,
  soundOn,
  thaiFont,
  onTogglePhonetics,
  onToggleSound,
  onChangeThaiFont,
}: HeaderStatsProps) {
  const accuracy = attempts > 0 ? `${Math.round((correctCount / attempts) * 100)}%` : '—';

  return (
    <header className="app-header">
      <div className="title-block">
        <h1 className="display">
          Thai Sentence <em>Builder</em>
        </h1>
        <p className="subtitle">
          Translate English prompts by assembling Thai script and standardized TSL phonetic tiles
          across Levels 1–3, with instant grammar feedback.
        </p>
      </div>
      <div className="status-strip" aria-label="Session progress and settings">
        <div className="stat-pill" title="Consecutive correct answers">
          <Flame className="icon-sm" style={{ color: 'var(--primary)' }} aria-hidden="true" />
          <span className="stat-label">Streak</span>
          <span className="stat-value pink">{streak}</span>
        </div>
        <div className="stat-pill sky" title="Prompts solved correctly">
          <CheckCircle2
            className="icon-sm"
            style={{ color: 'var(--secondary)' }}
            aria-hidden="true"
          />
          <span className="stat-label">Mastered</span>
          <span className="stat-value">
            {solvedCount} / {totalCount}
          </span>
        </div>
        <div className="stat-pill grape" title="Overall accuracy">
          <span className="stat-label">Accuracy</span>
          <span className="stat-value grape">{accuracy}</span>
        </div>
        <button
          type="button"
          className="btn btn-quiet"
          aria-pressed={showPhonetics}
          onClick={onTogglePhonetics}
        >
          <Eye className="icon-sm" aria-hidden="true" />
          <span>{showPhonetics ? 'Phonetics: On' : 'Phonetics: Off'}</span>
        </button>
        <label className="btn btn-quiet font-select-pill" title="Change Thai script font">
          <Type className="icon-sm" aria-hidden="true" />
          <select
            aria-label="Thai font"
            className="font-select"
            value={thaiFont}
            onChange={(e) => onChangeThaiFont(e.target.value as ThaiFontId)}
          >
            {THAI_FONT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                Font: {opt.label}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="btn btn-quiet"
          aria-pressed={soundOn}
          onClick={onToggleSound}
        >
          <Volume2 className="icon-sm" aria-hidden="true" />
          <span>{soundOn ? 'Sound: On' : 'Sound: Off'}</span>
        </button>
      </div>
    </header>
  );
}
