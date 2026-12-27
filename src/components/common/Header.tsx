import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Contrast,
  Globe,
  HelpCircle,
  Home,
  IndianRupee,
  Menu,
  MessageCircle,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
  Type,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Language, PageId, TextSize } from '../../types';

const LANG_OPTIONS: Array<{ value: Language; label: string }> = [
  { value: 'en', label: 'English' },
  { value: 'hi', label: 'हिन्दी' },
  { value: 'kn', label: 'ಕನ್ನಡ' },
];

export const Header: React.FC = () => {
  const {
    page,
    navigate,
    preferences,
    setLanguage,
    setTextSize,
    toggleHighContrast,
    toggleReducedMotion,
    ui,
  } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ id: PageId; label: string; icon: React.ReactNode }> = [
    { id: 'home', label: ui.nav.home, icon: <Home className="h-5 w-5 shrink-0" aria-hidden="true" /> },
    {
      id: 'smartphone',
      label: ui.nav.smartphone,
      icon: <Smartphone className="h-5 w-5 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'whatsapp',
      label: ui.nav.whatsapp,
      icon: <MessageCircle className="h-5 w-5 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'payments',
      label: ui.nav.payments,
      icon: <IndianRupee className="h-5 w-5 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'scams',
      label: ui.nav.scams,
      icon: <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'scam-simulator',
      label: ui.nav.scamSimulator,
      icon: <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'phone-simulator',
      label: ui.nav.phoneSimulator,
      icon: <Phone className="h-5 w-5 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'quizzes',
      label: ui.nav.quizzes,
      icon: <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />,
    },
    {
      id: 'progress',
      label: ui.nav.progress,
      icon: <Award className="h-5 w-5 shrink-0" aria-hidden="true" />,
    },
  ];

  const handleNav = (id: PageId) => {
    navigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="border-b-2 border-[var(--ps-border)] bg-[var(--ps-surface)]">
      <a href="#main-content" className="skip-link">
        {ui.skipToContent}
      </a>

      {/* Comfort & Language Bar */}
      <div
        className="border-b border-[var(--ps-border)] bg-[var(--ps-surface-alt)] px-4 py-2.5"
        role="region"
        aria-label={ui.controls.accessibilityTitle}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          {/* Language selector */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--ps-text)]">
              <Globe className="h-4 w-4 shrink-0 text-[var(--ps-primary)]" aria-hidden="true" />
              {ui.controls.languageLabel}:
            </span>
            <div className="inline-flex flex-wrap gap-1.5" role="group" aria-label={ui.controls.languageLabel}>
              {LANG_OPTIONS.map((opt) => {
                const active = preferences.language === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setLanguage(opt.value)}
                    aria-pressed={active}
                    className={`min-h-[44px] rounded-lg border-2 px-3 py-1.5 text-sm font-bold transition-colors ${
                      active
                        ? 'border-[var(--ps-primary)] bg-[var(--ps-primary)] text-[var(--ps-primary-text)]'
                        : 'border-[var(--ps-border-strong)] bg-[var(--ps-surface)] text-[var(--ps-text)] hover:bg-[var(--ps-surface-teal)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reading & Contrast Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={ui.controls.textSizeLabel}>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-[var(--ps-text)]">
                <Type className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{ui.controls.textSizeLabel}:</span>
              </span>
              {(['normal', 'large', 'xlarge'] as TextSize[]).map((sz) => {
                const active = preferences.textSize === sz;
                const label =
                  sz === 'normal'
                    ? ui.controls.textNormal
                    : sz === 'large'
                      ? ui.controls.textLarge
                      : ui.controls.textXLarge;
                return (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setTextSize(sz)}
                    aria-pressed={active}
                    className={`min-h-[44px] rounded-lg border-2 px-3 py-1.5 text-sm font-bold ${
                      active
                        ? 'border-[var(--ps-primary)] bg-[var(--ps-primary)] text-[var(--ps-primary-text)]'
                        : 'border-[var(--ps-border-strong)] bg-[var(--ps-surface)] text-[var(--ps-text)]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={toggleHighContrast}
              aria-pressed={preferences.highContrast}
              className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-lg border-2 px-3 py-1.5 text-sm font-bold ${
                preferences.highContrast
                  ? 'border-black bg-black text-white'
                  : 'border-[var(--ps-border-strong)] bg-[var(--ps-surface)] text-[var(--ps-text)]'
              }`}
            >
              <Contrast className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                {preferences.highContrast ? ui.controls.highContrastOn : ui.controls.highContrastOff}
              </span>
            </button>

            <button
              type="button"
              onClick={toggleReducedMotion}
              aria-pressed={preferences.reducedMotion}
              className={`min-h-[44px] inline-flex items-center gap-1.5 rounded-lg border-2 px-3 py-1.5 text-sm font-bold ${
                preferences.reducedMotion
                  ? 'border-[var(--ps-primary)] bg-[var(--ps-surface-teal)] text-[var(--ps-text)]'
                  : 'border-[var(--ps-border-strong)] bg-[var(--ps-surface)] text-[var(--ps-text)]'
              }`}
            >
              <span>{ui.controls.reducedMotion}: {preferences.reducedMotion ? 'On' : 'Off'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Brand + Emergency Help Button */}
      <div className="mx-auto max-w-6xl px-4 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className="flex items-center gap-3 text-left no-underline"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--ps-primary)] text-[var(--ps-primary-text)] shadow-sm">
              <ShieldCheck className="h-7 w-7" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xl font-bold leading-tight text-[var(--ps-text)] sm:text-2xl">
                {ui.brandName}
              </span>
              <span className="block text-sm font-medium text-[var(--ps-text-muted)]">
                {ui.tagline}
              </span>
            </span>
          </a>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => handleNav('help')}
              className={`min-h-[48px] inline-flex items-center gap-2 rounded-xl border-2 px-4 py-2.5 text-base font-bold transition-colors ${
                page === 'help'
                  ? 'border-[var(--ps-danger)] bg-[var(--ps-danger)] text-white'
                  : 'border-[var(--ps-danger)] bg-[var(--ps-surface-red)] text-[var(--ps-danger)] hover:bg-[var(--ps-danger)] hover:text-white'
              }`}
            >
              <HelpCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{ui.nav.help}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="primary-navigation"
              className="ps-btn-secondary lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5 shrink-0" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 shrink-0" aria-hidden="true" />
              )}
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Navigation Links */}
        <nav
          id="primary-navigation"
          aria-label="Primary sections"
          className={`mt-4 ${mobileMenuOpen ? 'block' : 'hidden'} lg:block`}
        >
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:flex lg:flex-wrap">
            {navItems.map((item) => {
              const isActive = page === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.id === 'home' ? '#/' : `#/${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.id);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`min-h-[48px] flex items-center gap-2 rounded-xl border-2 px-3.5 py-2 text-base font-bold no-underline transition-colors ${
                      isActive
                        ? 'border-[var(--ps-primary)] bg-[var(--ps-primary)] text-[var(--ps-primary-text)]'
                        : 'border-[var(--ps-border)] bg-[var(--ps-bg)] text-[var(--ps-text)] hover:border-[var(--ps-primary)] hover:bg-[var(--ps-surface-teal)]'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </header>
  );
};
