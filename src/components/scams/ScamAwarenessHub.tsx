import React, { useEffect, useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  CheckCircle2,
  PhoneOff,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SCAM_LESSONS } from '../../data/scamLessons';
import { tList, tText } from '../../i18n';
import { PageBanner } from '../common/PageBanner';
import { SpeakButton } from '../common/SpeakButton';
import type { ScamLesson } from '../../types';

export const ScamAwarenessHub: React.FC = () => {
  const { selectedItemId, navigate, preferences, progress, markScamLessonCompleted, ui } =
    useApp();
  const lang = preferences.language;
  const [filter, setFilter] = useState<'all' | 'calls' | 'messages' | 'payments' | 'apps'>('all');
  const [activeScamId, setActiveScamId] = useState<string | undefined>(selectedItemId);

  useEffect(() => {
    setActiveScamId(selectedItemId);
  }, [selectedItemId]);

  const activeScam: ScamLesson | undefined = activeScamId
    ? SCAM_LESSONS.find((s) => s.id === activeScamId)
    : undefined;

  if (activeScam) {
    const done = progress.completedScamLessons.includes(activeScam.id);
    const fullSpeech = [
      tText(activeScam.title, lang),
      ui.scams.sections.whatIsIt,
      tText(activeScam.whatIsIt, lang),
      ui.scams.sections.howItHappens,
      tText(activeScam.howItHappens, lang),
      ui.scams.sections.warningSigns,
      ...tList(activeScam.warningSigns, lang),
      ui.scams.sections.whatToDo,
      ...tList(activeScam.whatToDo, lang),
    ].join('. ');

    return (
      <div className="space-y-6">
        <PageBanner
          title={tText(activeScam.title, lang)}
          subtitle={tText(activeScam.whatIsIt, lang)}
          speakContent={fullSpeech}
          onCustomBack={() => {
            setActiveScamId(undefined);
            navigate('scams');
          }}
          customBackLabel={ui.scams.filterAll}
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Main 7-Part Structure */}
          <div className="min-w-0 space-y-5 lg:col-span-8">
            <section className="ps-card p-6">
              <h2 className="text-xl font-bold text-[var(--ps-text)]">
                1. {ui.scams.sections.whatIsIt}
              </h2>
              <p className="mt-2 text-lg leading-relaxed text-[var(--ps-text)]">
                {tText(activeScam.whatIsIt, lang)}
              </p>
            </section>

            <section className="ps-card p-6">
              <h2 className="text-xl font-bold text-[var(--ps-text)]">
                2. {ui.scams.sections.howItHappens}
              </h2>
              <p className="mt-2 text-lg leading-relaxed text-[var(--ps-text)]">
                {tText(activeScam.howItHappens, lang)}
              </p>
            </section>

            {/* Fictional Example Box (No real links or real endpoints) */}
            <section className="ps-card border-2 border-[var(--ps-accent)] bg-[var(--ps-surface-amber)] p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-[var(--ps-text)]">
                  3. {ui.scams.sections.exampleTitle}
                </h2>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[var(--ps-accent)]">
                  {ui.scams.sections.exampleBadge}
                </span>
              </div>

              <div className="rounded-xl border border-[var(--ps-border-strong)] bg-white p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-[var(--ps-text-muted)]">
                  {tText(activeScam.exampleLabel, lang)} • {activeScam.exampleSender}
                </p>
                <p className="mt-1 text-base font-bold text-[var(--ps-text)]">
                  {tText(activeScam.exampleTitle, lang)}
                </p>
                <blockquote className="mt-2 rounded-lg bg-[var(--ps-surface-red)] p-3.5 text-base font-medium text-[var(--ps-text)]">
                  {tText(activeScam.exampleMessage, lang)}
                </blockquote>
              </div>
            </section>

            <section className="ps-card p-6">
              <h2 className="text-xl font-bold text-[var(--ps-text)]">
                4. {ui.scams.sections.warningSigns}
              </h2>
              <ul className="mt-3 space-y-2">
                {tList(activeScam.warningSigns, lang).map((sign) => (
                  <li
                    key={sign}
                    className="flex items-start gap-2.5 rounded-xl bg-[var(--ps-bg)] p-3 text-base text-[var(--ps-text)]"
                  >
                    <ShieldAlert
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ps-danger)]"
                      aria-hidden="true"
                    />
                    <span>{sign}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="ps-card border-2 border-[var(--ps-danger)] bg-[var(--ps-surface-red)] p-6">
              <h2 className="text-xl font-bold text-[var(--ps-danger)]">
                5. {ui.scams.sections.neverShare}
              </h2>
              <ul className="mt-3 space-y-2">
                {tList(activeScam.neverShare, lang).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-white p-3 text-base font-bold text-[var(--ps-text)]"
                  >
                    <AlertOctagon
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ps-danger)]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="ps-card bg-[var(--ps-surface-green)] p-6">
              <h2 className="text-xl font-bold text-[var(--ps-success)]">
                6. {ui.scams.sections.whatToDo}
              </h2>
              <ul className="mt-3 space-y-2">
                {tList(activeScam.whatToDo, lang).map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 rounded-xl bg-white p-3 text-base text-[var(--ps-text)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ps-success)]"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="ps-card p-6">
              <h2 className="text-xl font-bold text-[var(--ps-text)]">
                7. {ui.scams.sections.ifAffected}
              </h2>
              <ul className="mt-3 space-y-2">
                {tList(activeScam.ifAlreadyAffected, lang).map((step) => (
                  <li
                    key={step}
                    className="flex items-start gap-2.5 rounded-xl bg-[var(--ps-bg)] p-3 text-base text-[var(--ps-text)]"
                  >
                    <PhoneOff
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ps-primary)]"
                      aria-hidden="true"
                    />
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    markScamLessonCompleted(activeScam.id, tText(activeScam.title, lang))
                  }
                  className={done ? 'ps-btn-secondary' : 'ps-btn-primary'}
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{done ? ui.scams.reviewedBadge : ui.scams.markReviewedBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate('scam-simulator')}
                  className="ps-btn-secondary"
                >
                  <span>{ui.nav.scamSimulator}</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('help')}
                  className="ps-btn-secondary"
                >
                  <span>{ui.nav.help}</span>
                </button>
              </div>
            </section>
          </div>

          {/* Persistent Golden Rules Sidebar */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <div className="ps-card bg-[var(--ps-surface-teal)] p-6">
              <div className="flex items-center gap-2 text-[var(--ps-primary)]">
                <ShieldCheck className="h-6 w-6 shrink-0" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[var(--ps-text)]">
                  {ui.scams.goldenRulesHeading}
                </h2>
              </div>
              <ul className="mt-4 space-y-2.5 text-base text-[var(--ps-text)]">
                {ui.scams.goldenRules.map((rule) => (
                  <li key={rule} className="flex items-start gap-2 rounded-lg bg-white/85 p-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ps-primary)]"
                      aria-hidden="true"
                    />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  const filtered =
    filter === 'all' ? SCAM_LESSONS : SCAM_LESSONS.filter((s) => s.category === filter);

  return (
    <div className="space-y-6">
      <PageBanner
        title={ui.scams.pageTitle}
        subtitle={ui.scams.pageSubtitle}
        speakContent={`${ui.scams.pageTitle}. ${ui.scams.pageSubtitle}`}
      />

      {/* Golden Rules Summary Banner */}
      <section className="ps-card border-2 border-[var(--ps-primary)] bg-[var(--ps-surface-teal)] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-[var(--ps-text)]">
            {ui.scams.goldenRulesHeading}
          </h2>
          <SpeakButton text={ui.scams.goldenRules.join('. ')} compact />
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ui.scams.goldenRules.map((rule) => (
            <div
              key={rule}
              className="flex items-start gap-2 rounded-xl border border-[var(--ps-border)] bg-white p-3.5 text-sm font-bold text-[var(--ps-text)]"
            >
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ps-primary)]" aria-hidden="true" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Filter Bar */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Scam category filter">
        {[
          { id: 'all' as const, label: ui.scams.filterAll },
          { id: 'calls' as const, label: ui.scams.filterCalls },
          { id: 'messages' as const, label: ui.scams.filterMessages },
          { id: 'payments' as const, label: ui.scams.filterPayments },
          { id: 'apps' as const, label: ui.scams.filterApps },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id)}
            aria-pressed={filter === tab.id}
            className={`min-h-[46px] rounded-xl border-2 px-4 py-2 text-base font-bold ${
              filter === tab.id
                ? 'border-[var(--ps-primary)] bg-[var(--ps-primary)] text-[var(--ps-primary-text)]'
                : 'border-[var(--ps-border-strong)] bg-[var(--ps-surface)] text-[var(--ps-text)]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 15 Scam Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((scam) => {
          const reviewed = progress.completedScamLessons.includes(scam.id);
          return (
            <article key={scam.id} className="ps-card flex flex-col justify-between p-6">
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--ps-surface-red)] px-3 py-1 text-xs font-bold text-[var(--ps-danger)]">
                    {tText(scam.shortTag, lang)}
                  </span>
                  {reviewed && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ps-surface-green)] px-3 py-1 text-xs font-bold text-[var(--ps-success)]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      {ui.scams.reviewedBadge}
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-bold text-[var(--ps-text)]">
                  {tText(scam.title, lang)}
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[var(--ps-text-muted)]">
                  {tText(scam.whatIsIt, lang)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveScamId(scam.id);
                  navigate('scams', scam.id);
                }}
                className={`mt-5 w-full justify-between ${
                  reviewed ? 'ps-btn-secondary' : 'ps-btn-primary'
                }`}
              >
                <span>{ui.smartphone.startLesson}</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
};
