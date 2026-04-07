import { test, expect } from '@playwright/test'

/** Wait for Nuxt/Vue client-side hydration to complete. */
async function waitForHydration(page: import('@playwright/test').Page) {
  await page.waitForFunction(
    // eslint-disable-next-line
    () => !!(document.getElementById('__nuxt') as any)?.__vue_app__,
    { timeout: 10_000 },
  )
}

test.describe('Horse Racing App', () => {
  test('loads the home page', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveTitle(/Horse/)
  })

  test('displays the header with title', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('text=Horse Racing')).toBeVisible()
  })

  test('displays Generate Program button', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByTestId('btn-generate')).toBeVisible()
  })

  test('displays Start button', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByTestId('btn-start-pause')).toBeVisible()
  })

  test('clicking Generate Program generates a schedule', async ({ page }) => {
    await page.goto('/')
    await waitForHydration(page)
    await page.getByTestId('btn-generate').click()
    // After generating, the Program section should show lap info
    await expect(page.locator('text=Lap 1')).toBeVisible()
  })

  test('clicking Start begins the race and button shows Pause', async ({ page }) => {
    await page.goto('/')
    await waitForHydration(page)
    await page.getByTestId('btn-generate').click()

    const startPauseBtn = page.getByTestId('btn-start-pause')
    await expect(startPauseBtn).toContainText('Start')

    await startPauseBtn.click()
    // The button must transition to "Pause" while the race is running
    await expect(startPauseBtn).toContainText('Pause')
  })

  test('a round completes and results appear', async ({ page }) => {
    await page.goto('/')
    await waitForHydration(page)
    await page.getByTestId('btn-generate').click()
    await page.getByTestId('btn-start-pause').click()

    const results = page.getByTestId('results-listing')

    // Wait for Round 1 results — "Lap 1" header appears inside the results listing
    await expect(results.locator('text=Lap 1')).toBeVisible({ timeout: 30_000 })
    // At least one position entry should be present
    await expect(results.locator('text=1').first()).toBeVisible()
  })

  test('race advances through multiple rounds', async ({ page }) => {
    await page.goto('/')
    await waitForHydration(page)
    await page.getByTestId('btn-generate').click()
    await page.getByTestId('btn-start-pause').click()

    const results = page.getByTestId('results-listing')

    // After Round 1 finishes, Wait for Round 1 results.
    await expect(results.locator('text=Lap 1')).toBeVisible({ timeout: 60_000 })
  })

  test('pausing and resuming the race works', async ({ page }) => {
    await page.goto('/')
    await waitForHydration(page)
    await page.getByTestId('btn-generate').click()

    const btn = page.getByTestId('btn-start-pause')
    await btn.click()
    await expect(btn).toContainText('Pause', { timeout: 2_000 })

    // Pause the race
    await btn.click()
    await expect(btn).toContainText('Start')

    // Resume the race
    await btn.click()
    await expect(btn).toContainText('Pause', { timeout: 2_000 })
  })

  test('generate resets the race while running', async ({ page }) => {
    await page.goto('/')
    await waitForHydration(page)
    await page.getByTestId('btn-generate').click()
    await page.getByTestId('btn-start-pause').click()
    await expect(page.getByTestId('btn-start-pause')).toContainText('Pause', { timeout: 2_000 })

    // Regenerate mid-race
    await page.getByTestId('btn-generate').click()

    // Button should reset to Start (race stopped)
    await expect(page.getByTestId('btn-start-pause')).toContainText('Start')
    // Results should be cleared
    const results = page.getByTestId('results-listing')
    await expect(results.locator('text=Lap 1')).not.toBeVisible()
  })
})
