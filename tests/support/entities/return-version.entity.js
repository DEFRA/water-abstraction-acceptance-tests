/**
 * Builds a return version entity
 *
 * @module ReturnVersionEntity
 */

import returnRequirementData from '../data/return-requirement.data.js'
import returnRequirementPointData from '../data/return-requirement-point.data.js'
import returnRequirementPurposeData from '../data/return-requirement-purpose.data.js'
import returnVersionData from '../data/return-version.data.js'

/**
 * Builds a return version in its entirety: the return version itself, a return requirement, and its point and
 * purpose links — the minimum valid data a return version needs to exist against a licence.
 *
 * @param {object} licence - the licence the return version is for
 * @param {object} licenceVersionPurpose - the licence version purpose the return requirement is for
 * @param {object} point - the point the return requirement is for
 *
 * @returns {object} the `returnVersion`, `returnRequirement`, `returnRequirementPoint`, and `returnRequirementPurpose`
 * records
 */
export default function (licence, licenceVersionPurpose, point) {
  const returnVersion = returnVersionData(licence)
  const returnRequirement = returnRequirementData(returnVersion, licenceVersionPurpose)
  const returnRequirementPoint = returnRequirementPointData(returnRequirement, point)
  const returnRequirementPurpose = returnRequirementPurposeData(returnRequirement, licenceVersionPurpose)

  return {
    returnVersion,
    returnRequirement,
    returnRequirementPoint,
    returnRequirementPurpose
  }
}
