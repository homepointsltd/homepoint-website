/**
 * Processes a media URL for frontend rendering.
 *
 * Supports both Payload local file routes (e.g. `/api/media/file/image.webp`)
 * and absolute remote URLs from external storage.
 */
export const getMediaUrl = (url: string | null | undefined, cacheTag?: string | null): string => {
  if (!url) return ''

  const isAbsoluteUrl = /^https?:\/\//i.test(url)

  // Remote uploads already get unique filenames, so avoid cache-busting query params
  // that can bypass upstream caching and make slow origins even slower.
  if (isAbsoluteUrl) {
    return url
  }

  if (cacheTag && cacheTag !== '') {
    cacheTag = encodeURIComponent(cacheTag)
  }

  return cacheTag ? `${url}?${cacheTag}` : url
}
