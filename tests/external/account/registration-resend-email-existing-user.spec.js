import { password } from '../../support/default-values.js'
import { expect, test } from '../../support/fixtures.js'
import { extractNotificationLink } from '../../support/helpers/notification.helpers.js'

test.describe('Create an account and ask for another email as an existing user (external)', () => {
  let user

  test.beforeAll(async ({ world }) => {
    const scenario = world('external-user')

    user = scenario.user
  })

  test('sends the existing user another link to reset their password', async ({
    page,
    externalUrl,
    lastNotification
  }) => {
    const newPassword = `${password}1234`

    await page.goto(`${externalUrl}/ext/users/register`)

    await expect(page.locator('h1')).toContainText('Create an account to manage your water abstraction licence online')
    await page.getByRole('button', { name: 'Create account' }).click()

    await expect(page.locator('h1')).toContainText('Create an account')
    await page.locator('#email').fill(user.username)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Confirm your email address')
    await page.getByRole('link', { name: 'I have not received the email' }).click()

    await expect(page.locator('h1')).toContainText('Your email address')
    await page.locator('#email').fill(user.username)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Confirm your email address')

    const body = await lastNotification(user.username)

    await page.goto(extractNotificationLink(body, 'resetLink', externalUrl))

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
