import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from '../../src/App';

describe('Phone Saathi Interactive Flows', () => {
  it('renders homepage welcome, 6 learning cards, continue section, tip, and family support', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', {
        name: /Learning to use your phone is easier than you think\./i,
      })
    ).toBeInTheDocument();
    expect(screen.getByText('Learn My Smartphone')).toBeInTheDocument();
    expect(screen.getByText('Learn WhatsApp')).toBeInTheDocument();
    expect(screen.getByText('Learn Digital Payments Safely')).toBeInTheDocument();
    expect(screen.getByText('Stay Safe From Scams')).toBeInTheDocument();
    expect(screen.getByText('Practice With Simulations')).toBeInTheDocument();
    expect(screen.getByText('Take a Safety Quiz')).toBeInTheDocument();
    expect(screen.getByText('Safety Tip of the Day')).toBeInTheDocument();
    expect(
      screen.getByText(/For Sons, Daughters & Grandchildren/i)
    ).toBeInTheDocument();
  });

  it('switches languages, text size, high contrast, and calm motion cleanly', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'हिन्दी' }));
    expect(document.documentElement.lang).toBe('hi');
    expect(
      screen.getByText(/फ़ोन चलाना सीखना आपकी सोच से कहीं अधिक आसान है।/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'ಕನ್ನಡ' }));
    expect(document.documentElement.lang).toBe('kn');
    expect(
      screen.getByText(/ನಿಮ್ಮ ಫೋನ್ ಬಳಸುವುದನ್ನು ಕಲಿಯುವುದು ನೀವು ಭಾವಿಸುವುದಕ್ಕಿಂತ ಸುಲಭ/i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'English' }));
    await user.click(screen.getByRole('button', { name: 'Extra Large' }));
    expect(document.documentElement.dataset.textSize).toBe('xlarge');

    await user.click(screen.getByRole('button', { name: /High Contrast/i }));
    expect(document.documentElement.dataset.highContrast).toBe('true');
  });

  it('handles Listen button safely when browser speech synthesis is unsupported', async () => {
    const user = userEvent.setup();
    const originalSpeech = window.speechSynthesis;
    Object.defineProperty(window, 'speechSynthesis', {
      value: undefined,
      configurable: true,
    });

    render(<App />);
    const listenButtons = screen.getAllByRole('button', { name: /^Listen$/i });
    await user.click(listenButtons[0]);
    expect(
      screen.getByText(/Voice reading is not available in this browser/i)
    ).toBeInTheDocument();

    Object.defineProperty(window, 'speechSynthesis', {
      value: originalSpeech,
      configurable: true,
    });
  });

  it('completes a smartphone lesson with interactive phone demo and persists completion', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /18 Guided Lessons/i }));
    const openLessons = await screen.findAllByRole('button', { name: /Open Lesson/i });
    await user.click(openLessons[0]);

    // Lesson 1 has 3 interactive steps
    await user.click(screen.getByRole('button', { name: /Check Top Status Bar/i }));
    await user.click(screen.getByRole('button', { name: /Tap Phone Icon/i }));
    await user.click(screen.getByRole('button', { name: /Press Home Button/i }));

    expect(
      screen.getByText(/Practice steps complete! Now try the quick check below\./i)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /At the top status bar corner/i }));
    expect(screen.getByText(/Well done! You understood that clearly\./i)).toBeInTheDocument();
    expect(
      screen.getByText(/Wonderful! You finished this lesson and saved your progress\./i)
    ).toBeInTheDocument();
  });

  it('runs WhatsApp Simulator messaging, photo sending, call, and blocking unknown sender', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /13 Lessons \+ Simulator/i }));
    const simTab = await screen.findByRole('tab', { name: /Interactive WhatsApp Practice/i });
    await user.click(simTab);

    expect(screen.getByText(/LEARNING SIMULATION — This is NOT the real WhatsApp app/i)).toBeInTheDocument();

    const input = screen.getByPlaceholderText(/Type a friendly practice message/i);
    await user.type(input, 'Good morning Ananya!');
    await user.click(screen.getByRole('button', { name: /^Send$/i }));
    expect(screen.getByText('Good morning Ananya!')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Send Practice Photo/i }));
    expect(screen.getByText('Garden Rose (Practice Photo)')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Video Call/i }));
    expect(screen.getByText(/Simulated Video Call Connected/i)).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /End Call/i }));

    await user.click(screen.getByRole('button', { name: /\+91 98000 00112 \(Unknown\)/i }));
    await user.click(screen.getByRole('button', { name: /Block Sender/i }));
    expect(screen.getByText(/You blocked this unknown sender!/i)).toBeInTheDocument();
  });

  it('runs Scam Simulator scenarios and explains red flags', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Phone & Scam Labs/i }));
    const suspBtn = await screen.findByRole('button', { name: /This looks suspicious\./i });
    await user.click(suspBtn);
    expect(screen.getByText(/Great Decision! You Stayed Safe\./i)).toBeInTheDocument();

    // Switch to Digital Arrest (G)
    await user.click(screen.getByRole('button', { name: /Simulation G: Digital Arrest Awareness/i }));
    await user.click(screen.getByRole('button', { name: /Hang up immediately/i }));
    expect(screen.getByText(/There is NO "Digital Arrest" in India/i)).toBeInTheDocument();
  });

  it('completes Practical Phone Simulator tasks and saves progress', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /Phone Practice/i }));
    const phoneBtn = await screen.findByRole('button', { name: /Phone & Contacts/i });
    await user.click(phoneBtn);
    await user.type(screen.getByPlaceholderText(/e\.g\. Dr\. Nair/i), 'Dr. Rao');
    await user.click(screen.getByRole('button', { name: /^Save Contact$/i }));
    expect(screen.getByText(/Contact saved on your practice phone!/i)).toBeInTheDocument();
  });

  it('completes a quiz, updates progress dashboard, and shows Emergency Help 1930 details', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: /6 Friendly Quizzes/i }));
    const startBtns = await screen.findAllByRole('button', { name: /Start Quiz/i });
    await user.click(startBtns[4]); // Scenario-Based Safety Quiz (2 questions)

    await user.click(screen.getByRole('button', { name: /Ignore and delete it/i }));
    await user.click(screen.getByRole('button', { name: /Next Question/i }));
    await user.click(screen.getByRole('button', { name: /Hang up and call your grandson/i }));
    await user.click(screen.getByRole('button', { name: /See My Result/i }));

    expect(screen.getByText('2 / 2')).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: /My Progress/i })[0]);
    expect(await screen.findByText(/First Lesson Completed/i)).toBeInTheDocument();
    expect(screen.getByText('Earned!')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^Need Help\?$/i }));
    expect(await screen.findByText('1930')).toBeInTheDocument();
    expect(
      screen.getByText(
        /If you have shared financial information or transferred money, contact your bank and report the incident as soon as possible\./i
      )
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /https:\/\/cybercrime\.gov\.in/i })).toHaveAttribute(
      'href',
      'https://cybercrime.gov.in'
    );
    expect(screen.getByRole('link', { name: /https:\/\/sancharsaathi\.gov\.in/i })).toHaveAttribute(
      'href',
      'https://sancharsaathi.gov.in'
    );
  });

  it('stubs print safely when clicking Print Progress Summary', async () => {
    const user = userEvent.setup();
    const printSpy = vi.fn();
    window.print = printSpy;
    render(<App />);
    await user.click(screen.getByRole('button', { name: /My Progress/i }));
    const printBtn = await screen.findByRole('button', { name: /Print Progress Summary/i });
    await user.click(printBtn);
    expect(printSpy).toHaveBeenCalledTimes(1);
  });
});
