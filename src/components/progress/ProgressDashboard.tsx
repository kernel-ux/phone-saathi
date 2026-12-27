import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Flame,
  MessageCircle,
  Printer,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Star,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SMARTPHONE_LESSONS } from '../../data/smartphoneLessons';
import { WHATSAPP_LESSONS } from '../../data/whatsappLessons';
import { PAYMENT_SAFETY_TOPICS } from '../../data/paymentSafety';
import { SCAM_LESSONS } from '../../data/scamLessons';
import { SCAM_SIMULATIONS } from '../../data/scamSimulations';
import { PHONE_EXERCISES } from '../../data/phoneExercises';
import { QUIZ_MODULES } from '../../data/quizzes';
import { ACHIEVEMENTS, getUnlockedAchievements } from '../../utils/achievements';
import { calculateStreakDays } from '../../utils/storage';
import { tText } from '../../i18n';
import { PageBanner } from '../common/PageBanner';

export const ProgressDashboard: React.FC = () => {
  const { navigate, preferences, progress, resetAllProgress, ui } = useApp();
  const lang = preferences.language;
  const [confirmReset, setConfirmReset] = useState(false);

  const unlockedIds = getUnlockedAchievements(progress);
  const streakDays = calculateStreakDays(progress.activeDates);

  const totalSimDone =
    progress.completedScamSimulations.length + progress.completedPhoneExercises.length;
  const totalSimAll = SCAM_SIMULATIONS.length + PHONE_EXERCISES.length;

  const stats = [
    {
      label: ui.progress.lessonsDone,
      done: progress.completedSmartphoneLessons.length,
      total: SMARTPHONE_LESSONS.length,
      color: 'bg-[var(--ps-primary)]',
    },
    {
      label: ui.progress.whatsappDone,
      done: progress.completedWhatsAppLessons.length,
      total: WHATSAPP_LESSONS.length,
      color: 'bg-[var(--ps-success)]',
    },
    {
      label: ui.progress.paymentsDone,
      done: progress.completedPaymentTopics.length,
      total: PAYMENT_SAFETY_TOPICS.length,
      color: 'bg-[var(--ps-accent)]',
    },
    {
      label: ui.progress.scamsDone,
      done: progress.completedScamLessons.length,
      total: SCAM_LESSONS.length,
      color: 'bg-[var(--ps-danger)]',
    },
    {
      label: ui.progress.simsDone,
      done: totalSimDone,
      total: totalSimAll,
      color: 'bg-[var(--ps-primary)]',
    },
  ];

  const renderAchievementIcon = (
    name: 'award' | 'smartphone' | 'message' | 'shield' | 'star'
  ) => {
    switch (name) {
      case 'award':
        return <Award className="h-7 w-7" aria-hidden="true" />;
      case 'smartphone':
        return <Smartphone className="h-7 w-7" aria-hidden="true" />;
      case 'message':
        return <MessageCircle className="h-7 w-7" aria-hidden="true" />;
      case 'shield':
        return <ShieldCheck className="h-7 w-7" aria-hidden="true" />;
      case 'star':
        return <Star className="h-7 w-7" aria-hidden="true" />;
    }
  };

  return (
    <div className="space-y-6">
      <PageBanner
        title={ui.progress.pageTitle}
        subtitle={ui.progress.pageSubtitle}
        speakContent={`${ui.progress.pageTitle}. ${ui.progress.pageSubtitle}`}
      />

      {/* Top Streak + Progress Bars */}
      <div className="grid gap-6 lg:grid-cols-12">
        <section className="ps-card flex flex-col items-center justify-center bg-[var(--ps-surface-amber)] p-6 text-center lg:col-span-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-[var(--ps-accent)] shadow-sm">
            <Flame className="h-9 w-9" aria-hidden="true" />
          </div>
          <h2 className="mt-3 text-xl font-bold text-[var(--ps-text)]">
            {ui.progress.streakLabel}
          </h2>
          <p className="mt-2 text-4xl font-bold text-[var(--ps-accent)]">
            {streakDays} {ui.progress.daysUnit}
          </p>
        </section>

        <section className="ps-card space-y-4 p-6 lg:col-span-8">
          {stats.map((st) => {
            const pct = st.total > 0 ? Math.round((st.done / st.total) * 100) : 0;
            return (
              <div key={st.label}>
                <div className="mb-1 flex items-center justify-between text-base font-bold text-[var(--ps-text)]">
                  <span>{st.label}</span>
                  <span>
                    {st.done} / {st.total} ({pct}%)
                  </span>
                </div>
                <div
                  className="h-4 w-full overflow-hidden rounded-full bg-[var(--ps-surface-alt)]"
                  role="progressbar"
                  aria-valuenow={pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={st.label}
                >
                  <div
                    className={`h-full transition-all ${st.color}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </section>
      </div>

      {/* Achievements */}
      <section className="ps-card p-6 sm:p-8" aria-labelledby="achievements-heading">
        <h2 id="achievements-heading" className="text-2xl font-bold text-[var(--ps-text)]">
          {ui.progress.achievementsHeading}
        </h2>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = unlockedIds.includes(ach.id);
            return (
              <article
                key={ach.id}
                className={`rounded-2xl border-2 p-5 ${
                  unlocked
                    ? 'border-[var(--ps-success)] bg-[var(--ps-surface-green)]'
                    : 'border-[var(--ps-border)] bg-[var(--ps-bg)] opacity-85'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${
                      unlocked
                        ? 'bg-[var(--ps-success)] text-white'
                        : 'bg-[var(--ps-surface-alt)] text-[var(--ps-text-muted)]'
                    }`}
                  >
                    {renderAchievementIcon(ach.iconName)}
                  </span>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      unlocked
                        ? 'bg-white text-[var(--ps-success)]'
                        : 'bg-[var(--ps-surface-alt)] text-[var(--ps-text-muted)]'
                    }`}
                  >
                    {unlocked ? ui.progress.unlockedText : ui.progress.lockedText}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-[var(--ps-text)]">
                  {tText(ach.title, lang)}
                </h3>
                <p className="mt-1 text-base text-[var(--ps-text-muted)]">
                  {tText(ach.description, lang)}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Quiz Scores & Recent Activity */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="ps-card p-6">
          <h2 className="text-xl font-bold text-[var(--ps-text)]">
            {ui.progress.quizScoresHeading}
          </h2>
          {Object.keys(progress.quizScores).length === 0 ? (
            <p className="mt-3 text-base text-[var(--ps-text-muted)]">
              {ui.progress.noQuizzesYet}
            </p>
          ) : (
            <ul className="mt-3 space-y-2.5">
              {QUIZ_MODULES.filter((q) => progress.quizScores[q.id]).map((q) => {
                const res = progress.quizScores[q.id];
                return (
                  <li
                    key={q.id}
                    className="flex items-center justify-between rounded-xl border border-[var(--ps-border)] bg-[var(--ps-bg)] px-4 py-3 text-base font-bold"
                  >
                    <span>{tText(q.title, lang)}</span>
                    <span className="text-[var(--ps-primary)]">
                      {res.score} / {res.total}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="ps-card p-6">
          <h2 className="text-xl font-bold text-[var(--ps-text)]">
            {ui.progress.recentHeading}
          </h2>
          {progress.recentActivity.length === 0 ? (
            <p className="mt-3 text-base text-[var(--ps-text-muted)]">
              {ui.progress.noRecentYet}
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {progress.recentActivity.map((act) => (
                <li key={act.id}>
                  <button
                    type="button"
                    onClick={() => navigate(act.page, act.itemId)}
                    className="flex min-h-[46px] w-full items-center gap-2.5 rounded-xl border border-[var(--ps-border)] bg-[var(--ps-bg)] px-4 py-2 text-left text-base font-bold text-[var(--ps-text)] hover:bg-[var(--ps-surface-teal)]"
                  >
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 text-[var(--ps-success)]"
                      aria-hidden="true"
                    />
                    <span>{act.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Print / Reset Controls */}
      <div className="no-print flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--ps-border)] bg-[var(--ps-surface)] p-5">
        <button
          type="button"
          onClick={() => window.print?.()}
          className="ps-btn-secondary"
        >
          <Printer className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{ui.progress.printSummaryBtn}</span>
        </button>

        {!confirmReset ? (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="ps-btn-secondary text-[var(--ps-danger)]"
          >
            <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{ui.progress.resetProgressBtn}</span>
          </button>
        ) : (
          <div className="flex flex-wrap items-center gap-3 rounded-xl border-2 border-[var(--ps-danger)] bg-[var(--ps-surface-red)] p-3">
            <p className="text-sm font-bold text-[var(--ps-text)]">
              {ui.progress.resetConfirmText}
            </p>
            <button
              type="button"
              onClick={() => {
                resetAllProgress();
                setConfirmReset(false);
              }}
              className="min-h-[44px] rounded-xl bg-[var(--ps-danger)] px-4 py-2 text-sm font-bold text-white"
            >
              {ui.progress.confirmResetYes}
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="ps-btn-secondary"
            >
              {ui.progress.confirmResetNo}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
