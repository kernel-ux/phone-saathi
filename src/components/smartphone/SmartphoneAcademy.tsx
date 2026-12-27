import React, { useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Smartphone } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SMARTPHONE_LESSONS } from '../../data/smartphoneLessons';
import { tText } from '../../i18n';
import { PageBanner } from '../common/PageBanner';
import { LessonRunner } from './LessonRunner';
import type { SmartphoneLesson } from '../../types';

export const SmartphoneAcademy: React.FC = () => {
  const { selectedItemId, navigate, preferences, progress, ui } = useApp();
  const lang = preferences.language;
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [activeLessonId, setActiveLessonId] = useState<string | undefined>(selectedItemId);

  useEffect(() => {
    setActiveLessonId(selectedItemId);
  }, [selectedItemId]);

  const activeLesson: SmartphoneLesson | undefined = activeLessonId
    ? SMARTPHONE_LESSONS.find((l) => l.id === activeLessonId)
    : undefined;

  if (activeLesson) {
    const idx = SMARTPHONE_LESSONS.findIndex((l) => l.id === activeLesson.id);
    const nextLesson = SMARTPHONE_LESSONS[idx + 1];
    return (
      <LessonRunner
        lesson={activeLesson}
        hasNext={Boolean(nextLesson)}
        onBackToList={() => {
          setActiveLessonId(undefined);
          navigate('smartphone');
        }}
        onNextLesson={() => {
          if (nextLesson) {
            setActiveLessonId(nextLesson.id);
            navigate('smartphone', nextLesson.id);
          }
        }}
      />
    );
  }

  const categories = [
    { id: 'all', label: ui.smartphone.allCategories },
    { id: 'basics', label: ui.smartphone.catBasics },
    { id: 'controls', label: ui.smartphone.catControls },
    { id: 'connectivity', label: ui.smartphone.catConnectivity },
    { id: 'communication', label: ui.smartphone.catCommunication },
    { id: 'camera', label: ui.smartphone.catCamera },
    { id: 'safety', label: ui.smartphone.catSafety },
  ];

  const filteredLessons =
    categoryFilter === 'all'
      ? SMARTPHONE_LESSONS
      : SMARTPHONE_LESSONS.filter((l) => l.category === categoryFilter);

  return (
    <div className="space-y-6">
      <PageBanner
        title={ui.smartphone.pageTitle}
        subtitle={ui.smartphone.pageSubtitle}
        speakContent={`${ui.smartphone.pageTitle}. ${ui.smartphone.pageSubtitle}`}
      />

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Lesson categories">
        {categories.map((cat) => {
          const active = categoryFilter === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategoryFilter(cat.id)}
              aria-pressed={active}
              className={`min-h-[46px] rounded-xl border-2 px-4 py-2 text-base font-bold ${
                active
                  ? 'border-[var(--ps-primary)] bg-[var(--ps-primary)] text-[var(--ps-primary-text)]'
                  : 'border-[var(--ps-border-strong)] bg-[var(--ps-surface)] text-[var(--ps-text)] hover:bg-[var(--ps-surface-teal)]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Lessons Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredLessons.map((lesson) => {
          const isCompleted = progress.completedSmartphoneLessons.includes(lesson.id);
          const isInProgress = progress.inProgressSmartphoneLessons.includes(lesson.id);

          return (
            <article
              key={lesson.id}
              className="ps-card flex flex-col justify-between p-6"
            >
              <div>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--ps-surface-teal)] text-[var(--ps-primary)]">
                    <Smartphone className="h-5 w-5" aria-hidden="true" />
                  </span>

                  {isCompleted ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ps-surface-green)] px-3 py-1 text-xs font-bold text-[var(--ps-success)]">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      {ui.smartphone.completedBadge}
                    </span>
                  ) : isInProgress ? (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--ps-surface-amber)] px-3 py-1 text-xs font-bold text-[var(--ps-accent)]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                      {ui.smartphone.inProgressBadge}
                    </span>
                  ) : null}
                </div>

                <h2 className="text-xl font-bold text-[var(--ps-text)]">
                  {tText(lesson.title, lang)}
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[var(--ps-text-muted)]">
                  {tText(lesson.summary, lang)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setActiveLessonId(lesson.id);
                  navigate('smartphone', lesson.id);
                }}
                className={`mt-5 w-full justify-between ${
                  isCompleted ? 'ps-btn-secondary' : 'ps-btn-primary'
                }`}
              >
                <span>
                  {isCompleted ? ui.smartphone.reviewLesson : ui.smartphone.startLesson}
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
