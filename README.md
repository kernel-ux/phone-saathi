# Phone Saathi

**Tagline:** *Your friendly guide to using your smartphone safely.*

- **Live Website:** https://kernel-ux.github.io/phone-saathi/
- **GitHub Repository:** https://github.com/kernel-ux/phone-saathi

Phone Saathi is an accessible, interactive digital learning and scam-awareness web application designed for senior citizens—particularly older adults in India who are learning smartphones—and the family members supporting them.

> **Safety & Privacy First:** Phone Saathi runs completely in the browser with no backend, no user registration, no tracking, and no real financial endpoints. It never asks for real OTPs, UPI PINs, banking passwords, or personal credentials.

---

## Implemented Features

1. **Accessible Welcome Homepage**
   - Warm, clear layout featuring *"Learning to use your phone is easier than you think."*
   - Custom accessible SVG illustrations (`SeniorLearningIllustration`, `DemoFlowerPhoto`).
   - 6 large clear entry cards (`Learn My Smartphone`, `Learn WhatsApp`, `Learn Digital Payments Safely`, `Stay Safe From Scams`, `Practice With Simulations`, `Take a Safety Quiz`).
   - **Continue Learning** progress card powered by `localStorage`.
   - **Safety Tip of the Day** with cycling and spoken read-aloud support.
   - **Family Support Guide** with practical, patient tips for children and grandchildren helping elders.

2. **Module 1 — Learn Your Smartphone (18 Guided Lessons)**
   - Covers Home Screen, Icons & Apps, Locking/Unlocking, Volume, Brightness, Wi-Fi, Mobile Data, Calls, Saving Contacts, SMS, Taking Photographs, Finding Saved Photos, Camera Controls (front/back/flash), Installing Apps Safely, Updating Apps, App Permissions, Screen Lock, and Basic Settings.
   - Every lesson includes learning goals, plain-language explanation, step-by-step interactive practice phone with highlighted controls, "What happens next" explanations, a quick knowledge check, positive feedback, and a Repeat button.

3. **Module 2 — Learn WhatsApp (13 Guides + Interactive Simulator)**
   - Covers what WhatsApp is, opening it, identifying contacts vs unknown numbers, sending messages, sending photos, voice calls, video calls, voice notes, group management, blocking, reporting, privacy settings, and spotting suspicious links/APK files.
   - Includes a clearly labeled **Learning Simulation** WhatsApp interface for practicing chats, sending demo photos, playing a voice note, simulated voice/video calls, and blocking/reporting an unknown prize scammer.

4. **Digital Payments Safety Guide**
   - Teaches the golden rule (*UPI PIN is only for sending money, never receiving*), checking recipient name and exact amount, QR code caution, and declining unexpected collect requests, with direct links to the UPI and QR scam simulations.

5. **Module 3 — Scam Awareness Centre (15 India-Relevant Lessons)**
   - Covers OTP scams, UPI/payment fraud, fake bank calls, KYC scams, fake customer-care numbers, WhatsApp impersonation, fake delivery fees, suspicious links, fake investments, lottery scams, remote-access apps, part-time task scams, AI voice/video impersonation, online blackmail, and fake government/police ("Digital Arrest") intimidation.
   - Every lesson uses a consistent 7-part structure with clearly marked fictional non-clickable examples and 8 Golden Safety Habits.

6. **Module 4 — Interactive Scam Simulator (Scenarios A–G)**
   - **A:** Suspicious SMS
   - **B:** Fake Bank Call
   - **C:** Suspicious UPI Request
   - **D:** Fake WhatsApp Relative Message
   - **E:** Suspicious QR Code
   - **F:** Fake Customer Support (Remote-Access App)
   - **G:** Digital Arrest Awareness
   - Every scenario presents a fictional visual UI, choices, detailed feedback, red-flag highlights, real-world safety lesson, and retry support.

