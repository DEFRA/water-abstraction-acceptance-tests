import userData from '../data/user.data.js'
import { applications } from '../default-values.js'

export const title = 'Disabled external user'
export const description =
  'A single external user with no associated licence or return data, whose account has been disabled'

export default function () {
  const user = userData(applications.EXTERNAL)

  user.enabled = false

  return {
    user
  }
}
