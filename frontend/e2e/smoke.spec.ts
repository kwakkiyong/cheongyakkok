import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  // Vite 소스 경로(예: …/api/announcements.ts)까지 잡지 않도록 API 오리진만 매칭
  const apiAnnouncements =
    /http:\/\/(127\.0\.0\.1|localhost):3000\/announcements(\?.*)?$/
  await page.route(apiAnnouncements, async (route) => {
    if (route.request().method() !== 'GET') {
      await route.continue()
      return
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify([]),
    })
  })
})

test('홈: 제목과 공고 목록 헤더', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/청약콕/)
  await expect(
    page.getByRole('heading', { name: '공고 목록' }),
  ).toBeVisible()
})

test('홈: 필터 컨트롤', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByPlaceholder('예: 강남')).toBeVisible()
  await expect(page.getByLabel('상태')).toBeVisible()
  await expect(page.getByLabel('유형')).toBeVisible()
})
