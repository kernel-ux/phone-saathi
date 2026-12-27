import React from 'react';
import { ArrowLeft, Home } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { SpeakButton } from './SpeakButton';

interface PageBannerProps {
  title: string;
  subtitle: string;
  speakContent?: string;
  onCustomBack?: () => void;
  customBackLabel?: string;
}

export const PageBanner: React.FC<PageBannerProps> = ({
  title,
  subtitle,
  speakContent,
  onCustomBack,
  customBackLabel,
}) => {
  const { goBack, navigate, ui } = useApp();

  return (
    <section className="mb-8 rounded-2xl border border-[var(--ps-border)] bg-[var(--ps-surface)] p-5 shadow-sm sm:p-7">
      <div className="mb-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={onCustomBack ?? goBack}
          className="ps-btn-secondary"
        >
          <ArrowLeft className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{customBackLabel ?? ui.controls.back}</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="ps-btn-secondary"
        >
          <Home className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{ui.controls.backToHome}</span>
        </button>
        {speakContent && <SpeakButton text={speakContent} />}
      </div>

      <h1 className="text-2xl font-bold tracking-tight text-[var(--ps-text)] sm:text-3xl">
        {title}
      </h1>
      <p className="mt-2 max-w-3xl text-base leading-relaxed text-[var(--ps-text-muted)] sm:text-lg">
        {subtitle}
      </p>
    </section>
  );
};
