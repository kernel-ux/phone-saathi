import type { PageId, ProgressState, UserPreferences } from '../types';

export const PROGRESS_STORAGE_KEY = 'phone_saathi_progress_v1';
export const PREFS_STORAGE_KEY = 'phone_saathi_prefs_v1';

export function getLocalDateString(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function createDefaultProgress(): ProgressState {
  return {
    completedSmartphoneLessons: [],
    inProgressSmartphoneLessons: [],
    completedWhatsAppLessons: [],
    completedPaymentTopics: [],
    completedScamLessons: [],
    completedScamSimulations: [],
    completedPhoneExercises: [],
    quizScores: {},
    recentActivity: [],
    activeDates: [],
    lastVisitedAt: new Date().toISOString(),
  };
}

export function createDefaultPreferences(): UserPreferences {
  const prefersReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return {
    language: 'en',
    textSize: 'normal',
    highContrast: false,
    reducedMotion: prefersReduced,
  };
}

export function loadProgress(): ProgressState {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    const defaults = createDefaultProgress();
    return {
      completedSmartphoneLessons: Array.isArray(parsed.completedSmartphoneLessons)
        ? parsed.completedSmartphoneLessons
        : defaults.completedSmartphoneLessons,
      inProgressSmartphoneLessons: Array.isArray(parsed.inProgressSmartphoneLessons)
        ? parsed.inProgressSmartphoneLessons
        : defaults.inProgressSmartphoneLessons,
      completedWhatsAppLessons: Array.isArray(parsed.completedWhatsAppLessons)
        ? parsed.completedWhatsAppLessons
        : defaults.completedWhatsAppLessons,
      completedPaymentTopics: Array.isArray(parsed.completedPaymentTopics)
        ? parsed.completedPaymentTopics
        : defaults.completedPaymentTopics,
      completedScamLessons: Array.isArray(parsed.completedScamLessons)
        ? parsed.completedScamLessons
        : defaults.completedScamLessons,
      completedScamSimulations: Array.isArray(parsed.completedScamSimulations)
        ? parsed.completedScamSimulations
        : defaults.completedScamSimulations,
      completedPhoneExercises: Array.isArray(parsed.completedPhoneExercises)
        ? parsed.completedPhoneExercises
        : defaults.completedPhoneExercises,
      quizScores:
        parsed.quizScores && typeof parsed.quizScores === 'object'
          ? parsed.quizScores
          : defaults.quizScores,
      recentActivity: Array.isArray(parsed.recentActivity)
        ? parsed.recentActivity
        : defaults.recentActivity,
      activeDates: Array.isArray(parsed.activeDates)
        ? parsed.activeDates
        : defaults.activeDates,
      lastVisitedAt:
        typeof parsed.lastVisitedAt === 'string' ? parsed.lastVisitedAt : defaults.lastVisitedAt,
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: ProgressState): void {
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Gracefully ignore storage quota / privacy mode errors
  }
}

export function loadPreferences(): UserPreferences {
  try {
    const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return createDefaultPreferences();
    const parsed = JSON.parse(raw) as Partial<UserPreferences>;
    const defaults = createDefaultPreferences();
    return {
      language:
        parsed.language === 'en' || parsed.language === 'hi' || parsed.language === 'kn'
          ? parsed.language
          : defaults.language,
      textSize:
        parsed.textSize === 'normal' ||
        parsed.textSize === 'large' ||
        parsed.textSize === 'xlarge'
          ? parsed.textSize
          : defaults.textSize,
      highContrast:
        typeof parsed.highContrast === 'boolean' ? parsed.highContrast : defaults.highContrast,
      reducedMotion:
        typeof parsed.reducedMotion === 'boolean' ? parsed.reducedMotion : defaults.reducedMotion,
    };
  } catch {
    return createDefaultPreferences();
  }
}

export function savePreferences(prefs: UserPreferences): void {
  try {
    window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Gracefully ignore storage quota / privacy mode errors
  }
}

export function recordActivity(
  prev: ProgressState,
  entry: { id: string; label: string; page: PageId; itemId?: string }
): ProgressState {
  const today = getLocalDateString();
  const activeDates = prev.activeDates.includes(today)
    ? prev.activeDates
    : [...prev.activeDates, today];

  const filtered = prev.recentActivity.filter((item) => item.id !== entry.id);
  const recentActivity = [
    { ...entry, timestamp: new Date().toISOString() },
    ...filtered,
  ].slice(0, 8);

  return {
    ...prev,
    activeDates,
    recentActivity,
    lastVisitedAt: new Date().toISOString(),
  };
}

export function calculateStreakDays(activeDates: string[]): number {
  if (activeDates.length === 0) return 0;
  const set = new Set(activeDates);
  const today = new Date();
  let streak = 0;

  // Check if today or yesterday is present so streak doesn't break mid-day before first action
  const todayStr = getLocalDateString(today);
  const cursor = new Date(today);
  if (!set.has(todayStr)) {
    cursor.setDate(cursor.getDate() - 1);
    if (!set.has(getLocalDateString(cursor))) {
      return 0;
    }
  }

  while (set.has(getLocalDateString(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}
