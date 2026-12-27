import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { Language, PageId, ProgressState, TextSize, UserPreferences } from '../types';
import {
  createDefaultProgress,
  getLocalDateString,
  loadPreferences,
  loadProgress,
  recordActivity,
  savePreferences,
  saveProgress,
} from '../utils/storage';
import { getUi, type UiDictionary } from '../i18n';
import { stopSpeaking } from '../utils/speech';

interface NavTarget {
  page: PageId;
  itemId?: string;
}

interface AppContextValue {
  page: PageId;
  selectedItemId?: string;
  canGoBack: boolean;
  navigate: (page: PageId, itemId?: string) => void;
  goBack: () => void;
  preferences: UserPreferences;
  setLanguage: (lang: Language) => void;
  setTextSize: (size: TextSize) => void;
  toggleHighContrast: () => void;
  toggleReducedMotion: () => void;
  ui: UiDictionary;
  progress: ProgressState;
  markSmartphoneLessonStarted: (lessonId: string, label: string) => void;
  markSmartphoneLessonCompleted: (lessonId: string, label: string) => void;
  markWhatsAppLessonCompleted: (lessonId: string, label: string) => void;
  markPaymentTopicCompleted: (topicId: string, label: string) => void;
  markScamLessonCompleted: (scamId: string, label: string) => void;
  markScamSimulationCompleted: (simId: string, label: string) => void;
  markPhoneExerciseCompleted: (exId: string, label: string) => void;
  saveQuizResult: (quizId: string, score: number, total: number, label: string) => void;
  resetAllProgress: () => void;
}

const VALID_PAGES: PageId[] = [
  'home',
  'smartphone',
  'whatsapp',
  'payments',
  'scams',
  'scam-simulator',
  'phone-simulator',
  'quizzes',
  'progress',
  'help',
];

function parseHashRoute(): NavTarget {
  if (typeof window === 'undefined') return { page: 'home' };
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { page: 'home' };
  const [pagePart, itemPart] = raw.split('/');
  const page = VALID_PAGES.includes(pagePart as PageId) ? (pagePart as PageId) : 'home';
  return { page, itemId: itemPart || undefined };
}

