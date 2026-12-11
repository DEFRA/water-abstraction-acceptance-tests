import buildLicenceEntity from '../entities/licence.entity.js'
import primaryUserData from '../data/primary-user.data.js'
import userVerificationData from '../data/user-verification.data.js'
import userVerificationDocumentData from '../data/user-verification-document.data.js'
import { regions } from '../default-values.js'

export const title = 'Licence with a legacy user verification'
export const description =
  'An unregistered licence and an external user with an outstanding user verification for it, created as the legacy service did, so the user can enter its security code'

export default function (region = null) {
  if (!region) {
    region = regions.WALES
  }

  const licenceEntity = buildLicenceEntity(region)

  const primaryUser = primaryUserData(licenceEntity.company)

  const userVerification = userVerificationData(primaryUser.licenceEntityRole)
  const userVerificationDocument = userVerificationDocumentData(userVerification, licenceEntity.licenceDocumentHeader)

  return {
    ...licenceEntity,
    ...primaryUser,
    userVerification,
    userVerificationDocument
  }
}
