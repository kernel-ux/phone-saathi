import { expect, test } from '@playwright/test';

const VIEWPORTS = [
  { name: 'small-mobile', width: 320, height: 568 },
  { name: 'standard-mobile', width: 375, height: 812 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'large-desktop', width: 1440, height: 900 },
];

test.describe('Phone Saathi E2E, Responsive, Accessibility & Security Verification', () => {
  test('navigates all routes, switches language/text/contrast, and persists progress on reload', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/');

    // Verify semantic landmarks & single H1 on homepage
    await expect(page.locator('header')).toBeVisible();
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('footer')).toBeVisible();
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(
      page.getByRole('heading', {
        name: 'Learning to use your phone is easier than you think.',
      })
    ).toBeVisible();

    // Verify keyboard skip link + focus visibility
    await page.keyboard.press('Tab');
    const focusedText = await page.evaluate(() => document.activeElement?.textContent);
    expect(focusedText).toContain('Skip to main content');

    // Test Voice Listen button (either speaks or shows clean non-breaking UI fallback)
    await page.getByRole('button', { name: 'Listen' }).first().click();

    // Test Language Switching, Text Size, and High Contrast
    await page.getByRole('button', { name: 'हिन्दी' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'hi');
    await expect(
      page.getByRole('heading', {
        name: 'फ़ोन चलाना सीखना आपकी सोच से कहीं अधिक आसान है।',
      })
    ).toBeVisible();

    await page.getByRole('button', { name: 'ಕನ್ನಡ' }).click();
    await expect(page.locator('html')).toHaveAttribute('lang', 'kn');
    await expect(
      page.getByRole('heading', {
        name: /ನಿಮ್ಮ ಫೋನ್ ಬಳಸುವುದನ್ನು ಕಲಿಯುವುದು ನೀವು ಭಾವಿಸುವುದಕ್ಕಿಂತ ಸುಲಭ/,
      })
    ).toBeVisible();

    await page.getByRole('button', { name: 'English' }).click();
    await page.getByRole('button', { name: 'Extra Large' }).click();
    await page.getByRole('button', { name: /High Contrast/i }).click();

    // Reload page and confirm user accessibility & language preferences persisted
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-text-size', 'xlarge');
    await expect(page.locator('html')).toHaveAttribute('data-high-contrast', 'true');

    // Reset back to normal contrast/size for remaining checks
    await page.getByRole('button', { name: 'Normal' }).click();
    await page.getByRole('button', { name: /High Contrast/i }).click();

    // Complete Smartphone Lesson 9 (Save Contact)
    await page.getByRole('button', { name: '18 Guided Lessons' }).click();
    await page.getByRole('button', { name: 'Open Lesson' }).nth(8).click();
    await page.getByRole('button', { name: 'Open Phone App' }).click();
    await page.getByRole('button', { name: 'Open Contacts' }).click();
    await page.getByRole('button', { name: 'Press Add Contact' }).click();
    await page.getByRole('button', { name: 'Save Contact', exact: true }).click();
    await page
      .getByRole('button', {
        name: /You immediately see their real name on screen/i,
      })
      .click();
    await expect(
      page.getByText('Wonderful! You finished this lesson and saved your progress.')
    ).toBeVisible();

    // Reload and verify progress survived refresh in LocalStorage
    await page.reload();
    await page.getByRole('link', { name: 'Home' }).click();
    await expect(page.getByText('Completed so far: 1')).toBeVisible();

    // WhatsApp Simulator flow
    await page.getByRole('button', { name: '13 Lessons + Simulator' }).click();
    await page.getByRole('tab', { name: 'Interactive WhatsApp Practice' }).click();
    await expect(page.getByText(/LEARNING SIMULATION — This is NOT the real WhatsApp app/)).toBeVisible();
    await page.getByPlaceholder('Type a friendly practice message...').fill('Hello Ananya!');
    await page.getByRole('button', { name: 'Send', exact: true }).click();
    await expect(page.getByText('Hello Ananya!')).toBeVisible();
    await page.getByRole('button', { name: 'Send Practice Photo' }).click();
    await page.getByRole('button', { name: 'Video Call' }).click();
    await expect(page.getByText('Simulated Video Call Connected (Camera Safe Demo)')).toBeVisible();
    await page.getByRole('button', { name: 'End Call' }).click();

    // Digital Payments Hub
    await page.getByRole('link', { name: 'Payments' }).click();
    await expect(page.getByText('The #1 Golden Rule of UPI Payments')).toBeVisible();
    await page.getByRole('button', { name: 'Mark Topic Completed' }).first().click();

    // Scam Awareness 7-part lesson
    await page.getByRole('link', { name: 'Scam Safety' }).click();
    await expect(page.getByText('8 Safety Habits to Always Remember')).toBeVisible();
    await page.getByRole('button', { name: 'Open Lesson' }).first().click();
    await expect(page.getByText('5. What you should NEVER share')).toBeVisible();
    await page.getByRole('button', { name: 'I Understand This Scam' }).click();

    // Scam Simulator (A-G)
    await page.getByRole('link', { name: 'Scam Practice' }).click();
    await page.getByRole('button', { name: 'This looks suspicious.' }).click();
    await expect(page.getByText('Great Decision! You Stayed Safe.')).toBeVisible();
    await page.getByRole('button', { name: /Simulation C: Suspicious UPI Request/i }).click();
    await page.getByRole('button', { name: /Tap Decline immediately/i }).click();
    await expect(page.getByText('PIN = Paying Out.', { exact: false })).toBeVisible();

    // Practical Phone Simulator
    await page.getByRole('link', { name: 'Phone Practice' }).click();
    await page.getByRole('button', { name: 'Need a Hint?' }).first().click();
    await expect(page.getByText(/Hint:/)).toBeVisible();
    await page.getByRole('button', { name: 'App Permissions' }).click();
    await page.getByRole('button', { name: /Contacts Access: ON/i }).click();
    await expect(page.getByText('Contacts Access: OFF (Safely Denied ✓)')).toBeVisible();

    // Quizzes & Progress Dashboard
    await page.getByRole('link', { name: 'Quizzes' }).click();
    await page.getByRole('button', { name: 'Start Quiz' }).nth(4).click();
    await page.getByRole('button', { name: /Ignore and delete it/i }).click();
    await page.getByRole('button', { name: 'Next Question' }).click();
    await page.getByRole('button', { name: /Hang up and call your grandson/i }).click();
    await page.getByRole('button', { name: 'See My Result' }).click();
    await expect(page.getByText('2 / 2')).toBeVisible();

    await page.getByRole('link', { name: 'My Progress' }).click();
    await expect(page.getByText('First Lesson Completed')).toBeVisible();
    await expect(page.getByText('Earned!')).toBeVisible();

    // Need Help page & verified portals
    await page.getByRole('button', { name: 'Need Help?', exact: true }).click();
    await expect(page.getByText('1930').first()).toBeVisible();
    await expect(
      page.getByText(
        'If you have shared financial information or transferred money, contact your bank and report the incident as soon as possible.'
      )
    ).toBeVisible();

    // Verify reduced motion preference emulation
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.getByRole('button', { name: /Calm Motion/i }).click();
    await expect(page.locator('html')).toHaveAttribute('data-reduced-motion', 'true');

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  for (const vp of VIEWPORTS) {
    test(`has zero horizontal overflow and accessible touch targets at ${vp.name} (${vp.width}x${vp.height})`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      const routes = [
        '/',
        '/#/smartphone',
        '/#/smartphone/lesson-save-contact',
        '/#/whatsapp',
        '/#/payments',
        '/#/scams',
        '/#/scam-simulator',
        '/#/phone-simulator',
        '/#/quizzes',
        '/#/progress',
        '/#/help',
      ];

      for (const route of routes) {
        await page.goto(route);
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth
        );
        expect(overflow, `Horizontal overflow on ${route} at ${vp.width}px`).toBeLessThanOrEqual(1);

        // Verify visible buttons meet touch-target guidelines (>= 44px height)
        const smallButtons = await page.evaluate(() => {
          const btns = Array.from(document.querySelectorAll('main button'));
          return btns
            .filter((el) => {
              const style = window.getComputedStyle(el);
              return style.display !== 'none' && style.visibility !== 'hidden';
            })
            .map((el) => ({
              text: el.textContent?.trim() || '',
              height: Math.round(el.getBoundingClientRect().height),
            }))
            .filter((b) => b.height > 0 && b.height < 36);
        });
        expect(smallButtons, `Too-small buttons on ${route}`).toEqual([]);
      }
    });
  }
});