7. **Module 5 — Practical Phone Simulator**
   - Simplified interactive smartphone with Home Screen, Phone & Contacts (save demo contacts), Messages (flag suspicious SMS), WhatsApp Demo, Camera, Gallery, Settings (Volume & Brightness), Wi-Fi, and App Permissions, plus 6 guided tasks with hints.

8. **Module 6 & 7 — Quizzes, Achievements & Progress Dashboard**
   - 6 gentle, one-question-at-a-time quizzes with instant explanations and retry options.
   - 5 friendly badges (`First Lesson Completed`, `Smartphone Explorer`, `WhatsApp Learner`, `Scam Spotter`, `Digital Safety Champion`), activity streak, printable summary for family, and reset option persisted locally.

9. **Accessibility, Languages & Voice Support**
   - Adjustable text size (`Normal`, `Large`, `Extra Large`), `High Contrast` mode, `Calm Motion` (reduced-motion support), keyboard navigation, skip link, clear Back/Home buttons, and WCAG 2.2 AA-oriented focus rings and touch targets.
   - Multi-language support for **English**, **Hindi (हिन्दी)**, and **Kannada (ಕನ್ನಡ)** with a transparent note that Hindi and Kannada translations were authored for everyday clarity and have not undergone formal third-party linguistic certification.
   - Browser-native `window.speechSynthesis` ("Listen" / "Repeat Instructions" / "Stop") with a non-breaking visual fallback when speech synthesis is unavailable.

10. **Emergency Help & Verified Reporting Guidance ("Need Help?")**
    - Actionable calm steps for suspected fraud, mandatory reminder to contact your bank and report quickly, verified details for India’s **1930** National Cyber Crime Helpline, **https://cybercrime.gov.in**, and **https://sancharsaathi.gov.in** (Chakshu). Never auto-initiates calls, payments, or reports.

---

## Project Structure

```text
phone-saathi/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── playwright.config.ts
├── public/
│   └── favicon.svg
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css
│   ├── types/index.ts
│   ├── context/AppContext.tsx
│   ├── utils/
│   │   ├── achievements.ts
│   │   ├── speech.ts
│   │   └── storage.ts
│   ├── i18n/
│   │   ├── index.ts
│   │   ├── ui-en.ts
│   │   ├── ui-hi.ts
│   │   └── ui-kn.ts
│   ├── data/
│   │   ├── paymentSafety.ts
│   │   ├── phoneExercises.ts
│   │   ├── quizzes.ts
│   │   ├── safetyTips.ts
│   │   ├── scamLessons.ts / scamLessonsA.ts / scamLessonsB.ts
│   │   ├── scamSimulations.ts
│   │   ├── smartphoneLessons.ts / smartphoneLessonsA.ts / smartphoneLessonsB.ts
│   │   └── whatsappLessons.ts
│   └── components/
│       ├── common/ (Footer, Header, Illustrations, PageBanner, SpeakButton)
│       ├── help/NeedHelpPage.tsx
│       ├── home/HomePage.tsx
│       ├── payments/DigitalPaymentsHub.tsx
│       ├── progress/ProgressDashboard.tsx
│       ├── quiz/QuizCenter.tsx
│       ├── scams/ (ScamAwarenessHub, ScamSimulator)
│       ├── simulator/PracticalPhoneSimulator.tsx
│       ├── smartphone/ (LessonPhoneDemo, LessonRunner, SmartphoneAcademy)
│       └── whatsapp/ (WhatsAppHub, WhatsAppSimulator)
└── tests/
    ├── unit/ (storage.test.ts, security.test.ts, app.test.tsx)
    └── e2e/phone-saathi.spec.ts
```

---

## Installation & Running

### Prerequisites
- Node.js 20+ and npm 10+

### Quick One-Command Local Launch
```bash
cd phone-saathi
./start.sh
```
*(Or manually with npm below:)*

### Setup
```bash
cd phone-saathi
npm install
```

