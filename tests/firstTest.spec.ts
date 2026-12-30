import test from '@playwright/test';

test('my test 1', async ({ page }) => {
    await page.goto('https://www.amazon.in/');

    await page.getByRole('button', { name: 'Open All Categories Menu' }).click();

    await page.getByRole('button', { name: 'Mobiles, Computers' }).click();

    await page.getByLabel('All Mobile Phones').click();
    //   await page.getByText('Sign in',{ exact: true }).scrollIntoViewIfNeeded();
    //   await page.getByText('Sign in',{ exact: true }).click();
});