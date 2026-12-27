import React from 'react';
import { ArrowRight, CheckCircle2, IndianRupee, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PAYMENT_SAFETY_TOPICS } from '../../data/paymentSafety';
import { tList, tText } from '../../i18n';
import { PageBanner } from '../common/PageBanner';
import { SpeakButton } from '../common/SpeakButton';

export const DigitalPaymentsHub: React.FC = () => {
  const { navigate, preferences, progress, markPaymentTopicCompleted, ui } = useApp();
  const lang = preferences.language;

  return (
    <div className="space-y-6">
      <PageBanner
        title={ui.payments.pageTitle}
        subtitle={ui.payments.pageSubtitle}
        speakContent={`${ui.payments.pageTitle}. ${ui.payments.goldenRuleTitle}. ${ui.payments.goldenRuleBody}`}
      />

      {/* Educational Notice */}
      <div
        role="note"
        className="flex flex-wrap items-center gap-3 rounded-2xl border-2 border-[var(--ps-primary)] bg-[var(--ps-surface-teal)] p-4"
      >
        <ShieldCheck className="h-6 w-6 shrink-0 text-[var(--ps-primary)]" aria-hidden="true" />
        <p className="text-base font-bold text-[var(--ps-text)]">{ui.payments.simWarning}</p>
      </div>

      {/* Golden Rule Highlight */}
      <section className="ps-card border-2 border-[var(--ps-accent)] bg-[var(--ps-surface-amber)] p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-[var(--ps-accent)] p-3 text-white">
              <IndianRupee className="h-7 w-7" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[var(--ps-text)]">
                {ui.payments.goldenRuleTitle}
              </h2>
              <p className="mt-2 max-w-3xl text-lg leading-relaxed text-[var(--ps-text)]">
                {ui.payments.goldenRuleBody}
              </p>
            </div>
          </div>
          <SpeakButton text={`${ui.payments.goldenRuleTitle}. ${ui.payments.goldenRuleBody}`} compact />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate('scam-simulator', 'C')}
            className="ps-btn-primary"
          >
            <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>{ui.payments.tryUpiSimBtn}</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => navigate('scam-simulator', 'E')}
            className="ps-btn-secondary"
          >
            <span>{ui.payments.tryQrSimBtn}</span>
            <ArrowRight className="h-5 w-5 shrink-0" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Topics */}
      <section className="space-y-5">
        <h2 className="text-2xl font-bold text-[var(--ps-text)]">{ui.payments.topicsHeading}</h2>

        <div className="grid gap-5 md:grid-cols-2">
          {PAYMENT_SAFETY_TOPICS.map((topic) => {
            const done = progress.completedPaymentTopics.includes(topic.id);
            const speech = [
              tText(topic.title, lang),
              tText(topic.summary, lang),
              ...tList(topic.points, lang),
              tText(topic.exampleNote, lang),
            ].join('. ');

            return (
              <article key={topic.id} className="ps-card flex flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="text-xl font-bold text-[var(--ps-text)]">
                      {tText(topic.title, lang)}
                    </h3>
                    <SpeakButton text={speech} compact />
                  </div>
                  <p className="mt-2 text-base font-medium text-[var(--ps-text-muted)]">
                    {tText(topic.summary, lang)}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {tList(topic.points, lang).map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 rounded-xl bg-[var(--ps-bg)] p-3 text-base text-[var(--ps-text)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ps-primary)]"
                          aria-hidden="true"
                        />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-4 rounded-xl border border-[var(--ps-border)] bg-[var(--ps-surface-green)] p-3 text-sm font-bold text-[var(--ps-success)]">
                    {tText(topic.exampleNote, lang)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    markPaymentTopicCompleted(topic.id, tText(topic.title, lang))
                  }
                  className={`mt-5 w-full ${done ? 'ps-btn-secondary' : 'ps-btn-primary'}`}
                >
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <span>{done ? ui.payments.completedText : ui.payments.markReadBtn}</span>
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
};