### Development Server
```bash
npm start   # or npm run dev
```

### Production Build & Preview
```bash
npm run typecheck
npm run build
npm run preview
```

### Running Tests
```bash
# Unit, security, and React component integration tests (Vitest)
npm test

# End-to-end, responsive, and accessibility checks (Playwright)
# First time only: npx playwright install chromium
npm run test:e2e
```

---

## Deploying

Because Phone Saathi is a 100% static client-side React + Vite application with hash routing (`#/...`) and bundled local fonts, `npm run build` outputs a self-contained `dist/` folder that can be deployed directly to any static host (Netlify, Cloudflare Pages, Vercel, GitHub Pages, or an internal community server) without backend configuration or environment variables.

---

## Open-Source Libraries & Licences

| Library | Purpose | Licence |
|---|---|---|
| `react` / `react-dom` | UI rendering library | MIT |
| `lucide-react` | Accessible SVG icons | ISC |
| `@fontsource/atkinson-hyperlegible` | Low-vision accessible primary typeface (Braille Institute) | SIL OFL 1.1 |
| `@fontsource/noto-sans-devanagari` | Self-hosted Hindi (Devanagari) font | SIL OFL 1.1 |
| `@fontsource/noto-sans-kannada` | Self-hosted Kannada font | SIL OFL 1.1 |
| `tailwindcss` / `@tailwindcss/vite` | Utility CSS styling | MIT |
| `vite` / `@vitejs/plugin-react` | Build tool and dev server | MIT |
| `typescript` | Static type checking | Apache-2.0 |
| `vitest` / `jsdom` | Unit and integration test runner | MIT |
| `@testing-library/react` / `jest-dom` / `user-event` | Accessible DOM interaction testing | MIT |
| `@playwright/test` | Cross-viewport real-browser E2E testing | Apache-2.0 |

---

## Testing Report

All automated checks below were executed after the final source edits:

| Check | Command | Result | What Was Verified |
|---|---|---|---|
| TypeScript check | `npm run typecheck` | Passed (exit 0) | Strict TypeScript compilation across `src/` and `tests/` with zero errors |
| Production build | `npm run build` | Passed (exit 0) | Clean Vite bundle (`dist/`) with lazy-loaded route chunks and bundled fonts |
| Unit, Security & UI integration tests | `npm test` | Passed (3 files, 17 tests) | LocalStorage persistence & recovery, streak & badge calculation, zero live HTTP URLs inside simulated scams, verified official `.gov.in` links, full English/Hindi/Kannada coverage across all 18 smartphone lessons / 13 WhatsApp guides / 15 scam guides / 7 scam sims / 6 quizzes, speech fallback, interactive lesson/simulator/quiz flows |
| End-to-End, Responsive & Accessibility suite | `npm run test:e2e` | Passed (6 tests, Chromium) | Navigation across all routes, keyboard Skip Link focus, language/text-size/high-contrast/reduced-motion persistence across browser reload, Smartphone Academy & WhatsApp Simulator & Scam Simulator & Phone Simulator & Quiz & Need Help flows, zero console/page errors, zero horizontal overflow and touch target checks across 11 routes at 5 viewports (`320×568`, `375×812`, `768×1024`, `1280×800`, `1440×900`) |

---

## Known Limitations & Notes

- **Translations:** Hindi and Kannada UI/lesson strings were carefully written in simple everyday language for clarity, and have not yet undergone formal third-party linguistic certification.
- **Voice Reading:** Uses the browser’s native `window.speechSynthesis` API. Availability of `en-IN`, `hi-IN`, or `kn-IN` voices varies by user operating system and browser; when unavailable, Phone Saathi shows a clear non-blocking message and keeps all text visible on screen.
- **Local Persistence Only:** Learning progress is stored in the browser’s `localStorage`, so clearing browser site data or switching to another device resets progress unless printed via the Progress Dashboard.
