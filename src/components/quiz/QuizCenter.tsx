import React, { useEffect, useState } from 'react';
import { ArrowRight, Award, BookOpen, CheckCircle2, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { QUIZ_MODULES } from '../../data/quizzes';
import { tList, tText } from '../../i18n';
import { PageBanner } from '../common/PageBanner';
import { SpeakButton } from '../common/SpeakButton';
import type { QuizModule } from '../../types';

export const QuizCenter: React.FC = () => {
  const { selectedItemId, navigate, preferences, progress, saveQuizResult, ui } = useApp();
  const lang = preferences.language;

  const [activeQuizId, setActiveQuizId] = useState<string | undefined>(selectedItemId);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setActiveQuizId(selectedItemId);
    setQuestionIdx(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  }, [selectedItemId]);

  const activeQuiz: QuizModule | undefined = activeQuizId
    ? QUIZ_MODULES.find((q) => q.id === activeQuizId)
    : undefined;

  if (activeQuiz) {
    const q = activeQuiz.questions[questionIdx];
    const total = activeQuiz.questions.length;

    const handleChoose = (optIdx: number) => {
      if (selectedOption !== null) return;
      setSelectedOption(optIdx);
      if (optIdx === q.correctIndex) {
        setScore((s) => s + 1);
      }
    };

    const handleNext = () => {
      if (questionIdx < total - 1) {
        setQuestionIdx((i) => i + 1);
        setSelectedOption(null);
      } else {
        setFinished(true);
        saveQuizResult(activeQuiz.id, score, total, tText(activeQuiz.title, lang));
      }
    };

    const handleRetry = () => {
      setQuestionIdx(0);
      setSelectedOption(null);
      setScore(0);
      setFinished(false);
    };

    const encouragement =
      score / total >= 0.8
        ? ui.quizzes.encouragementHigh
        : score / total >= 0.5
          ? ui.quizzes.encouragementMid
          : ui.quizzes.encouragementLow;

    return (
      <div className="space-y-6">
        <PageBanner
          title={tText(activeQuiz.title, lang)}
          subtitle={tText(activeQuiz.description, lang)}
          speakContent={!finished && q ? tText(q.question, lang) : encouragement}
          onCustomBack={() => {
            setActiveQuizId(undefined);
            navigate('quizzes');
          }}
          customBackLabel={ui.quizzes.backToQuizzesBtn}
        />

        {finished ? (
          <section className="ps-card mx-auto max-w-2xl p-6 text-center sm:p-8" aria-live="polite">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--ps-surface-amber)] text-[var(--ps-accent)]">
              <Award className="h-9 w-9" aria-hidden="true" />
            </div>
            <h2 className="text-3xl font-bold text-[var(--ps-text)]">
              {ui.quizzes.scoreHeading}
            </h2>
            <p className="mt-3 text-4xl font-bold text-[var(--ps-primary)]">
              {score} / {total}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-[var(--ps-text)]">{encouragement}</p>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <button type="button" onClick={handleRetry} className="ps-btn-secondary">
                <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{ui.quizzes.retryQuizBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveQuizId(undefined);
                  navigate('quizzes');
                }}
                className="ps-btn-primary"
              >
                <span>{ui.quizzes.backToQuizzesBtn}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('progress')}
                className="ps-btn-secondary"
              >
                <Award className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{ui.nav.progress}</span>
              </button>
            </div>
          </section>
        ) : (
          <section className="ps-card mx-auto max-w-3xl p-6 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[var(--ps-surface-teal)] px-3.5 py-1 text-sm font-bold text-[var(--ps-primary)]">
                {ui.quizzes.questionWord} {questionIdx + 1} {ui.quizzes.ofWord} {total}
              </span>
              <SpeakButton text={tText(q.question, lang)} compact />
            </div>

            <div className="mb-5 h-3 w-full overflow-hidden rounded-full bg-[var(--ps-surface-alt)]">
              <div
                className="h-full bg-[var(--ps-primary)] transition-all"
                style={{ width: `${((questionIdx + 1) / total) * 100}%` }}
              />
            </div>

            <h2 className="text-2xl font-bold leading-snug text-[var(--ps-text)]">
              {tText(q.question, lang)}
            </h2>

            <div className="mt-5 grid gap-3">
              {tList(q.options, lang).map((opt, idx) => {
                const chosen = selectedOption === idx;
                const isCorrect = idx === q.correctIndex;
                let cls =
                  'border-[var(--ps-border-strong)] bg-[var(--ps-surface)] text-[var(--ps-text)]';
                if (selectedOption !== null) {
                  if (isCorrect) {
                    cls =
                      'border-[var(--ps-success)] bg-[var(--ps-surface-green)] text-[var(--ps-success)]';
                  } else if (chosen) {
                    cls =
                      'border-[var(--ps-accent)] bg-[var(--ps-surface-amber)] text-[var(--ps-text)]';
                  }
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={selectedOption !== null}
                    onClick={() => handleChoose(idx)}
                    className={`min-h-[56px] w-full rounded-xl border-2 px-5 py-3.5 text-left text-lg font-bold transition-colors hover:bg-[var(--ps-surface-teal)] disabled:cursor-default ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedOption !== null && (
              <div
                aria-live="polite"
                className={`mt-5 space-y-3 rounded-xl border-2 p-5 ${
                  selectedOption === q.correctIndex
                    ? 'border-[var(--ps-success)] bg-[var(--ps-surface-green)]'
                    : 'border-[var(--ps-accent)] bg-[var(--ps-surface-amber)]'
                }`}
              >
                <p className="text-lg font-bold text-[var(--ps-text)]">
                  {selectedOption === q.correctIndex
                    ? ui.smartphone.correctFeedback
                    : ui.smartphone.incorrectFeedback}
                </p>
                <p className="text-base text-[var(--ps-text)]">
                  {tText(q.explanation, lang)}
                </p>
                <button type="button" onClick={handleNext} className="ps-btn-primary">
                  <span>
                    {questionIdx < total - 1
                      ? ui.quizzes.nextQuestionBtn
                      : ui.quizzes.finishQuizBtn}
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            )}
          </section>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageBanner
        title={ui.quizzes.pageTitle}
        subtitle={ui.quizzes.pageSubtitle}
        speakContent={`${ui.quizzes.pageTitle}. ${ui.quizzes.pageSubtitle}`}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {QUIZ_MODULES.map((mod) => {
          const prevScore = progress.quizScores[mod.id];
          return (
            <article key={mod.id} className="ps-card flex flex-col justify-between p-6">
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ps-surface-amber)] text-[var(--ps-accent)]">
                    <BookOpen className="h-5 w-5" aria-hidden="true" />
                  </span>
                  {prevScore && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ps-surface-green)] px-3 py-1 text-xs font-bold text-[var(--ps-success)]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      {ui.quizzes.bestScoreLabel} {prevScore.score}/{prevScore.total}
                    </span>
                  )}
                </div>

                <h2 className="text-xl font-bold text-[var(--ps-text)]">
                  {tText(mod.title, lang)}
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[var(--ps-text-muted)]">
                  {tText(mod.description, lang)}
                </p>
                <p className="mt-3 text-sm font-bold text-[var(--ps-primary)]">
                  {tText(mod.badgeHint, lang)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveQuizId(mod.id);
                  navigate('quizzes', mod.id);
                }}
                className="ps-btn-primary mt-5 w-full justify-between"
              >
                <span>
                  {prevScore ? ui.quizzes.retryQuizBtn : ui.quizzes.startQuizBtn}
                </span>
                <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
};
