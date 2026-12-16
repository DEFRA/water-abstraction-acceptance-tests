import { expect, test } from '../../support/fixtures.js'

test.describe('Change password journey (external)', { tag: '@legacy' }, () => {
  let user

  test.beforeAll(async ({ world }) => {
    const scenario = world('external-user')

    user = scenario.user
  })

  test.beforeEach(async ({ loginExternal }) => {
    await loginExternal(user)
  })

  test('confirms the current password, changes it and lets the user sign in with the new password', async ({
    page,
    externalUrl
  }) => {
    const newPassword = `${user.password}1234`

    await page.goto(`${externalUrl}/account`)

    await page.getByRole('link', { name: 'Change your password' }).click()

    await expect(page.locator('h1')).toContainText('For security, confirm your password first')
    await page.locator('#password').fill(user.password)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Change your password')
    await page.locator('#password').fill(newPassword)
    await page.locator('#confirm-password').fill(newPassword)
    await page.getByRole('button', { name: 'Change password' }).click()

    await expect(page.locator('h1')).toContainText('Your password has been changed')
    await page.getByRole('link', { name: 'Sign out' }).click()

    await expect(page.locator('h1')).toContainText("You're signed out")

    await page.goto(`${externalUrl}/signin`)

    await expect(page.locator('h1')).toContainText('Sign in')
    await page.locator('#email').fill(user.username)
    await page.locator('#password').fill(newPassword)
    await page.getByRole('button', { name: 'Sign in' }).click()

    await expect(page.locator('h1')).toContainText('Add your licences to the service')
  })
})
