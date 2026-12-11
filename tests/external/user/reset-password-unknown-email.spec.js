import { generateExternalEmailAddress } from 'water-abstraction-engine/test/generators.js'

import { expect, test } from '../../support/fixtures.js'

test.describe('Reset password for an unknown email address (external)', () => {
  test('shows the check your email page without revealing the account does not exist', async ({
    page,
    externalUrl
  }) => {
    await page.goto(`${externalUrl}/ext/users/reset-password/email`)

    await expect(page.locator('h1')).toContainText('Reset your password')
    await page.locator('#email').fill(generateExternalEmailAddress())
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Check your email')
    await expect(page.getByText('We have sent you a link and instructions to reset your password.')).toBeVisible()
  })
})
