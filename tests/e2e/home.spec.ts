import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('should load the homepage', async ({ page }) => {
        await expect(page).toHaveTitle(/Maison de MS/i);
        await expect(page.getByText('MAISON de MS').first()).toBeVisible();
    });

    test('should have a working navigation menu', async ({ page }) => {
        const menuButton = page.getByLabel('Toggle menu');
        await expect(menuButton).toBeVisible();
        await menuButton.click();

        const menu = page.locator('#mobile-menu');
        await expect(menu).toBeVisible();
        await expect(menu.getByText('Kolekcija')).toBeVisible();
    });
});

test.describe('Chatbot', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        // Simulate scrolling to trigger chatbot
        await page.evaluate(() => window.scrollTo(0, 1000));
        await page.waitForTimeout(500); // Wait for scroll listener
    });

    test('should launcher open the chat window', async ({ page }) => {
        const launcher = page.getByLabel('Open Support Chat');

        // Wait for launcher to appear after scroll
        await expect(launcher).toBeVisible({ timeout: 10000 });
        await launcher.click();

        const chatWindow = page.getByRole('dialog', { name: 'Support Chat' });
        await expect(chatWindow).toBeVisible();

        const input = page.getByPlaceholder('Napišite poruku...');
        await expect(input).toBeVisible();

        // Test closing
        // Test closing - wait for animation/stability
        const closeButton = page.getByLabel('Close Chat');
        await expect(closeButton).toBeVisible();
        await closeButton.click({ force: true });
        await expect(chatWindow).not.toBeVisible();
    });
});
