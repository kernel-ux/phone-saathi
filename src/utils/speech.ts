import type { Language } from '../types';

export interface SpeechResult {
  supported: boolean;
  started: boolean;
  reason?: 'unsupported' | 'empty';
}

const LANG_LOCALES: Record<Language, string[]> = {
  en: ['en-IN', 'en-GB', 'en-US', 'en'],
  hi: ['hi-IN', 'hi'],
  kn: ['kn-IN', 'kn'],
};

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'
  );
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore browser quirks
    }
  }
}

export function speakText(
  text: string,
  language: Language,
  onStart?: () => void,
  onEnd?: () => void,
  onError?: () => void
): SpeechResult {
  const cleaned = text.trim();
  if (!cleaned) {
    return { supported: isSpeechSupported(), started: false, reason: 'empty' };
  }

  if (!isSpeechSupported()) {
    return { supported: false, started: false, reason: 'unsupported' };
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(cleaned);
    const locales = LANG_LOCALES[language];
    utterance.lang = locales[0];
    utterance.rate = 0.9; // Calm, unhurried pace for senior learners
    utterance.pitch = 1.0;

    const voices = window.speechSynthesis.getVoices?.() ?? [];
    for (const locale of locales) {
      const match = voices.find((v) =>
        v.lang.toLowerCase().startsWith(locale.toLowerCase())
      );
      if (match) {
        utterance.voice = match;
        utterance.lang = match.lang;
        break;
      }
    }

    if (onStart) utterance.onstart = onStart;
    if (onEnd) utterance.onend = onEnd;
    if (onError) utterance.onerror = onError;

    window.speechSynthesis.speak(utterance);
    return { supported: true, started: true };
  } catch {
    return { supported: false, started: false, reason: 'unsupported' };
  }
}
