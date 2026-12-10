import { expect, test } from '@playwright/test';

test('abre o portal e consulta a API pela origem do Angular', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Portal Jovem Plan E.C.' })).toBeVisible();
  const result = await page.evaluate(async () => {
    const response = await fetch('/api/v1/ready');
    return { status: response.status, body: await response.json() };
  });
  expect(result).toEqual({ status: 200, body: { status: 'ready' } });
});

test('recupera a navegação após acessar uma rota desconhecida', async ({ page }) => {
  await page.goto('/inexistente');
  await expect(page.getByRole('heading', { name: 'Página não encontrada' })).toBeVisible();
  await page.getByRole('link', { name: 'Voltar à página inicial' }).click();
  await expect(page.getByRole('heading', { name: 'Portal Jovem Plan E.C.' })).toBeVisible();
});
