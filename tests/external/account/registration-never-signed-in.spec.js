import { password } from '../../support/default-values.js'
import { expect, test } from '../../support/fixtures.js'
import { extractNotificationLink } from '../../support/helpers/notification.helpers.js'

test.describe('Create an account for a user who has never signed in (external)', () => {
  let user

  test.beforeAll(async ({ world }) => {
    const scenario = world('external-user-never-signed-in')

    user = scenario.user
  })

  test('sends the user the verification email again so they can create their password', async ({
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

    const body = await lastNotification(user.username)
    const link = extractNotificationLink(body, 'link', externalUrl)

    expect(link).toContain(`${externalUrl}/ext/users/register/setup/create-password/`)

    await page.goto(link)

    await expect(page.locator('h1')).toContainText('Create a password')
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
