import { generateUUID } from 'water-abstraction-engine/test/generators.js'

import userData from '../data/user.data.js'
import { relativeToToday } from '../helpers/date.helpers.js'
import { applications } from '../default-values.js'

export const title = 'External user with an expired reset password link'
export const description =
  'A single external user with no associated licence or return data, with a reset password link sent more than 48 hours ago'

export default function () {
  const user = userData(applications.EXTERNAL)

  user.resetGuid = generateUUID()
  user.resetGuidCreatedAt = relativeToToday(-3)

  return {
    user
  }
}
