import { expect, test } from '../../support/fixtures.js'

test.describe('Create an account for a disabled user (external)', () => {
  let user

  test.beforeAll(async ({ world }) => {
    const scenario = world('disabled-external-user')

    user = scenario.user
  })

  test('shows the confirm your email address page without sending an email', async ({
    page,
    externalUrl,
    lastNotification
  }) => {
    await page.goto(`${externalUrl}/ext/users/register`)

    await expect(page.locator('h1')).toContainText('Create an account to manage your water abstraction licence online')
    await page.getByRole('button', { name: 'Create account' }).click()

    await expect(page.locator('h1')).toContainText('Create an account')
    await page.locator('#email').fill(user.username)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Confirm your email address')

    const body = await lastNotification(user.username)

    expect(body.statusCode).toEqual(404)
  })
})
