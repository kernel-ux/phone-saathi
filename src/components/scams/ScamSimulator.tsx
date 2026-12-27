import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  IndianRupee,
  MessageSquare,
  PhoneCall,
  QrCode,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Video,
  Wrench,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SCAM_SIMULATIONS } from '../../data/scamSimulations';
import { tList, tText } from '../../i18n';
import { PageBanner } from '../common/PageBanner';
import { SpeakButton } from '../common/SpeakButton';
import type { ScamSimulation } from '../../types';

export const ScamSimulator: React.FC = () => {
  const { selectedItemId, navigate, preferences, progress, markScamSimulationCompleted, ui } =
    useApp();
  const lang = preferences.language;

  const initialSim =
    SCAM_SIMULATIONS.find((s) => s.id === selectedItemId)?.id ?? SCAM_SIMULATIONS[0].id;

  const [selectedSimId, setSelectedSimId] = useState<ScamSimulation['id']>(initialSim);
  const [chosenOptionId, setChosenOptionId] = useState<string | null>(null);

  useEffect(() => {
    if (selectedItemId && SCAM_SIMULATIONS.some((s) => s.id === selectedItemId)) {
      setSelectedSimId(selectedItemId as ScamSimulation['id']);
      setChosenOptionId(null);
    }
  }, [selectedItemId]);

  const simIndex = SCAM_SIMULATIONS.findIndex((s) => s.id === selectedSimId);
  const activeSim = SCAM_SIMULATIONS[simIndex] ?? SCAM_SIMULATIONS[0];
  const nextSim = SCAM_SIMULATIONS[(simIndex + 1) % SCAM_SIMULATIONS.length];

  const chosenChoice = activeSim.choices.find((c) => c.id === chosenOptionId);

  const handleSelectChoice = (choiceId: string, isCorrect: boolean) => {
    setChosenOptionId(choiceId);
    if (isCorrect) {
      markScamSimulationCompleted(activeSim.id, tText(activeSim.title, lang));
    }
  };

  const renderScenarioIcon = (type: ScamSimulation['type']) => {
    switch (type) {
      case 'sms':
        return <MessageSquare className="h-6 w-6" aria-hidden="true" />;
      case 'call':
        return <PhoneCall className="h-6 w-6" aria-hidden="true" />;
      case 'upi':
        return <IndianRupee className="h-6 w-6" aria-hidden="true" />;
      case 'whatsapp':
        return <MessageSquare className="h-6 w-6" aria-hidden="true" />;
      case 'qr':
        return <QrCode className="h-6 w-6" aria-hidden="true" />;
      case 'support':
        return <Wrench className="h-6 w-6" aria-hidden="true" />;
      case 'digital-arrest':
        return <Video className="h-6 w-6" aria-hidden="true" />;
    }
  };

  const simSpeech = [
    tText(activeSim.title, lang),
    tText(activeSim.scenarioBody, lang),
    tText(activeSim.promptQuestion, lang),
  ].join('. ');

  return (
    <div className="space-y-6">
      <PageBanner
        title={ui.scamSim.pageTitle}
        subtitle={ui.scamSim.pageSubtitle}
        speakContent={simSpeech}
      />

      {/* Safe Lab Notice */}
      <div
        role="note"
        className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-[var(--ps-primary)] bg-[var(--ps-surface-teal)] p-4"
      >
        <ShieldCheck className="h-6 w-6 shrink-0 text-[var(--ps-primary)]" aria-hidden="true" />
        <p className="text-base font-bold text-[var(--ps-text)]">{ui.scamSim.safetyNotice}</p>
      </div>

      {/* Scenario Selector A-G */}
      <section aria-labelledby="sim-select-heading" className="space-y-3">
        <h2 id="sim-select-heading" className="text-xl font-bold text-[var(--ps-text)]">
          {ui.scamSim.chooseScenario}
        </h2>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {SCAM_SIMULATIONS.map((sim) => {
            const active = sim.id === activeSim.id;
            const done = progress.completedScamSimulations.includes(sim.id);
            return (
              <button
                key={sim.id}
                type="button"
                onClick={() => {
                  setSelectedSimId(sim.id);
                  setChosenOptionId(null);
                  navigate('scam-simulator', sim.id);
                }}
                aria-pressed={active}
                className={`min-h-[60px] flex items-center justify-between gap-2 rounded-xl border-2 p-3 text-left text-base font-bold transition-colors ${
                  active
                    ? 'border-[var(--ps-primary)] bg-[var(--ps-primary)] text-[var(--ps-primary-text)]'
                    : 'border-[var(--ps-border-strong)] bg-[var(--ps-surface)] text-[var(--ps-text)] hover:bg-[var(--ps-surface-teal)]'
                }`}
              >
                <span className="flex items-center gap-2">
                  {renderScenarioIcon(sim.type)}
                  <span>{tText(sim.title, lang)}</span>
                </span>
                {done && (
                  <CheckCircle2
                    className={`h-5 w-5 shrink-0 ${active ? 'text-amber-200' : 'text-[var(--ps-success)]'}`}
                    aria-label={ui.scamSim.completedTag}
                  />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Interactive Scenario Stage */}
      <section className="ps-card p-4 sm:p-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Simulated Phone Display (Left) */}
          <div className="min-w-0 lg:col-span-5">
            <div className="mx-auto w-full max-w-[330px] rounded-[2rem] border-4 border-slate-800 bg-slate-900 p-2.5 sm:p-3 shadow-xl">
              <div className="overflow-hidden rounded-[1.5rem] bg-white text-slate-950">
                {/* Screen Top Header */}
                <div
                  className={`flex items-center gap-2.5 px-4 py-3 text-white ${
                    activeSim.type === 'digital-arrest' || activeSim.type === 'call'
                      ? 'bg-red-800'
                      : activeSim.type === 'whatsapp'
                        ? 'bg-[#075E54]'
                        : 'bg-slate-800'
                  }`}
                >
                  <span className="shrink-0">{renderScenarioIcon(activeSim.type)}</span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold">{activeSim.senderName}</p>
                    <p className="truncate text-xs opacity-90">{activeSim.senderDetail}</p>
                  </div>
                </div>

                {/* Screen Body */}
                <div className="space-y-3 p-4">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                    <span>{tText(activeSim.scenarioVisualTitle, lang)}</span>
                  </div>

                  {activeSim.amountText && (
                    <div className="rounded-xl border-2 border-red-300 bg-red-50 p-3 text-center">
                      <span className="block text-xs font-bold uppercase text-red-800">
                        Amount Shown
                      </span>
                      <span className="text-2xl font-bold text-red-950">
                        {activeSim.amountText}
                      </span>
                    </div>
                  )}

                  {activeSim.type === 'qr' && (
                    <div
                      className="mx-auto flex h-36 w-36 flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-500 bg-slate-100 p-3 text-center"
                      aria-label="Fictional non-scannable QR illustration"
                    >
                      <QrCode className="h-16 w-16 text-slate-700" aria-hidden="true" />
                      <span className="mt-1 text-[11px] font-bold text-slate-700">
                        DEMO QR VISUAL (NON-FUNCTIONAL)
                      </span>
                    </div>
                  )}

                  <div className="rounded-xl border border-slate-300 bg-slate-50 p-3.5 text-base leading-relaxed text-slate-900">
                    {tText(activeSim.scenarioBody, lang)}
                  </div>

                  {activeSim.scenarioBadge && (
                    <p className="rounded-lg bg-amber-100 px-3 py-1.5 text-center text-xs font-bold text-amber-950">
                      {tText(activeSim.scenarioBadge, lang)}
                    </p>
                  )}

                  {/* Highlighted red flags after answering */}
                  {chosenChoice && (
                    <div className="rounded-xl border-2 border-red-500 bg-red-50 p-3">
                      <p className="flex items-center gap-1.5 text-xs font-bold uppercase text-red-900">
                        <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                        Red Flags Highlighted
                      </p>
                      <ul className="mt-1.5 list-disc space-y-1 pl-4 text-xs font-medium text-red-950">
                        {tList(activeSim.warningSigns, lang).map((w) => (
                          <li key={w}>{w}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Decision & Feedback Column (Right) */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="rounded-full bg-[var(--ps-surface-amber)] px-3 py-1 text-xs font-bold text-[var(--ps-accent)]">
                  {activeSim.code}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-[var(--ps-text)]">
                  {tText(activeSim.title, lang)}
                </h3>
                <p className="mt-1 text-base text-[var(--ps-text-muted)]">
                  {tText(activeSim.subtitle, lang)}
                </p>
              </div>
              <SpeakButton text={simSpeech} compact />
            </div>

            <div className="rounded-2xl border border-[var(--ps-border)] bg-[var(--ps-bg)] p-5">
              <p className="text-sm font-bold uppercase tracking-wide text-[var(--ps-primary)]">
                {ui.scamSim.makeChoice}
              </p>
              <p className="mt-1 text-xl font-bold text-[var(--ps-text)]">
                {tText(activeSim.promptQuestion, lang)}
              </p>

              <div className="mt-4 grid gap-3">
                {activeSim.choices.map((choice) => {
                  const selected = chosenOptionId === choice.id;
                  let style =
                    'border-[var(--ps-border-strong)] bg-[var(--ps-surface)] text-[var(--ps-text)]';
                  if (selected && choice.isCorrect) {
                    style =
                      'border-[var(--ps-success)] bg-[var(--ps-surface-green)] text-[var(--ps-success)]';
                  } else if (selected && !choice.isCorrect) {
                    style =
                      'border-[var(--ps-danger)] bg-[var(--ps-surface-red)] text-[var(--ps-danger)]';
                  }

                  return (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => handleSelectChoice(choice.id, choice.isCorrect)}
                      className={`min-h-[56px] w-full rounded-xl border-2 px-5 py-3.5 text-left text-lg font-bold transition-colors hover:bg-[var(--ps-surface-teal)] ${style}`}
                    >
                      {tText(choice.label, lang)}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Detailed Educational Feedback After Decision */}
            {chosenChoice && (
              <div
                aria-live="polite"
                className={`space-y-4 rounded-2xl border-2 p-6 ${
                  chosenChoice.isCorrect
                    ? 'border-[var(--ps-success)] bg-[var(--ps-surface-green)]'
                    : 'border-[var(--ps-accent)] bg-[var(--ps-surface-amber)]'
                }`}
              >
                <div className="flex items-start gap-3">
                  {chosenChoice.isCorrect ? (
                    <CheckCircle2
                      className="mt-0.5 h-7 w-7 shrink-0 text-[var(--ps-success)]"
                      aria-hidden="true"
                    />
                  ) : (
                    <ShieldAlert
                      className="mt-0.5 h-7 w-7 shrink-0 text-[var(--ps-danger)]"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <h4 className="text-xl font-bold text-[var(--ps-text)]">
                      {chosenChoice.isCorrect
                        ? ui.scamSim.correctTitle
                        : ui.scamSim.incorrectTitle}
                    </h4>
                    <p className="mt-1 text-base font-bold text-[var(--ps-text)]">
                      {tText(chosenChoice.feedbackTitle, lang)}
                    </p>
                    <p className="mt-1.5 text-base leading-relaxed text-[var(--ps-text)]">
                      {tText(chosenChoice.feedbackBody, lang)}
                    </p>
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--ps-border)] bg-white p-4">
                  <p className="text-sm font-bold uppercase text-[var(--ps-danger)]">
                    {ui.scamSim.warningSignsHeading}
                  </p>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-base text-[var(--ps-text)]">
                    {tList(activeSim.warningSigns, lang).map((sign) => (
                      <li key={sign}>{sign}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-[var(--ps-border)] bg-[var(--ps-surface-teal)] p-4">
                  <p className="text-sm font-bold uppercase text-[var(--ps-primary)]">
                    {ui.scamSim.lessonHeading}
                  </p>
                  <p className="mt-1 text-base font-bold text-[var(--ps-text)]">
                    {tText(activeSim.realWorldLesson, lang)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setChosenOptionId(null)}
                    className="ps-btn-secondary"
                  >
                    <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{ui.scamSim.tryAgainBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSimId(nextSim.id);
                      setChosenOptionId(null);
                      navigate('scam-simulator', nextSim.id);
                    }}
                    className="ps-btn-primary"
                  >
                    <span>
                      {ui.scamSim.nextScenarioBtn}: {nextSim.code}
                    </span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
