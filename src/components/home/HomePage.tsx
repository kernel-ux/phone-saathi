import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  HeartHandshake,
  IndianRupee,
  Lightbulb,
  MessageCircle,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { tText } from '../../i18n';
import { SAFETY_TIPS } from '../../data/safetyTips';
import { SMARTPHONE_LESSONS } from '../../data/smartphoneLessons';
import { WHATSAPP_LESSONS } from '../../data/whatsappLessons';
import { SCAM_LESSONS } from '../../data/scamLessons';
import { SCAM_SIMULATIONS } from '../../data/scamSimulations';
import { SeniorLearningIllustration } from '../common/Illustrations';
import { SpeakButton } from '../common/SpeakButton';
import type { PageId } from '../../types';

export const HomePage: React.FC = () => {
  const { navigate, preferences, progress, ui } = useApp();
  const lang = preferences.language;

  // Deterministic tip of the day based on calendar day, with cycle button
  const dayIndex = new Date().getDate() % SAFETY_TIPS.length;
  const [tipOffset, setTipOffset] = useState(0);
  const currentTip = SAFETY_TIPS[(dayIndex + tipOffset) % SAFETY_TIPS.length];

  const totalDoneCount =
    progress.completedSmartphoneLessons.length +
    progress.completedWhatsAppLessons.length +
    progress.completedPaymentTopics.length +
    progress.completedScamLessons.length +
    progress.completedScamSimulations.length +
    progress.completedPhoneExercises.length;

  const learningCards: Array<{
    id: string;
    page: PageId;
    title: string;
    desc: string;
    action: string;
    bgClass: string;
    iconBgClass: string;
    icon: React.ReactNode;
  }> = [
    {
      id: 'card-smartphone',
      page: 'smartphone',
      title: ui.home.cards.smartphoneTitle,
      desc: ui.home.cards.smartphoneDesc,
      action: ui.home.cards.smartphoneAction,
      bgClass: 'bg-[var(--ps-surface)]',
      iconBgClass: 'bg-[var(--ps-surface-teal)] text-[var(--ps-primary)]',
      icon: <Smartphone className="h-8 w-8" aria-hidden="true" />,
    },
    {
      id: 'card-whatsapp',
      page: 'whatsapp',
      title: ui.home.cards.whatsappTitle,
      desc: ui.home.cards.whatsappDesc,
      action: ui.home.cards.whatsappAction,
      bgClass: 'bg-[var(--ps-surface)]',
      iconBgClass: 'bg-[var(--ps-surface-green)] text-[var(--ps-success)]',
      icon: <MessageCircle className="h-8 w-8" aria-hidden="true" />,
    },
    {
      id: 'card-payments',
      page: 'payments',
      title: ui.home.cards.paymentsTitle,
      desc: ui.home.cards.paymentsDesc,
      action: ui.home.cards.paymentsAction,
      bgClass: 'bg-[var(--ps-surface)]',
      iconBgClass: 'bg-[var(--ps-surface-amber)] text-[var(--ps-accent)]',
      icon: <IndianRupee className="h-8 w-8" aria-hidden="true" />,
    },
    {
      id: 'card-scams',
      page: 'scams',
      title: ui.home.cards.scamsTitle,
      desc: ui.home.cards.scamsDesc,
      action: ui.home.cards.scamsAction,
      bgClass: 'bg-[var(--ps-surface)]',
      iconBgClass: 'bg-[var(--ps-surface-red)] text-[var(--ps-danger)]',
      icon: <ShieldAlert className="h-8 w-8" aria-hidden="true" />,
    },
    {
      id: 'card-simulations',
      page: 'scam-simulator',
      title: ui.home.cards.simulatorsTitle,
      desc: ui.home.cards.simulatorsDesc,
      action: ui.home.cards.simulatorsAction,
      bgClass: 'bg-[var(--ps-surface)]',
      iconBgClass: 'bg-[var(--ps-surface-teal)] text-[var(--ps-primary)]',
      icon: <Phone className="h-8 w-8" aria-hidden="true" />,
    },
    {
      id: 'card-quiz',
      page: 'quizzes',
      title: ui.home.cards.quizTitle,
      desc: ui.home.cards.quizDesc,
      action: ui.home.cards.quizAction,
      bgClass: 'bg-[var(--ps-surface)]',
      iconBgClass: 'bg-[var(--ps-surface-amber)] text-[var(--ps-accent)]',
      icon: <Award className="h-8 w-8" aria-hidden="true" />,
    },
  ];

  const heroSpeech = `${ui.home.heroGreeting} ${ui.home.heroHeadline} ${ui.home.heroBody}`;
  const tipSpeech = `${ui.home.tipHeading}. ${tText(currentTip.title, lang)}. ${tText(currentTip.body, lang)}`;

  return (
    <div className="space-y-10">
      {/* A. WELCOME SECTION */}
      <section
        aria-labelledby="welcome-heading"
        className="ps-card overflow-hidden p-6 sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--ps-border)] bg-[var(--ps-surface-teal)] px-4 py-1.5 text-sm font-bold text-[var(--ps-primary)]">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{ui.home.safeBadge}</span>
            </div>

            <p className="text-lg font-bold text-[var(--ps-primary)]">{ui.home.heroGreeting}</p>

            <h1
              id="welcome-heading"
              className="text-3xl font-bold leading-tight tracking-tight text-[var(--ps-text)] sm:text-4xl"
            >
              {ui.home.heroHeadline}
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-[var(--ps-text-muted)]">
              {ui.home.heroBody}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => navigate('smartphone')}
                className="ps-btn-primary text-lg"
              >
                <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{ui.home.startLearningBtn}</span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigate('scams')}
                className="ps-btn-secondary text-lg"
              >
                <ShieldAlert className="h-5 w-5 shrink-0 text-[var(--ps-danger)]" aria-hidden="true" />
                <span>{ui.home.learnSafetyBtn}</span>
              </button>

              <SpeakButton text={heroSpeech} />
            </div>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <SeniorLearningIllustration className="mx-auto max-w-md" />
          </div>
        </div>
      </section>

      {/* B. WHAT WOULD YOU LIKE TO LEARN TODAY? */}
      <section aria-labelledby="explore-heading" className="space-y-5">
        <div>
          <h2 id="explore-heading" className="text-2xl font-bold text-[var(--ps-text)] sm:text-3xl">
            {ui.home.exploreHeading}
          </h2>
          <p className="mt-1 text-base text-[var(--ps-text-muted)] sm:text-lg">
            {ui.home.exploreSub}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {learningCards.map((card) => (
            <div
              key={card.id}
              className={`ps-card flex flex-col justify-between p-6 transition-shadow hover:shadow-md ${card.bgClass}`}
            >
              <div>
                <div className={`mb-4 inline-flex rounded-2xl p-3.5 ${card.iconBgClass}`}>
                  {card.icon}
                </div>
                <h3 className="text-xl font-bold text-[var(--ps-text)]">{card.title}</h3>
                <p className="mt-2 text-base leading-relaxed text-[var(--ps-text-muted)]">
                  {card.desc}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => navigate(card.page)}
                  className="ps-btn-primary w-full justify-between"
                >
                  <span>{card.action}</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </button>

                {card.page === 'scam-simulator' && (
                  <button
                    type="button"
                    onClick={() => navigate('phone-simulator')}
                    className="ps-btn-secondary w-full justify-between"
                  >
                    <span>{ui.nav.phoneSimulator}</span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* C. CONTINUE LEARNING + D. SAFETY TIP OF THE DAY */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Continue Learning */}
        <section
          aria-labelledby="continue-heading"
          className="ps-card flex flex-col justify-between p-6 lg:col-span-7"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="continue-heading" className="text-2xl font-bold text-[var(--ps-text)]">
                {ui.home.continueHeading}
              </h2>
              <span className="rounded-full bg-[var(--ps-surface-teal)] px-3.5 py-1 text-sm font-bold text-[var(--ps-primary)]">
                {ui.home.continueSummary} {totalDoneCount}
              </span>
            </div>

            {totalDoneCount === 0 && progress.recentActivity.length === 0 ? (
              <div className="mt-4 rounded-xl border border-[var(--ps-border)] bg-[var(--ps-bg)] p-5">
                <p className="text-lg font-bold text-[var(--ps-text)]">
                  {ui.home.continueEmptyTitle}
                </p>
                <p className="mt-2 text-base text-[var(--ps-text-muted)]">
                  {ui.home.continueEmptyBody}
                </p>
                <button
                  type="button"
                  onClick={() => navigate('smartphone', SMARTPHONE_LESSONS[0].id)}
                  className="ps-btn-primary mt-4"
                >
                  <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{ui.home.continueEmptyCta}</span>
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl border border-[var(--ps-border)] bg-[var(--ps-bg)] p-3 text-center">
                    <div className="text-xl font-bold text-[var(--ps-primary)]">
                      {progress.completedSmartphoneLessons.length}/{SMARTPHONE_LESSONS.length}
                    </div>
                    <div className="text-xs font-bold text-[var(--ps-text-muted)]">
                      {ui.progress.lessonsDone}
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--ps-border)] bg-[var(--ps-bg)] p-3 text-center">
                    <div className="text-xl font-bold text-[var(--ps-success)]">
                      {progress.completedWhatsAppLessons.length}/{WHATSAPP_LESSONS.length}
                    </div>
                    <div className="text-xs font-bold text-[var(--ps-text-muted)]">
                      {ui.progress.whatsappDone}
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--ps-border)] bg-[var(--ps-bg)] p-3 text-center">
                    <div className="text-xl font-bold text-[var(--ps-danger)]">
                      {progress.completedScamLessons.length}/{SCAM_LESSONS.length}
                    </div>
                    <div className="text-xs font-bold text-[var(--ps-text-muted)]">
                      {ui.progress.scamsDone}
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--ps-border)] bg-[var(--ps-bg)] p-3 text-center">
                    <div className="text-xl font-bold text-[var(--ps-accent)]">
                      {progress.completedScamSimulations.length}/{SCAM_SIMULATIONS.length}
                    </div>
                    <div className="text-xs font-bold text-[var(--ps-text-muted)]">
                      {ui.progress.simsDone}
                    </div>
                  </div>
                </div>

                {progress.recentActivity.length > 0 && (
                  <ul className="space-y-2">
                    {progress.recentActivity.slice(0, 4).map((act) => (
                      <li key={act.id}>
                        <button
                          type="button"
                          onClick={() => navigate(act.page, act.itemId)}
                          className="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-xl border border-[var(--ps-border)] bg-[var(--ps-surface)] px-4 py-2.5 text-left hover:bg-[var(--ps-surface-teal)]"
                        >
                          <span className="flex items-center gap-2.5 font-bold text-[var(--ps-text)]">
                            <CheckCircle2
                              className="h-5 w-5 shrink-0 text-[var(--ps-success)]"
                              aria-hidden="true"
                            />
                            <span>{act.label}</span>
                          </span>
                          <ArrowRight className="h-5 w-5 shrink-0 text-[var(--ps-primary)]" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="mt-5 pt-2">
            <button
              type="button"
              onClick={() => navigate('progress')}
              className="ps-btn-secondary w-full sm:w-auto"
            >
              <Award className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{ui.home.viewProgressBtn}</span>
            </button>
          </div>
        </section>

        {/* D. Safety Tip of the Day */}
        <section
          aria-labelledby="tip-heading"
          className="ps-card flex flex-col justify-between bg-[var(--ps-surface-amber)] p-6 lg:col-span-5"
        >
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-[var(--ps-accent)]">
              <Lightbulb className="h-7 w-7 shrink-0" aria-hidden="true" />
              <h2 id="tip-heading" className="text-2xl font-bold text-[var(--ps-text)]">
                {ui.home.tipHeading}
              </h2>
            </div>

            <h3 className="text-xl font-bold text-[var(--ps-text)]">
              {tText(currentTip.title, lang)}
            </h3>

            <p className="text-base leading-relaxed text-[var(--ps-text)]">
              {tText(currentTip.body, lang)}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <SpeakButton text={tipSpeech} compact />
            <button
              type="button"
              onClick={() => setTipOffset((prev) => prev + 1)}
              className="ps-btn-secondary"
            >
              <span>{ui.home.nextTipBtn}</span>
            </button>
          </div>
        </section>
      </div>

      {/* E. FAMILY SUPPORT */}
      <section aria-labelledby="family-heading" className="ps-card p-6 sm:p-8">
        <div className="flex flex-wrap items-start gap-4">
          <div className="rounded-2xl bg-[var(--ps-surface-teal)] p-3.5 text-[var(--ps-primary)]">
            <HeartHandshake className="h-8 w-8" aria-hidden="true" />
          </div>
          <div className="flex-1">
            <h2 id="family-heading" className="text-2xl font-bold text-[var(--ps-text)]">
              {ui.home.familyHeading}
            </h2>
            <p className="mt-1.5 max-w-3xl text-base leading-relaxed text-[var(--ps-text-muted)]">
              {ui.home.familyIntro}
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ui.home.familyTips.map((tip, idx) => (
            <div
              key={tip.title}
              className="rounded-xl border border-[var(--ps-border)] bg-[var(--ps-bg)] p-4"
            >
              <div className="mb-1.5 text-sm font-bold text-[var(--ps-primary)]">
                {idx + 1}.
              </div>
              <h3 className="text-lg font-bold text-[var(--ps-text)]">{tip.title}</h3>
              <p className="mt-1.5 text-base leading-relaxed text-[var(--ps-text-muted)]">
                {tip.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
