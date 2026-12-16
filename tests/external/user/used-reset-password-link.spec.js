import { password } from '../../support/default-values.js'
import { expect, test } from '../../support/fixtures.js'
import { extractNotificationLink } from '../../support/helpers/notification.helpers.js'

test.describe('Used reset password link (external)', () => {
  let user

  test.beforeAll(async ({ world }) => {
    const scenario = world('external-user')

    user = scenario.user
  })

  test('sends the user back to reset their password when the link has already been used', async ({
    page,
    externalUrl,
    lastNotification
  }) => {
    const newPassword = `${password}1234`

    await page.goto(`${externalUrl}/ext/users/reset-password/email`)

    await expect(page.locator('h1')).toContainText('Reset your password')
    await page.locator('#email').fill(user.username)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Check your email')

    const body = await lastNotification(user.username)
    const link = extractNotificationLink(body, 'reset_url', externalUrl)

    await page.goto(link)

    await expect(page.locator('h1')).toContainText('Change your password')
    await page.locator('#password').fill(newPassword)
    await page.locator('#confirmPassword').fill(newPassword)
    await page.getByRole('button', { name: 'Set password' }).click()

    await expect(page.locator('h1')).toContainText('Sign in')

    await page.goto(link)

    await expect(page.locator('h1')).toContainText('Reset your password')
    await expect(page.locator('.govuk-notification-banner__heading')).toContainText(
      'Links only work for 48 hours, and only the most recent link we sent works.'
    )
  })
})
