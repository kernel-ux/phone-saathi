import React from 'react';
import { HelpCircle, ShieldCheck } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Footer: React.FC = () => {
  const { navigate, ui } = useApp();

  return (
    <footer className="mt-14 border-t-2 border-[var(--ps-border)] bg-[var(--ps-surface)] px-4 py-8">
      <div className="mx-auto max-w-6xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-6 w-6 shrink-0 text-[var(--ps-primary)]" aria-hidden="true" />
            <span className="text-lg font-bold text-[var(--ps-text)]">{ui.brandName}</span>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('help')}
              className="ps-btn-secondary"
            >
              <HelpCircle className="h-5 w-5 shrink-0 text-[var(--ps-danger)]" aria-hidden="true" />
              <span>{ui.nav.help} (1930)</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('progress')}
              className="ps-btn-secondary"
            >
              <span>{ui.nav.progress}</span>
            </button>
          </div>
        </div>

        <div className="grid gap-4 rounded-xl border border-[var(--ps-border)] bg-[var(--ps-bg)] p-4 text-sm text-[var(--ps-text-muted)] md:grid-cols-2">
          <div className="space-y-2">
            <p className="font-bold text-[var(--ps-text)]">{ui.footer.madeFor}</p>
            <p>{ui.footer.privacyNote}</p>
          </div>
          <div className="space-y-2">
            <p>{ui.controls.languageDisclaimer}</p>
            <p>{ui.footer.openSourceNote}</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
