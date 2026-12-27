import { describe, expect, it } from 'vitest';
import {
  PROGRESS_STORAGE_KEY,
  calculateStreakDays,
  createDefaultPreferences,
  createDefaultProgress,
  getLocalDateString,
  loadPreferences,
  loadProgress,
  recordActivity,
  savePreferences,
  saveProgress,
} from '../../src/utils/storage';
import { getUnlockedAchievements } from '../../src/utils/achievements';

describe('Storage & Progress Persistence', () => {
  it('returns clean default progress when localStorage is empty or corrupted', () => {
    expect(loadProgress().completedSmartphoneLessons).toEqual([]);
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, '{not-valid-json');
    expect(loadProgress().completedSmartphoneLessons).toEqual([]);
  });

  it('saves and restores progress and preferences safely', () => {
    const prog = createDefaultProgress();
    prog.completedSmartphoneLessons.push('lesson-home-screen');
    saveProgress(prog);
    expect(loadProgress().completedSmartphoneLessons).toEqual(['lesson-home-screen']);

    const prefs = createDefaultPreferences();
    prefs.language = 'hi';
    prefs.textSize = 'xlarge';
    prefs.highContrast = true;
    savePreferences(prefs);
    expect(loadPreferences()).toEqual(prefs);
  });

  it('tracks active streak days accurately', () => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const twoDaysAgo = new Date(today);
    twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);

    const dates = [
      getLocalDateString(twoDaysAgo),
      getLocalDateString(yesterday),
      getLocalDateString(today),
    ];
    expect(calculateStreakDays(dates)).toBe(3);
  });

  it('deduplicates recent activity and unlocks all expected achievements', () => {
    let prog = createDefaultProgress();
    prog = recordActivity(prog, { id: 'a1', label: 'Lesson 1', page: 'smartphone' });
    prog = recordActivity(prog, { id: 'a1', label: 'Lesson 1', page: 'smartphone' });
    expect(prog.recentActivity).toHaveLength(1);

    prog.completedSmartphoneLessons = ['l1', 'l2', 'l3', 'l4', 'l5'];
    prog.completedWhatsAppLessons = ['w1', 'w2', 'w3', 'w4'];
    prog.completedScamSimulations = ['A', 'B', 'C'];
    prog.quizScores['final-assessment'] = {
      score: 5,
      total: 5,
      lastAttemptAt: new Date().toISOString(),
    };

    const badges = getUnlockedAchievements(prog);
    expect(badges).toContain('first-lesson');
    expect(badges).toContain('smartphone-explorer');
    expect(badges).toContain('whatsapp-learner');
    expect(badges).toContain('scam-spotter');
    expect(badges).toContain('digital-safety-champion');
  });
});
