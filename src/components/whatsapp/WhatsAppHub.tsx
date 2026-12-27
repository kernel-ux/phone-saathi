import React, { useState } from 'react';
import { CheckCircle2, MessageCircle, PlayCircle, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { WHATSAPP_LESSONS } from '../../data/whatsappLessons';
import { tList, tText } from '../../i18n';
import { PageBanner } from '../common/PageBanner';
import { SpeakButton } from '../common/SpeakButton';
import { WhatsAppSimulator } from './WhatsAppSimulator';

export const WhatsAppHub: React.FC = () => {
  const { preferences, progress, markWhatsAppLessonCompleted, ui } = useApp();
  const lang = preferences.language;
  const [activeTab, setActiveTab] = useState<'lessons' | 'simulator'>('lessons');

  return (
    <div className="space-y-6">
      <PageBanner
        title={ui.whatsapp.pageTitle}
        subtitle={ui.whatsapp.pageSubtitle}
        speakContent={`${ui.whatsapp.pageTitle}. ${ui.whatsapp.pageSubtitle}`}
      />

      {/* Mode Switch Tabs */}
      <div className="flex flex-wrap gap-3" role="tablist" aria-label="WhatsApp learning modes">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'lessons'}
          onClick={() => setActiveTab('lessons')}
          className={activeTab === 'lessons' ? 'ps-btn-primary text-lg' : 'ps-btn-secondary text-lg'}
        >
          <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{ui.whatsapp.lessonsTab}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'simulator'}
          onClick={() => setActiveTab('simulator')}
          className={activeTab === 'simulator' ? 'ps-btn-primary text-lg' : 'ps-btn-secondary text-lg'}
        >
          <PlayCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{ui.whatsapp.simulatorTab}</span>
        </button>
      </div>

      {activeTab === 'simulator' ? (
        <WhatsAppSimulator />
      ) : (
        <div className="space-y-5">
          {WHATSAPP_LESSONS.map((lesson) => {
            const done = progress.completedWhatsAppLessons.includes(lesson.id);
            const lessonSpeech = [
              tText(lesson.title, lang),
              tText(lesson.summary, lang),
              ...tList(lesson.steps, lang),
              tText(lesson.safetyTip, lang),
            ].join('. ');

            return (
              <article key={lesson.id} className="ps-card p-6 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-[var(--ps-text)] sm:text-2xl">
                      {tText(lesson.title, lang)}
                    </h2>
                    <p className="mt-1.5 text-base leading-relaxed text-[var(--ps-text-muted)]">
                      {tText(lesson.summary, lang)}
                    </p>
                  </div>
                  <SpeakButton text={lessonSpeech} compact />
                </div>

                <ol className="mt-4 space-y-2.5 pl-1">
                  {tList(lesson.steps, lang).map((step, i) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 rounded-xl border border-[var(--ps-border)] bg-[var(--ps-bg)] p-3.5 text-base text-[var(--ps-text)]"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--ps-primary)] text-sm font-bold text-[var(--ps-primary-text)]">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-4 rounded-xl border border-[var(--ps-border)] bg-[var(--ps-surface-amber)] p-4">
                  <p className="flex items-start gap-2 text-base font-bold text-[var(--ps-text)]">
                    <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ps-accent)]" aria-hidden="true" />
                    <span>
                      {ui.whatsapp.safetyNoteLabel}: {tText(lesson.safetyTip, lang)}
                    </span>
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setActiveTab('simulator')}
                    className="ps-btn-secondary"
                  >
                    <PlayCircle className="h-5 w-5 shrink-0 text-[var(--ps-primary)]" aria-hidden="true" />
                    <span>{tText(lesson.tryInSimulatorPrompt, lang)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      markWhatsAppLessonCompleted(lesson.id, tText(lesson.title, lang))
                    }
                    className={done ? 'ps-btn-secondary' : 'ps-btn-primary'}
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{done ? ui.whatsapp.learnedBadge : ui.whatsapp.markLearnedBtn}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
