import test from '@playwright/test';

import { NavigationPage } from '../Pages/navigation-page';

test('Navigate to Amazon', async ({ page }) => {
    const navigationPage = new NavigationPage(page);
    await navigationPage.navigateToAmazon();
})
