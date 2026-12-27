import React from 'react';
import {
  AlertTriangle,
  ExternalLink,
  FileText,
  HeartHandshake,
  Landmark,
  PhoneCall,
  PhoneOff,
  ShieldAlert,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { PageBanner } from '../common/PageBanner';
import { SpeakButton } from '../common/SpeakButton';

export const NeedHelpPage: React.FC = () => {
  const { ui } = useApp();

  const helpSteps = [
    {
      title: ui.help.step1Title,
      body: ui.help.step1Body,
      icon: <PhoneOff className="h-7 w-7 text-[var(--ps-danger)]" aria-hidden="true" />,
    },
    {
      title: ui.help.step2Title,
      body: ui.help.step2Body,
      icon: <PhoneCall className="h-7 w-7 text-[var(--ps-primary)]" aria-hidden="true" />,
    },
    {
      title: ui.help.step3Title,
      body: ui.help.step3Body,
      icon: <ShieldAlert className="h-7 w-7 text-[var(--ps-primary)]" aria-hidden="true" />,
    },
    {
      title: ui.help.step4Title,
      body: ui.help.step4Body,
      icon: <Landmark className="h-7 w-7 text-[var(--ps-accent)]" aria-hidden="true" />,
    },
    {
      title: ui.help.step5Title,
      body: ui.help.step5Body,
      icon: <FileText className="h-7 w-7 text-[var(--ps-primary)]" aria-hidden="true" />,
    },
    {
      title: ui.help.step6Title,
      body: ui.help.step6Body,
      icon: <HeartHandshake className="h-7 w-7 text-[var(--ps-success)]" aria-hidden="true" />,
    },
  ];

  const speechSummary = [
    ui.help.pageTitle,
    ui.help.urgentReminder,
    ...helpSteps.map((s) => `${s.title}. ${s.body}`),
  ].join('. ');

  return (
    <div className="space-y-6">
      <PageBanner
        title={ui.help.pageTitle}
        subtitle={ui.help.pageSubtitle}
        speakContent={speechSummary}
      />

      {/* Required Visible Reminder */}
      <section
        role="alert"
        className="ps-card border-2 border-[var(--ps-danger)] bg-[var(--ps-surface-red)] p-6"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle
              className="mt-0.5 h-8 w-8 shrink-0 text-[var(--ps-danger)]"
              aria-hidden="true"
            />
            <div>
              <p className="text-xl font-bold leading-snug text-[var(--ps-danger)]">
                {ui.help.urgentReminder}
              </p>
              <p className="mt-2 text-base font-medium text-[var(--ps-text)]">
                {ui.help.disclaimer}
              </p>
            </div>
          </div>
          <SpeakButton text={ui.help.urgentReminder} compact />
        </div>
      </section>

      {/* Big Clear 1930 Callout (Informational only — never auto-dials) */}
      <section className="ps-card bg-[var(--ps-surface-teal)] p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="text-sm font-bold uppercase tracking-wide text-[var(--ps-primary)]">
              24×7 India National Cyber Crime Helpline
            </span>
            <p className="text-4xl font-bold tracking-wider text-[var(--ps-text)] sm:text-5xl">
              1930
            </p>
            <p className="text-base text-[var(--ps-text-muted)]">
              Dial 1930 directly from your telephone keypad if financial fraud occurred.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-[var(--ps-primary)] bg-white p-4 text-base font-bold text-[var(--ps-text)]">
            <p>Portal: cybercrime.gov.in</p>
            <p className="mt-1">Telecom Fraud / Chakshu: sancharsaathi.gov.in</p>
          </div>
        </div>
      </section>

      {/* 6 Clear Action Steps */}
      <section aria-labelledby="help-steps-heading" className="space-y-4">
        <h2 id="help-steps-heading" className="text-2xl font-bold text-[var(--ps-text)]">
          {ui.help.stepsHeading}
        </h2>

        <div className="grid gap-5 md:grid-cols-2">
          {helpSteps.map((step) => (
            <article key={step.title} className="ps-card p-6">
              <div className="flex items-start gap-3">
                <div className="rounded-xl bg-[var(--ps-bg)] p-2.5">{step.icon}</div>
                <div>
                  <h3 className="text-xl font-bold text-[var(--ps-text)]">{step.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-[var(--ps-text-muted)]">
                    {step.body}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Verified Official Portals */}
      <section className="ps-card p-6 sm:p-8" aria-labelledby="official-portals-heading">
        <h2 id="official-portals-heading" className="text-2xl font-bold text-[var(--ps-text)]">
          {ui.help.portalsHeading}
        </h2>
        <p className="mt-1 text-base text-[var(--ps-text-muted)]">{ui.help.visitPortalNote}</p>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {ui.help.portalList.map((portal) => (
            <div
              key={portal.url}
              className="flex flex-col justify-between rounded-2xl border-2 border-[var(--ps-border)] bg-[var(--ps-bg)] p-5"
            >
              <div>
                <h3 className="text-xl font-bold text-[var(--ps-text)]">{portal.name}</h3>
                <p className="mt-2 text-base text-[var(--ps-text-muted)]">{portal.desc}</p>
              </div>
              <a
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ps-btn-primary mt-4 w-full justify-between no-underline"
              >
                <span>{portal.url}</span>
                <ExternalLink className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
