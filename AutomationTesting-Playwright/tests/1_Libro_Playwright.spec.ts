import { test, expect } from '@playwright/test';
 test('should successfully log in', async ({ page }) => {
  // Navigate to the page.
  await page.goto('https://testing.byst.re',)    
  
  // Provide user credentials.
  await page.fill('#email', 'student@example.com');
  await page.fill('#password', 'Test123!');
  // Click the login button.
  await page.click('#submit');
  // Expect a title and heading to contain a welcome message.
  await expect(page).toHaveURL(/welcome/);
  await expect(page.getByRole('heading', { name: 'Welcome!' })).toBeVisible();
//borrar

});