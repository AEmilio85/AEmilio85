import { test, expect } from '@playwright/test';

test('Login exitoso en Herokuapp', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login', { waitUntil: 'domcontentloaded' });

  await page.fill('#username', 'tomsmith'); 
  await page.fill('#password', 'SuperSecretPassword!');

  await page.getByRole('button', { name: 'Login' }).click();

  // Validar que aparece un mensaje en la pagina, me baso en el contenedor (h2)
  await expect(page.locator('h2')).toHaveText('Secure Area');

  await page.screenshot({ path: 'screenshots/newusertestDB_1.png' });

});







