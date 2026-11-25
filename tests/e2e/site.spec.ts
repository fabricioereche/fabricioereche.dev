import { expect, test } from '@playwright/test';

test('home shows the offer and leads to contact with the subject prefilled', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Tecnologia');
  await page.getByPlaceholder('Ex.: integrar o ERP ao e-commerce').fill('Integrar ERP');
  await page.getByRole('button', { name: /Começar conversa/ }).click();
  await expect(page).toHaveURL(/\/contact\/\?subject=/);
  await expect(page.getByLabel(/Mensagem/)).toHaveValue('Integrar ERP');
});

test('language switch leads to the equivalent page', async ({ page }) => {
  await page.goto('/concepts/osi-model/');
  await page.getByRole('group', { name: 'Idioma' }).getByRole('link', { name: 'EN' }).click();
  await expect(page).toHaveURL(/\/en\/concepts\/osi-model\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('internal reference opens the OSI model concept', async ({ page }) => {
  await page.goto('/concepts/load-balancer-strategies/');
  await page.getByRole('link', { name: /Modelo OSI/ }).last().click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Modelo OSI');
});

test('form validates before submitting', async ({ page }) => {
  await page.goto('/contact/');
  await page.getByRole('button', { name: /Enviar mensagem/ }).click();
  await expect(page.getByRole('alert').filter({ hasText: 'Preencha' })).toBeVisible();
});

test('mobile menu opens and closes', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'mobile only');
  await page.goto('/');
  await page.getByRole('button', { name: 'Abrir menu' }).click();
  await expect(page.locator('#mobile-menu').getByRole('link', { name: 'Serviços' })).toBeVisible();
  await page.locator('#mobile-menu').getByRole('link', { name: 'Serviços' }).click();
  await expect(page.locator('#mobile-menu')).toHaveCount(0);
});
