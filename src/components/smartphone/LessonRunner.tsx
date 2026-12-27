import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';
import type { SmartphoneLesson } from '../../types';
import { useApp } from '../../context/AppContext';
import { tList, tText } from '../../i18n';
import { PageBanner } from '../common/PageBanner';
import { SpeakButton } from '../common/SpeakButton';
import { LessonPhoneDemo } from './LessonPhoneDemo';

interface LessonRunnerProps {
  lesson: SmartphoneLesson;
  hasNext: boolean;
  onBackToList: () => void;
  onNextLesson: () => void;
}

export const LessonRunner: React.FC<LessonRunnerProps> = ({
  lesson,
  hasNext,
  onBackToList,
  onNextLesson,
}) => {
  const {
    preferences,
    ui,
    progress,
    markSmartphoneLessonStarted,
    markSmartphoneLessonCompleted,
  } = useApp();
  const lang = preferences.language;

  const [stepIdx, setStepIdx] = useState(0);
  const [practiceCompleted, setPracticeCompleted] = useState(false);
  const [showWhatHappened, setShowWhatHappened] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(false);

  const isAlreadyCompleted = progress.completedSmartphoneLessons.includes(lesson.id);

  useEffect(() => {
    setStepIdx(0);
    setPracticeCompleted(false);
    setShowWhatHappened(false);
    setSelectedAnswer(null);
    setQuizCorrect(false);
    markSmartphoneLessonStarted(lesson.id, tText(lesson.title, lang));
  }, [lesson.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const currentStep = lesson.steps[stepIdx];
  const activeTarget = practiceCompleted ? '' : currentStep?.highlightTarget ?? '';

  const advanceStep = () => {
    setShowWhatHappened(true);
    if (stepIdx < lesson.steps.length - 1) {
      setStepIdx((prev) => prev + 1);
    } else {
      setPracticeCompleted(true);
    }
  };

  const handlePhoneTarget = (target: string) => {
    if (practiceCompleted) return;
    if (currentStep && target === currentStep.highlightTarget) {
      advanceStep();
    }
  };

  const handleRepeat = () => {
    setStepIdx(0);
    setPracticeCompleted(false);
    setShowWhatHappened(false);
    setSelectedAnswer(null);
    setQuizCorrect(false);
  };

  const handleAnswer = (index: number) => {
    setSelectedAnswer(index);
    if (index === lesson.knowledgeCheck.correctIndex) {
      setQuizCorrect(true);
      markSmartphoneLessonCompleted(lesson.id, tText(lesson.title, lang));
    }
  };

  const fullLessonSpeech = [
    tText(lesson.title, lang),
    tText(lesson.simpleExplanation, lang),
    ...lesson.steps.map((s) => tText(s.instruction, lang)),
  ].join('. ');

  const stepSpeech = currentStep
    ? `${ui.smartphone.stepLabel} ${stepIdx + 1}. ${tText(currentStep.instruction, lang)}`
    : '';

  return (
    <div className="space-y-6">
      <PageBanner
        title={tText(lesson.title, lang)}
        subtitle={tText(lesson.summary, lang)}
        speakContent={fullLessonSpeech}
        onCustomBack={onBackToList}
        customBackLabel={ui.smartphone.backToListBtn}
      />

      {/* 1. What you will learn & 2. Simple Explanation */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="ps-card p-6">
          <h2 className="text-xl font-bold text-[var(--ps-text)]">
            {ui.smartphone.whatYouLearn}
          </h2>
          <ul className="mt-3 space-y-2.5 text-base text-[var(--ps-text)]">
            {tList(lesson.whatYouWillLearn, lang).map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-1 h-5 w-5 shrink-0 text-[var(--ps-success)]"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="ps-card bg-[var(--ps-surface-teal)] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-bold text-[var(--ps-text)]">
              {ui.smartphone.simpleMeaning}
            </h2>
            <SpeakButton text={tText(lesson.simpleExplanation, lang)} compact />
          </div>
          <p className="mt-3 text-lg leading-relaxed text-[var(--ps-text)]">
            {tText(lesson.simpleExplanation, lang)}
          </p>
        </section>
      </div>

      {/* 3-7. Step-by-step Interactive Practice Simulation */}
      <section className="ps-card p-6 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-bold text-[var(--ps-text)]">
            {ui.smartphone.stepByStepTitle}
          </h2>
          <button type="button" onClick={handleRepeat} className="ps-btn-secondary">
            <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{ui.smartphone.repeatLessonBtn}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Step Instructions Column */}
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <ol className="space-y-3">
              {lesson.steps.map((step, idx) => {
                const isDone = practiceCompleted || idx < stepIdx;
                const isCurrent = !practiceCompleted && idx === stepIdx;
                return (
                  <li
                    key={step.id}
                    className={`rounded-xl border-2 p-4 transition-colors ${
                      isCurrent
                        ? 'border-[var(--ps-accent)] bg-[var(--ps-surface-amber)]'
                        : isDone
                          ? 'border-[var(--ps-success)] bg-[var(--ps-surface-green)]'
                          : 'border-[var(--ps-border)] bg-[var(--ps-bg)] opacity-85'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-bold uppercase tracking-wide text-[var(--ps-primary)]">
                        {ui.smartphone.stepLabel} {idx + 1} {ui.smartphone.ofLabel}{' '}
                        {lesson.steps.length}
                      </span>
                      {isDone && (
                        <CheckCircle2
                          className="h-5 w-5 shrink-0 text-[var(--ps-success)]"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                    <p className="mt-1.5 text-lg font-bold text-[var(--ps-text)]">
                      {tText(step.instruction, lang)}
                    </p>
                    {(isDone || (showWhatHappened && idx === stepIdx - 1)) && (
                      <p className="mt-2 rounded-lg bg-white/80 p-2.5 text-base text-[var(--ps-text)]">
                        <strong>{ui.smartphone.whatHappensTitle} </strong>
                        {tText(step.whatHappensNext, lang)}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>

            {!practiceCompleted && currentStep ? (
              <div className="rounded-xl border border-[var(--ps-border)] bg-[var(--ps-bg)] p-4">
                <p className="text-base text-[var(--ps-text-muted)]">
                  {ui.smartphone.practiceHint}
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <button type="button" onClick={advanceStep} className="ps-btn-primary">
                    <span>{tText(currentStep.actionLabel, lang)}</span>
                    <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                  </button>
                  <SpeakButton text={stepSpeech} compact />
                </div>
              </div>
            ) : (
              <div
                className="rounded-xl border-2 border-[var(--ps-success)] bg-[var(--ps-surface-green)] p-4"
                aria-live="polite"
              >
                <p className="flex items-center gap-2 text-lg font-bold text-[var(--ps-success)]">
                  <Sparkles className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>Practice steps complete! Now try the quick check below.</span>
                </p>
              </div>
            )}
          </div>

          {/* Interactive Practice Phone Column */}
          <div className="flex min-w-0 justify-center lg:col-span-6">
            <LessonPhoneDemo
              demoType={lesson.demoType}
              activeTarget={activeTarget}
              currentStepIndex={stepIdx}
              onTargetActivated={handlePhoneTarget}
            />
          </div>
        </div>
      </section>

      {/* 8-10. Simple Knowledge Check + Positive Feedback */}
      <section className="ps-card p-6 sm:p-8" aria-labelledby="knowledge-check-heading">
        <div className="flex items-center gap-2.5">
          <HelpCircle className="h-6 w-6 shrink-0 text-[var(--ps-primary)]" aria-hidden="true" />
          <h2 id="knowledge-check-heading" className="text-2xl font-bold text-[var(--ps-text)]">
            {ui.smartphone.markCompleteTitle}
          </h2>
        </div>

        <p className="mt-3 text-xl font-bold text-[var(--ps-text)]">
          {tText(lesson.knowledgeCheck.question, lang)}
        </p>

        <div className="mt-4 grid gap-3">
          {tList(lesson.knowledgeCheck.options, lang).map((opt, idx) => {
            const chosen = selectedAnswer === idx;
            const isRight = idx === lesson.knowledgeCheck.correctIndex;
            let btnStyle = 'border-[var(--ps-border-strong)] bg-[var(--ps-surface)] text-[var(--ps-text)]';
            if (chosen && isRight) {
              btnStyle = 'border-[var(--ps-success)] bg-[var(--ps-surface-green)] text-[var(--ps-success)]';
            } else if (chosen && !isRight) {
              btnStyle = 'border-[var(--ps-accent)] bg-[var(--ps-surface-amber)] text-[var(--ps-text)]';
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleAnswer(idx)}
                className={`min-h-[54px] w-full rounded-xl border-2 px-5 py-3.5 text-left text-lg font-bold transition-colors hover:bg-[var(--ps-surface-teal)] ${btnStyle}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selectedAnswer !== null && (
          <div
            aria-live="polite"
            className={`mt-5 rounded-xl border-2 p-5 ${
              selectedAnswer === lesson.knowledgeCheck.correctIndex
                ? 'border-[var(--ps-success)] bg-[var(--ps-surface-green)]'
                : 'border-[var(--ps-accent)] bg-[var(--ps-surface-amber)]'
            }`}
          >
            <p className="text-lg font-bold text-[var(--ps-text)]">
              {selectedAnswer === lesson.knowledgeCheck.correctIndex
                ? ui.smartphone.correctFeedback
                : ui.smartphone.incorrectFeedback}
            </p>
            <p className="mt-1.5 text-base text-[var(--ps-text)]">
              {tText(lesson.knowledgeCheck.explanation, lang)}
            </p>
          </div>
        )}

        {(quizCorrect || isAlreadyCompleted) && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border-2 border-[var(--ps-primary)] bg-[var(--ps-surface-teal)] p-5">
            <div className="flex items-center gap-2.5 text-lg font-bold text-[var(--ps-primary)]">
              <CheckCircle2 className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span>{ui.smartphone.lessonCompleteBanner}</span>
            </div>

            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={handleRepeat} className="ps-btn-secondary">
                <RotateCcw className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{ui.smartphone.repeatLessonBtn}</span>
              </button>

              {hasNext && (
                <button type="button" onClick={onNextLesson} className="ps-btn-primary">
                  <span>{ui.smartphone.nextLessonBtn}</span>
                  <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
