import { generateUUID } from 'water-abstraction-engine/test/generators.js'

import userData from '../data/user.data.js'
import { relativeToToday } from '../helpers/date.helpers.js'
import { applications } from '../default-values.js'

export const title = 'External user who has never signed in'
export const description =
  'A single external user with no associated licence or return data, who has never signed in and was sent their create password link more than 48 hours ago'

export default function () {
  const user = userData(applications.EXTERNAL)

  user.lastLogin = null
  user.resetGuid = generateUUID()
  user.resetGuidCreatedAt = relativeToToday(-3)
  user.resetRequired = 1

  return {
    user
  }
}
