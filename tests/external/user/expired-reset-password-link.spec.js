import { expect, test } from '../../support/fixtures.js'

test.describe('Expired reset password link (external)', () => {
  let user

  test.beforeAll(async ({ world }) => {
    const scenario = world('external-user-with-expired-reset-password-link')

    user = scenario.user
  })

  test('sends the user back to reset their password when the link is over 48 hours old', async ({
    page,
    externalUrl
  }) => {
    await page.goto(`${externalUrl}/ext/users/reset-password/create-password/setup/${user.resetGuid}`)

    await expect(page.locator('h1')).toContainText('Reset your password')
    await expect(page.locator('.govuk-notification-banner__heading')).toContainText(
      'Links only work for 48 hours, and only the most recent link we sent works.'
    )
    await page.locator('#email').fill(user.username)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Check your email')
  })
})
