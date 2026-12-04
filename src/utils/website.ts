export const WEBSITE_ERROR = 'Enter a valid website address starting with http:// or https://'

/** Optional website: empty is fine, otherwise must be a valid http(s) URL with a host. */
export function isValidWebsite(value: string): boolean {
  const v = value.trim()
  if (!v) return true
  if (!/^https?:\/\//i.test(v)) return false
  try {
    const url = new URL(v)
    return !!url.hostname && url.hostname.includes('.')
  } catch {
    return false
  }
}
