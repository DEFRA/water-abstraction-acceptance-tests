import buildLicenceEntity from '../entities/licence.entity.js'
import registeredLicenceScenario from './registered-licence.scenario.js'
import { regions } from '../default-values.js'
import { mergeByKey } from '../helpers/scenario.helpers.js'

export const title = 'Registered licence and unregistered licence'
export const description =
  'A licence that has been registered (primary user), plus a second licence that has not been registered to anyone'

export default function (region = null) {
  if (!region) {
    region = regions.WALES
  }

  const registeredLicence = registeredLicenceScenario(region)
  const unregisteredLicence = buildLicenceEntity(region)

  return mergeByKey(registeredLicence, unregisteredLicence)
}
