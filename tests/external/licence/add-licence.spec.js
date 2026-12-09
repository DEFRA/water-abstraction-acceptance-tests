import { expect, test } from '../../support/fixtures.js'
import { summaryValue } from '../../support/helpers/govuk.helpers.js'

test.describe('Add a licence journey (external)', () => {
  let address
  let company
  let licence
  let user

  test.beforeAll(async ({ world }) => {
    const scenario = world('registered-licence-and-unregistered-licence')

    address = scenario.addresses[1]
    company = scenario.companies[1]
    licence = scenario.licences[1]
    user = scenario.users[1]
  })

  test.beforeEach(async ({ loginExternal }) => {
    await loginExternal(user)
  })

  test('enters a licence number and who the security code is marked for', async ({ page, externalUrl }) => {
    await page.goto(`${externalUrl}/ext/licences/add/setup`)

    await expect(page.locator('h1')).toContainText('Add a licence')
    await page.locator('#licenceRef').fill(licence.licenceRef)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText(
      'Tell us if you want the security code marked for someone’s attention'
    )
    await page.locator('#fao').fill('Accounts department')
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Check your answers')
    await expect(page.locator('.govuk-summary-list')).toContainText(licence.licenceRef)
    await expect(summaryValue(page, 'Licence holder')).toHaveText(company.name)
    await expect(summaryValue(page, 'Licence address')).toContainText(address.address1)
    await expect(summaryValue(page, 'Licence address')).toContainText(address.address2)
    await expect(summaryValue(page, 'Licence address')).toContainText(address.address3)
    await expect(summaryValue(page, 'Licence address')).toContainText(address.address4)
    await expect(summaryValue(page, 'Licence address')).toContainText(address.postcode)
    await expect(page.locator('.govuk-summary-list')).toContainText('Accounts department')
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('We are sending you a letter')
    await expect(page.locator('.govuk-inset-text')).toContainText('Accounts department')
    await expect(page.locator('.govuk-inset-text')).toContainText(company.name)
    await expect(page.locator('.govuk-inset-text')).toContainText(address.address1)
    await expect(page.locator('.govuk-inset-text')).toContainText(address.postcode)
    await expect(page.getByRole('link', { name: 'Add another licence' })).toBeVisible()
  })

  test('enters a licence number without marking the security code for anyone', async ({ page, externalUrl }) => {
    await page.goto(`${externalUrl}/ext/licences/add/setup`)

    await expect(page.locator('h1')).toContainText('Add a licence')
    await page.locator('#licenceRef').fill(licence.licenceRef)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText(
      'Tell us if you want the security code marked for someone’s attention'
    )
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Check your answers')
    await expect(summaryValue(page, 'Licence holder')).toHaveText(company.name)
    await expect(summaryValue(page, 'Marked for the attention of')).toHaveText('')
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('We are sending you a letter')
    await expect(page.locator('.govuk-inset-text')).not.toContainText('Accounts department')
    await expect(page.locator('.govuk-inset-text')).toContainText(company.name)
    await expect(page.locator('.govuk-inset-text')).toContainText(address.address1)
    await expect(page.locator('.govuk-inset-text')).toContainText(address.postcode)
  })

  test('cancels adding a licence', async ({ page, externalUrl }) => {
    await page.goto(`${externalUrl}/ext/licences/add/setup`)

    await expect(page.locator('h1')).toContainText('Add a licence')
    await page.locator('#licenceRef').fill(licence.licenceRef)
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText(
      'Tell us if you want the security code marked for someone’s attention'
    )
    await page.getByRole('button', { name: 'Continue' }).click()

    await expect(page.locator('h1')).toContainText('Check your answers')
    await page.getByRole('button', { name: 'Cancel' }).click()

    await expect(page.locator('h1')).toContainText('You are about to cancel adding this licence')
    await expect(page.locator('.govuk-summary-list')).toContainText(licence.licenceRef)
    await page.getByRole('button', { name: 'Confirm cancel' }).click()

    await expect(page.locator('h1')).toContainText('Your licences')
  })
})
