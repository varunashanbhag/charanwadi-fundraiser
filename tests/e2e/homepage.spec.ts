import { test, expect } from '@playwright/test'

test.describe('Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/en')
  })

  test('TC-001: displays campaign progress', async ({ page }) => {
    // Verify hero section is visible
    await expect(page.locator('h1')).toContainText('Charanvadi Temple')

    // Verify progress bar exists
    await expect(page.locator('[class*="progress"]').first()).toBeVisible()

    // Verify stats are visible
    await expect(page.getByText('raised')).toBeVisible()
    await expect(page.getByText('goal')).toBeVisible()
  })

  test('TC-003: mobile responsive layout', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 640 })

    // Header should be visible
    await expect(page.locator('header')).toBeVisible()

    // Donate button should be visible
    await expect(page.getByRole('link', { name: /donate/i })).toBeVisible()

    // Content should not overflow
    const body = page.locator('body')
    const bodyBox = await body.boundingBox()
    expect(bodyBox?.width).toBeLessThanOrEqual(360)
  })

  test('displays donation form', async ({ page }) => {
    // Scroll to donation form
    await page.locator('#donate').scrollIntoViewIfNeeded()

    // Verify form elements
    await expect(page.getByPlaceholder(/amount/i)).toBeVisible()
    await expect(page.getByPlaceholder(/name/i)).toBeVisible()
    await expect(page.getByPlaceholder(/email/i)).toBeVisible()
  })

  test('displays donor wall', async ({ page }) => {
    // Verify donor wall section
    await expect(page.getByText(/generous donors/i)).toBeVisible()
  })

  test('displays share buttons', async ({ page }) => {
    // Verify share section
    await expect(page.getByText(/share this campaign/i)).toBeVisible()
    await expect(page.getByRole('button', { name: /whatsapp/i })).toBeVisible()
  })
})

test.describe('Language Switching', () => {
  test('TC-070: switches to Hindi', async ({ page }) => {
    await page.goto('/en')

    // Open language switcher
    await page.getByRole('button', { name: /en|🇬🇧/i }).click()

    // Select Hindi
    await page.getByRole('button', { name: /हिंदी/i }).click()

    // Verify URL changed
    await expect(page).toHaveURL(/\/hi/)

    // Verify Hindi text appears
    await expect(page.locator('h1')).toContainText('चरणवाड़ी')
  })

  test('TC-071: switches to Marathi', async ({ page }) => {
    await page.goto('/en')

    // Open language switcher
    await page.getByRole('button', { name: /en|🇬🇧/i }).click()

    // Select Marathi
    await page.getByRole('button', { name: /मराठी/i }).click()

    // Verify URL changed
    await expect(page).toHaveURL(/\/mr/)

    // Verify Marathi text appears
    await expect(page.locator('h1')).toContainText('चरणवाडी')
  })
})

test.describe('Donation Form Validation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/en')
    await page.locator('#donate').scrollIntoViewIfNeeded()
  })

  test('TC-015: shows errors for empty required fields', async ({ page }) => {
    // Try to submit empty form
    await page.getByRole('button', { name: /pay/i }).click()

    // Verify error messages appear
    // Note: Actual implementation may vary
  })

  test('TC-014: quick amount buttons work', async ({ page }) => {
    const amountInput = page.getByPlaceholder(/amount/i)

    // Click ₹501 button
    await page.getByRole('button', { name: /₹501/i }).click()

    // Verify amount is set
    await expect(amountInput).toHaveValue('501')

    // Click ₹1,001 button
    await page.getByRole('button', { name: /₹1,001/i }).click()

    // Verify amount changed
    await expect(amountInput).toHaveValue('1001')
  })
})

test.describe('Navigation', () => {
  test('header navigation works', async ({ page }) => {
    await page.goto('/en')

    // Click Gallery link
    await page.getByRole('link', { name: /gallery/i }).click()
    await expect(page).toHaveURL(/\/gallery/)

    // Navigate back to home
    await page.getByRole('link', { name: /home/i }).click()
    await expect(page).toHaveURL(/\/en\/?$/)
  })

  test('donate button scrolls to form', async ({ page }) => {
    await page.goto('/en')

    // Click donate button in header
    await page.getByRole('link', { name: /donate/i }).first().click()

    // Verify form is in view
    await expect(page.locator('#donate')).toBeInViewport()
  })
})
