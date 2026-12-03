import { password } from '../../support/default-values.js'
import { expect, test } from '../../support/fixtures.js'
import { extractNotificationLink } from '../../support/helpers/notification.helpers.js'

test.describe('Reset password and ask for another email (external)', () => {
  let user

  test.beforeAll(async ({ world }) => {
    const scenario = world('external-user')

    user = scenario.user
  })

  test('sends the user another link so they can change their password', async ({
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
    await page.getByRole('link', { name: 'Has the email not arrived?' }).click()

    await expect(page.locator('h1')).toContainText('Reset your password')
    await page.locator('#email').fill(user.username)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Check your email')

    const body = await lastNotification(user.username)

    await page.goto(extractNotificationLink(body, 'reset_url', externalUrl))

    await expect(page.locator('h1')).toContainText('Change your password')
    await page.locator('#password').fill(newPassword)
    await page.locator('#confirmPassword').fill(newPassword)
    await page.getByRole('button', { name: 'Set password' }).click()

    await expect(page.locator('h1')).toContainText('Sign in')
    await page.locator('#email').fill(user.username)
    await page.locator('#password').fill(newPassword)
    await page.getByRole('button', { name: 'Sign in' }).click()

    await expect(page.locator('h1')).toContainText('Add your licences to the service')
  })
})
