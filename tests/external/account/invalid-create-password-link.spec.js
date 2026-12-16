import { generateExternalEmailAddress, generateUUID } from 'water-abstraction-engine/test/generators.js'

import { expect, test } from '../../support/fixtures.js'

test.describe('Invalid create password link (external)', () => {
  test('sends the user back to enter their email address when no user has the link', async ({ page, externalUrl }) => {
    await page.goto(`${externalUrl}/ext/users/register/setup/create-password/${generateUUID()}`)

    await expect(page.locator('h1')).toContainText('Create an account')
    await expect(page.locator('.govuk-notification-banner__heading')).toContainText(
      'Links only work for 48 hours, and only the most recent link we sent works.'
    )
    await page.locator('#email').fill(generateExternalEmailAddress())
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Confirm your email address')
  })

  test('sends the user back to enter their email address when the link is not a valid GUID', async ({
    page,
    externalUrl
  }) => {
    await page.goto(`${externalUrl}/ext/users/register/setup/create-password/not-a-guid`)

    await expect(page.locator('h1')).toContainText('Create an account')
    await expect(page.locator('.govuk-notification-banner__heading')).toContainText(
      'Links only work for 48 hours, and only the most recent link we sent works.'
    )
    await page.locator('#email').fill(generateExternalEmailAddress())
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Confirm your email address')
  })
})
