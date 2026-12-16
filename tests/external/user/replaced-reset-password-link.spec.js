import { expect, test } from '../../support/fixtures.js'
import { extractNotificationLink } from '../../support/helpers/notification.helpers.js'

test.describe('Replaced reset password link (external)', () => {
  let user

  test.beforeAll(async ({ world }) => {
    const scenario = world('external-user')

    user = scenario.user
  })

  test('sends the user back to reset their password when a newer link has been sent', async ({
    page,
    externalUrl,
    lastNotification
  }) => {
    await page.goto(`${externalUrl}/ext/users/reset-password/email`)

    await expect(page.locator('h1')).toContainText('Reset your password')
    await page.locator('#email').fill(user.username)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Check your email')

    const body = await lastNotification(user.username)
    const replacedLink = extractNotificationLink(body, 'reset_url', externalUrl)

    await page.goto(`${externalUrl}/ext/users/reset-password/email`)

    await expect(page.locator('h1')).toContainText('Reset your password')
    await page.locator('#email').fill(user.username)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Check your email')

    await page.goto(replacedLink)

    await expect(page.locator('h1')).toContainText('Reset your password')
    await expect(page.locator('.govuk-notification-banner__heading')).toContainText(
      'Links only work for 48 hours, and only the most recent link we sent works.'
    )
  })
})
