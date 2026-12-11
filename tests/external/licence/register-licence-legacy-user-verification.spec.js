import { expect, test } from '../../support/fixtures.js'

test.describe('Register a licence with a legacy security code (external)', { tag: '@legacy' }, () => {
  let licence
  let user
  let userVerification

  test.beforeAll(async ({ world }) => {
    const scenario = world('licence-with-legacy-user-verification')

    licence = scenario.licence
    user = scenario.user
    userVerification = scenario.userVerification
  })

  test.beforeEach(async ({ loginExternal }) => {
    await loginExternal(user)
  })

  test('enters the security code and registers the licence', async ({ page, externalUrl }) => {
    await page.goto(`${externalUrl}/ext/licences/register/security-code`)

    await expect(page.locator('h1')).toContainText('Enter your security code')
    await page.locator('#securityCode').fill(userVerification.verificationCode)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Your licences')
    await expect(page.getByRole('link', { name: licence.licenceRef })).toBeVisible()
  })
})
