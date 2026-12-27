import React, { useEffect, useState } from 'react';
import { RotateCcw, Square, Volume2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { isSpeechSupported, speakText, stopSpeaking } from '../../utils/speech';

interface SpeakButtonProps {
  text: string;
  compact?: boolean;
  className?: string;
}

export const SpeakButton: React.FC<SpeakButtonProps> = ({ text, compact = false, className = '' }) => {
  const { preferences, ui } = useApp();
  const [speaking, setSpeaking] = useState(false);
  const [hasSpokenOnce, setHasSpokenOnce] = useState(false);
  const [fallbackNotice, setFallbackNotice] = useState(false);

  useEffect(() => {
    setSpeaking(false);
    setFallbackNotice(false);
    return () => {
      stopSpeaking();
    };
  }, [text, preferences.language]);

  const handleSpeak = () => {
    if (speaking) {
      stopSpeaking();
      setSpeaking(false);
      return;
    }

    if (!isSpeechSupported()) {
      setFallbackNotice(true);
      return;
    }

    const res = speakText(
      text,
      preferences.language,
      () => {
        setSpeaking(true);
        setHasSpokenOnce(true);
        setFallbackNotice(false);
      },
      () => setSpeaking(false),
      () => {
        setSpeaking(false);
        setFallbackNotice(true);
      }
    );

    if (!res.started) {
      setFallbackNotice(true);
    } else {
      setSpeaking(true);
      setHasSpokenOnce(true);
    }
  };

  const handleRepeat = () => {
    if (!isSpeechSupported()) {
      setFallbackNotice(true);
      return;
    }
    speakText(
      text,
      preferences.language,
      () => {
        setSpeaking(true);
        setFallbackNotice(false);
      },
      () => setSpeaking(false),
      () => {
        setSpeaking(false);
        setFallbackNotice(true);
      }
    );
  };

  return (
    <div className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      <button
        type="button"
        onClick={handleSpeak}
        aria-pressed={speaking}
        className={`ps-btn-secondary ${compact ? 'px-3 py-2 text-sm' : ''}`}
      >
        {speaking ? (
          <>
            <Square className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{ui.controls.stopListening}</span>
          </>
        ) : (
          <>
            <Volume2 className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{ui.controls.listen}</span>
          </>
        )}
      </button>

      {hasSpokenOnce && !speaking && !compact && (
        <button type="button" onClick={handleRepeat} className="ps-btn-secondary">
          <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{ui.controls.repeatListen}</span>
        </button>
      )}

      {speaking && (
        <span className="text-sm font-bold text-[var(--ps-primary)]" aria-live="polite">
          {ui.controls.speechPlaying}
        </span>
      )}

      {fallbackNotice && (
        <span
          role="status"
          aria-live="polite"
          className="rounded-lg border border-[var(--ps-border)] bg-[var(--ps-surface-amber)] px-3 py-1.5 text-sm font-medium text-[var(--ps-text)]"
        >
          {ui.controls.speechUnsupported}
        </span>
      )}
    </div>
  );
};
