import { generateExternalEmailAddress } from 'water-abstraction-engine/test/generators.js'

import { password } from '../../support/default-values.js'
import { expect, test } from '../../support/fixtures.js'
import { extractNotificationLink } from '../../support/helpers/notification.helpers.js'

test.describe('Create an account and ask for another email (external)', () => {
  test.beforeAll(async ({ world }) => {
    world('external-user')
  })

  test('sends the user another email so they can set their password', async ({
    page,
    externalUrl,
    lastNotification
  }) => {
    const userEmail = generateExternalEmailAddress()

    await page.goto(`${externalUrl}/ext/users/register`)

    await expect(page.locator('h1')).toContainText('Create an account to manage your water abstraction licence online')
    await page.getByRole('button', { name: 'Create account' }).click()

    await expect(page.locator('h1')).toContainText('Create an account')
    await page.locator('#email').fill(userEmail)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Confirm your email address')
    await page.getByRole('link', { name: 'I have not received the email' }).click()

    await expect(page.locator('h1')).toContainText('Ask for another email')
    await page.locator('#email').fill(userEmail)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Confirm your email address')
    await expect(page.getByText('Still not received the email?')).toBeVisible()

    const body = await lastNotification(userEmail)

    const link = extractNotificationLink(body, 'link', externalUrl)

    expect(link).toContain(`${externalUrl}/ext/users/register/setup/create-password/`)

    await page.goto(link)

    await expect(page.locator('h1')).toContainText('Create a password')
    await page.locator('#password').fill(password)
    await page.locator('#confirmPassword').fill(password)
    await page.getByRole('button', { name: 'Set password' }).click()

    await expect(page.locator('h1')).toContainText('Sign in')
    await page.locator('#email').fill(userEmail)
    await page.locator('#password').fill(password)
    await page.getByRole('button', { name: 'Sign in' }).click()

    await expect(page.locator('h1')).toContainText('Add your licences to the service')
  })
})
