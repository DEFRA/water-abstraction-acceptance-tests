import { generateUUID, generateVerificationCode } from 'water-abstraction-engine/test/generators.js'

export default function (licenceEntityRole) {
  return {
    id: generateUUID(),
    licenceEntityId: licenceEntityRole.licenceEntityId,
    companyEntityId: licenceEntityRole.companyEntityId,
    userId: null,
    verificationCode: generateVerificationCode(),
    verificationMethod: 'post',
    verifiedAt: null
  }
}
