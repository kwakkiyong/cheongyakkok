import { expect, test } from '@playwright/test'

test('홈: 제목과 업로드 안내', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/청약콕/)
  await expect(
    page.getByRole('heading', { name: '주택 목록 분석' }),
  ).toBeVisible()
  await expect(page.getByRole('heading', { name: '파일 업로드' })).toBeVisible()
})
