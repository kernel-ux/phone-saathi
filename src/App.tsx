import React, { Component, Suspense, lazy } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Header } from './components/common/Header';
import { Footer } from './components/common/Footer';
import { HomePage } from './components/home/HomePage';

const SmartphoneAcademy = lazy(() =>
  import('./components/smartphone/SmartphoneAcademy').then((m) => ({
    default: m.SmartphoneAcademy,
  }))
);
const WhatsAppHub = lazy(() =>
  import('./components/whatsapp/WhatsAppHub').then((m) => ({
    default: m.WhatsAppHub,
  }))
);
const DigitalPaymentsHub = lazy(() =>
  import('./components/payments/DigitalPaymentsHub').then((m) => ({
    default: m.DigitalPaymentsHub,
  }))
);
const ScamAwarenessHub = lazy(() =>
  import('./components/scams/ScamAwarenessHub').then((m) => ({
    default: m.ScamAwarenessHub,
  }))
);
const ScamSimulator = lazy(() =>
  import('./components/scams/ScamSimulator').then((m) => ({
    default: m.ScamSimulator,
  }))
);
const PracticalPhoneSimulator = lazy(() =>
  import('./components/simulator/PracticalPhoneSimulator').then((m) => ({
    default: m.PracticalPhoneSimulator,
  }))
);
const QuizCenter = lazy(() =>
  import('./components/quiz/QuizCenter').then((m) => ({
    default: m.QuizCenter,
  }))
);
const ProgressDashboard = lazy(() =>
  import('./components/progress/ProgressDashboard').then((m) => ({
    default: m.ProgressDashboard,
  }))
);
const NeedHelpPage = lazy(() =>
  import('./components/help/NeedHelpPage').then((m) => ({
    default: m.NeedHelpPage,
  }))
);

interface ErrorBoundaryState {
  hasError: boolean;
}

class SafeBoundary extends Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div role="alert" className="ps-card mx-auto my-8 max-w-xl p-8 text-center">
          <h2 className="text-2xl font-bold text-[var(--ps-text)]">
            Something went wrong gently
          </h2>
          <p className="mt-2 text-base text-[var(--ps-text-muted)]">
            Please press the button below to return safely to the Home screen. Nothing was lost.
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false });
              window.location.hash = '#/';
            }}
            className="ps-btn-primary mt-5"
          >
            Return Home
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const LoadingCard: React.FC = () => (
  <div
    role="status"
    aria-live="polite"
    className="ps-card mx-auto my-8 max-w-xl p-8 text-center text-lg font-bold text-[var(--ps-primary)]"
  >
    Opening learning section...
  </div>
);

const MainShell: React.FC = () => {
  const { page } = useApp();

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage />;
      case 'smartphone':
        return <SmartphoneAcademy />;
      case 'whatsapp':
        return <WhatsAppHub />;
      case 'payments':
        return <DigitalPaymentsHub />;
      case 'scams':
        return <ScamAwarenessHub />;
      case 'scam-simulator':
        return <ScamSimulator />;
      case 'phone-simulator':
        return <PracticalPhoneSimulator />;
      case 'quizzes':
        return <QuizCenter />;
      case 'progress':
        return <ProgressDashboard />;
      case 'help':
        return <NeedHelpPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--ps-bg)] text-[var(--ps-text)]">
      <Header />
      <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:py-8">
        <SafeBoundary>
          <Suspense fallback={<LoadingCard />}>{renderPage()}</Suspense>
        </SafeBoundary>
      </main>
      <Footer />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <MainShell />
    </AppProvider>
  );
}

export default App;
