import { generateExternalEmailAddress, generateUUID } from 'water-abstraction-engine/test/generators.js'

import { expect, test } from '../../support/fixtures.js'

test.describe('Invalid reset password link (external)', () => {
  test('sends the user back to reset their password when no user has the link', async ({ page, externalUrl }) => {
    await page.goto(`${externalUrl}/ext/users/reset-password/change-password/setup/${generateUUID()}`)

    await expect(page.locator('h1')).toContainText('Reset your password')
    await expect(page.locator('.govuk-notification-banner__heading')).toContainText(
      'Links only work for 48 hours, and only the most recent link we sent works.'
    )
    await page.locator('#email').fill(generateExternalEmailAddress())
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Check your email')
  })

  test('sends the user back to reset their password when the link is not a valid GUID', async ({
    page,
    externalUrl
  }) => {
    await page.goto(`${externalUrl}/ext/users/reset-password/change-password/setup/not-a-guid`)

    await expect(page.locator('h1')).toContainText('Reset your password')
    await expect(page.locator('.govuk-notification-banner__heading')).toContainText(
      'Links only work for 48 hours, and only the most recent link we sent works.'
    )
    await page.locator('#email').fill(generateExternalEmailAddress())
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Check your email')
  })
})