function buildHash(page: PageId, itemId?: string): string {
  if (page === 'home') return '#/';
  return itemId ? `#/${page}/${encodeURIComponent(itemId)}` : `#/${page}`;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [preferences, setPreferences] = useState<UserPreferences>(() => loadPreferences());
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [routeStack, setRouteStack] = useState<NavTarget[]>(() => [parseHashRoute()]);

  const currentRoute = routeStack[routeStack.length - 1];

  useEffect(() => {
    const html = document.documentElement;
    html.lang = preferences.language;
    html.dataset.textSize = preferences.textSize;
    html.dataset.highContrast = preferences.highContrast ? 'true' : 'false';
    html.dataset.reducedMotion = preferences.reducedMotion ? 'true' : 'false';
    savePreferences(preferences);
  }, [preferences]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Ensure initial visit date is recorded once per session day
  useEffect(() => {
    const today = getLocalDateString();
    setProgress((prev) => {
      if (prev.activeDates.includes(today)) return prev;
      return {
        ...prev,
        activeDates: [...prev.activeDates, today],
        lastVisitedAt: new Date().toISOString(),
      };
    });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      stopSpeaking();
      const parsed = parseHashRoute();
      setRouteStack((prev) => {
        const top = prev[prev.length - 1];
        if (top && top.page === parsed.page && top.itemId === parsed.itemId) return prev;
        return [...prev.slice(-19), parsed];
      });
      window.scrollTo?.({ top: 0 });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((page: PageId, itemId?: string) => {
    stopSpeaking();
    const target: NavTarget = { page, itemId };
    setRouteStack((prev) => [...prev.slice(-19), target]);
    const nextHash = buildHash(page, itemId);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo?.({ top: 0 });
  }, []);

  const goBack = useCallback(() => {
    stopSpeaking();
    setRouteStack((prev) => {
      if (prev.length <= 1) {
        window.location.hash = '#/';
        return [{ page: 'home' }];
      }
      const next = prev.slice(0, -1);
      const top = next[next.length - 1];
      window.location.hash = buildHash(top.page, top.itemId);
      return next;
    });
    window.scrollTo?.({ top: 0 });
  }, []);

  const setLanguage = useCallback((language: Language) => {
    stopSpeaking();
    setPreferences((prev) => ({ ...prev, language }));
  }, []);

  const setTextSize = useCallback((textSize: TextSize) => {
    setPreferences((prev) => ({ ...prev, textSize }));
  }, []);

  const toggleHighContrast = useCallback(() => {
    setPreferences((prev) => ({ ...prev, highContrast: !prev.highContrast }));
  }, []);

  const toggleReducedMotion = useCallback(() => {
    setPreferences((prev) => ({ ...prev, reducedMotion: !prev.reducedMotion }));
  }, []);

  const markSmartphoneLessonStarted = useCallback((lessonId: string, label: string) => {
    setProgress((prev) => {
      const alreadyDone = prev.completedSmartphoneLessons.includes(lessonId);
      const inProgress =
        alreadyDone || prev.inProgressSmartphoneLessons.includes(lessonId)
          ? prev.inProgressSmartphoneLessons
          : [...prev.inProgressSmartphoneLessons, lessonId];
      return recordActivity(
        { ...prev, inProgressSmartphoneLessons: inProgress },
        { id: `sp-${lessonId}`, label, page: 'smartphone', itemId: lessonId }
      );
    });
  }, []);

  const markSmartphoneLessonCompleted = useCallback((lessonId: string, label: string) => {
    setProgress((prev) => {
      const completed = prev.completedSmartphoneLessons.includes(lessonId)
        ? prev.completedSmartphoneLessons
        : [...prev.completedSmartphoneLessons, lessonId];
      const inProgress = prev.inProgressSmartphoneLessons.filter((id) => id !== lessonId);
      return recordActivity(
        { ...prev, completedSmartphoneLessons: completed, inProgressSmartphoneLessons: inProgress },
        { id: `sp-${lessonId}`, label, page: 'smartphone', itemId: lessonId }
      );
    });
  }, []);

  const markWhatsAppLessonCompleted = useCallback((lessonId: string, label: string) => {
    setProgress((prev) => {
      const completed = prev.completedWhatsAppLessons.includes(lessonId)
        ? prev.completedWhatsAppLessons
        : [...prev.completedWhatsAppLessons, lessonId];
      return recordActivity(
        { ...prev, completedWhatsAppLessons: completed },
        { id: `wa-${lessonId}`, label, page: 'whatsapp' }
      );
    });
  }, []);

  const markPaymentTopicCompleted = useCallback((topicId: string, label: string) => {
    setProgress((prev) => {
      const completed = prev.completedPaymentTopics.includes(topicId)
        ? prev.completedPaymentTopics
        : [...prev.completedPaymentTopics, topicId];
      return recordActivity(
        { ...prev, completedPaymentTopics: completed },
        { id: `pay-${topicId}`, label, page: 'payments' }
      );
    });
  }, []);

  const markScamLessonCompleted = useCallback((scamId: string, label: string) => {
    setProgress((prev) => {
      const completed = prev.completedScamLessons.includes(scamId)
        ? prev.completedScamLessons
        : [...prev.completedScamLessons, scamId];
      return recordActivity(
        { ...prev, completedScamLessons: completed },
        { id: `scam-${scamId}`, label, page: 'scams', itemId: scamId }
      );
    });
  }, []);

  const markScamSimulationCompleted = useCallback((simId: string, label: string) => {
    setProgress((prev) => {
      const completed = prev.completedScamSimulations.includes(simId)
        ? prev.completedScamSimulations
        : [...prev.completedScamSimulations, simId];
      return recordActivity(
        { ...prev, completedScamSimulations: completed },
        { id: `sim-${simId}`, label, page: 'scam-simulator', itemId: simId }
      );
    });
  }, []);

  const markPhoneExerciseCompleted = useCallback((exId: string, label: string) => {
    setProgress((prev) => {
      const completed = prev.completedPhoneExercises.includes(exId)
        ? prev.completedPhoneExercises
        : [...prev.completedPhoneExercises, exId];
      return recordActivity(
        { ...prev, completedPhoneExercises: completed },
        { id: `pex-${exId}`, label, page: 'phone-simulator' }
      );
    });
  }, []);

  const saveQuizResult = useCallback(
    (quizId: string, score: number, total: number, label: string) => {
      setProgress((prev) => {
        const existing = prev.quizScores[quizId];
        const bestScore = existing ? Math.max(existing.score, score) : score;
        return recordActivity(
          {
            ...prev,
            quizScores: {
              ...prev.quizScores,
              [quizId]: {
                score: bestScore,
                total,
                lastAttemptAt: new Date().toISOString(),
              },
            },
          },
          { id: `quiz-${quizId}`, label, page: 'quizzes', itemId: quizId }
        );
      });
    },
    []
  );

  const resetAllProgress = useCallback(() => {
    const fresh = createDefaultProgress();
    setProgress(fresh);
  }, []);

  const ui = getUi(preferences.language);

  return (
    <AppContext.Provider
      value={{
        page: currentRoute.page,
        selectedItemId: currentRoute.itemId,
        canGoBack: routeStack.length > 1 || currentRoute.page !== 'home',
        navigate,
        goBack,
        preferences,
        setLanguage,
        setTextSize,
        toggleHighContrast,
        toggleReducedMotion,
        ui,
        progress,
        markSmartphoneLessonStarted,
        markSmartphoneLessonCompleted,
        markWhatsAppLessonCompleted,
        markPaymentTopicCompleted,
        markScamLessonCompleted,
        markScamSimulationCompleted,
        markPhoneExerciseCompleted,
        saveQuizResult,
        resetAllProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
