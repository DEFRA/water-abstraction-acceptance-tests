import { expect, test } from '../../support/fixtures.js'

test.describe('Reset password for a disabled user (external)', () => {
  let user

  test.beforeAll(async ({ world }) => {
    const scenario = world('disabled-external-user')

    user = scenario.user
  })

  test('shows the check your email page without sending an email', async ({ page, externalUrl, lastNotification }) => {
    await page.goto(`${externalUrl}/ext/users/reset-password/email`)

    await expect(page.locator('h1')).toContainText('Reset your password')
    await page.locator('#email').fill(user.username)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Check your email')

    const body = await lastNotification(user.username)

    expect(body.statusCode).toEqual(404)
  })
})
