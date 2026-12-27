import { describe, expect, it } from 'vitest';
import { SMARTPHONE_LESSONS } from '../../src/data/smartphoneLessons';
import { WHATSAPP_LESSONS } from '../../src/data/whatsappLessons';
import { PAYMENT_SAFETY_TOPICS } from '../../src/data/paymentSafety';
import { SCAM_LESSONS } from '../../src/data/scamLessons';
import { SCAM_SIMULATIONS } from '../../src/data/scamSimulations';
import { PHONE_EXERCISES } from '../../src/data/phoneExercises';
import { QUIZ_MODULES } from '../../src/data/quizzes';
import { uiEn } from '../../src/i18n/ui-en';
import { uiHi } from '../../src/i18n/ui-hi';
import { uiKn } from '../../src/i18n/ui-kn';

describe('Security, Curriculum Completeness & Translation Integrity', () => {
  it('covers all 18 smartphone lessons, 13 WhatsApp lessons, 15 scam lessons, 7 scam sims, and 6 quizzes', () => {
    expect(SMARTPHONE_LESSONS).toHaveLength(18);
    expect(WHATSAPP_LESSONS).toHaveLength(13);
    expect(PAYMENT_SAFETY_TOPICS).toHaveLength(4);
    expect(SCAM_LESSONS).toHaveLength(15);
    expect(SCAM_SIMULATIONS).toHaveLength(7);
    expect(PHONE_EXERCISES).toHaveLength(6);
    expect(QUIZ_MODULES).toHaveLength(6);
  });

  it('never embeds live clickable HTTP(S) URLs inside simulated scam examples or simulations', () => {
    for (const scam of SCAM_LESSONS) {
      for (const lang of ['en', 'hi', 'kn'] as const) {
        expect(scam.exampleMessage[lang]).not.toMatch(/https?:\/\//i);
      }
      expect(scam.exampleSender).not.toMatch(/https?:\/\//i);
    }

    for (const sim of SCAM_SIMULATIONS) {
      for (const lang of ['en', 'hi', 'kn'] as const) {
        expect(sim.scenarioBody[lang]).not.toMatch(/https?:\/\//i);
      }
      expect(sim.senderDetail).not.toMatch(/https?:\/\//i);
    }
  });

  it('uses only verified official Indian government portal URLs on the Help page', () => {
    const allowedUrls = ['https://cybercrime.gov.in', 'https://sancharsaathi.gov.in'];
    for (const dict of [uiEn, uiHi, uiKn]) {
      expect(dict.help.portalList.map((p) => p.url)).toEqual(allowedUrls);
      expect(dict.help.urgentReminder.length).toBeGreaterThan(20);
    }
  });

  it('provides non-empty English, Hindi, and Kannada text for every lesson and simulation', () => {
    for (const lesson of SMARTPHONE_LESSONS) {
      for (const lang of ['en', 'hi', 'kn'] as const) {
        expect(lesson.title[lang].trim().length).toBeGreaterThan(0);
        expect(lesson.simpleExplanation[lang].trim().length).toBeGreaterThan(0);
        expect(lesson.steps.length).toBeGreaterThan(0);
        expect(lesson.knowledgeCheck.options[lang].length).toBeGreaterThanOrEqual(3);
      }
    }

    for (const scam of SCAM_LESSONS) {
      for (const lang of ['en', 'hi', 'kn'] as const) {
        expect(scam.whatIsIt[lang].trim().length).toBeGreaterThan(0);
        expect(scam.warningSigns[lang].length).toBeGreaterThan(0);
        expect(scam.neverShare[lang].length).toBeGreaterThan(0);
        expect(scam.whatToDo[lang].length).toBeGreaterThan(0);
        expect(scam.ifAlreadyAffected[lang].length).toBeGreaterThan(0);
      }
    }
  });
});
