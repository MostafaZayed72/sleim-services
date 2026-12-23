import { fetchSiteContent } from '../utils/content'

export default defineEventHandler(async () => {
  return await fetchSiteContent()
})
