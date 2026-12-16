import { expect, test } from '../../support/fixtures.js'

test.describe('Expired create password link (external)', () => {
  let user

  test.beforeAll(async ({ world }) => {
    const scenario = world('external-user-with-expired-create-password-link')

    user = scenario.user
  })

  test('sends the user back to enter their email address when the link is over 48 hours old', async ({
    page,
    externalUrl
  }) => {
    await page.goto(`${externalUrl}/ext/users/register/setup/create-password/${user.resetGuid}`)

    await expect(page.locator('h1')).toContainText('Create an account')
    await expect(page.locator('.govuk-notification-banner__heading')).toContainText(
      'Links only work for 48 hours, and only the most recent link we sent works.'
    )
    await page.locator('#email').fill(user.username)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Confirm your email address')
  })
})
