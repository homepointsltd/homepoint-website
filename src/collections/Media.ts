import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  CollectionAfterReadHook,
  CollectionConfig,
  PayloadRequest,
} from 'payload'

import {
  FixedToolbarFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'
import { readFile } from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'

import { anyone } from '../access/anyone'
import { authenticated } from '../access/authenticated'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const DEFAULT_REMOTE_UPLOAD_URL = 'https://nyatidigital.com/upload.php'
const REMOTE_MEDIA_SYNC_CONTEXT_KEY = 'skipRemoteMediaSync'
const mediaSizeNames = ['thumbnail', 'square', 'small', 'medium', 'large', 'xlarge', 'og'] as const

type MediaSizeName = (typeof mediaSizeNames)[number]

type MediaSize = {
  filename?: null | string
  filesize?: null | number
  height?: null | number
  mimeType?: null | string
  url?: null | string
  width?: null | number
}

type MediaDoc = {
  filename?: null | string
  id: number | string
  mimeType?: null | string
  remoteSizes?: null | Partial<Record<MediaSizeName, { url?: null | string } | null | undefined>>
  remoteThumbnailURL?: null | string
  remoteUrl?: null | string
  sizes?: null | Record<string, MediaSize | null | undefined>
  thumbnailURL?: null | string
  url?: null | string
}

type RemoteUploadResult = {
  message?: string
  success?: boolean
  url?: string
}

type RemoteDeleteResult = {
  deleted?: boolean
  message?: string
  success?: boolean
}

const formatFileSize = (sizeInBytes: number) => {
  if (!Number.isFinite(sizeInBytes) || sizeInBytes <= 0) {
    return '0 B'
  }

  const units = ['B', 'KB', 'MB', 'GB']
  const unitIndex = Math.min(Math.floor(Math.log(sizeInBytes) / Math.log(1024)), units.length - 1)
  const value = sizeInBytes / 1024 ** unitIndex

  return `${value >= 10 || unitIndex === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[unitIndex]}`
}

const getRemoteUploadConfig = () => {
  const apiKey = process.env.HOMEPOINT_MEDIA_UPLOAD_API_KEY
  const endpoint = process.env.HOMEPOINT_MEDIA_UPLOAD_URL || DEFAULT_REMOTE_UPLOAD_URL

  if (!apiKey) {
    throw new Error('Missing HOMEPOINT_MEDIA_UPLOAD_API_KEY. Media uploads cannot be synced to remote storage.')
  }

  return {
    apiKey,
    endpoint,
  }
}

const collectRemoteUrls = (doc: MediaDoc | null | undefined) => {
  const urls = new Set<string>()

  if (doc?.remoteUrl) {
    urls.add(doc.remoteUrl)
  }

  if (doc?.remoteThumbnailURL) {
    urls.add(doc.remoteThumbnailURL)
  }

  if (doc?.remoteSizes) {
    Object.values(doc.remoteSizes).forEach((size) => {
      if (size?.url) {
        urls.add(size.url)
      }
    })
  }

  return [...urls]
}

const findRemoteUrlByFilename = (doc: MediaDoc | null | undefined, fileName: string) => {
  if (!doc || !fileName) {
    return undefined
  }

  if (doc.filename === fileName) {
    return doc.remoteUrl || undefined
  }

  for (const sizeName of mediaSizeNames) {
    const size = doc.sizes?.[sizeName]
    const remoteSize = doc.remoteSizes?.[sizeName]

    if (size?.filename === fileName && remoteSize?.url) {
      return remoteSize.url
    }
  }

  return undefined
}

const applyRemoteMediaUrls = (doc: MediaDoc | null | undefined): MediaDoc | null | undefined => {
  if (!doc) {
    return doc
  }

  const updatedDoc: MediaDoc = {
    ...doc,
  }

  if (doc.remoteUrl) {
    updatedDoc.url = doc.remoteUrl
  }

  if (doc.remoteThumbnailURL) {
    updatedDoc.thumbnailURL = doc.remoteThumbnailURL
  }

  if (doc.sizes) {
    updatedDoc.sizes = Object.fromEntries(
      Object.entries(doc.sizes).map(([sizeName, sizeValue]) => {
        const remoteSize = doc.remoteSizes?.[sizeName as MediaSizeName]

        if (!sizeValue || !remoteSize?.url) {
          return [sizeName, sizeValue] as const
        }

        return [
          sizeName,
          {
            ...sizeValue,
            url: remoteSize.url,
          },
        ] as const
      }),
    )
  }

  return updatedDoc
}

const getFileBuffer = async (file: PayloadRequest['file']) => {
  if (!file) {
    throw new Error('Payload request did not include an upload file.')
  }

  if (file.tempFilePath) {
    return readFile(file.tempFilePath)
  }

  return file.data
}

const uploadRemoteAsset = async ({
  apiKey,
  buffer,
  endpoint,
  filename,
  mimeType,
}: {
  apiKey: string
  buffer: Buffer
  endpoint: string
  filename: string
  mimeType?: null | string
}) => {
  const formData = new FormData()
  const fileSize = formatFileSize(buffer.byteLength)

  formData.append('action', 'upload')
  formData.append('api_key', apiKey)
  formData.append(
    'file',
    new Blob([buffer], {
      type: mimeType || 'application/octet-stream',
    }),
    filename,
  )

  const response = await fetch(endpoint, {
    body: formData,
    method: 'POST',
  })

  const responseText = await response.text()

  let payload: RemoteUploadResult

  try {
    payload = JSON.parse(responseText) as RemoteUploadResult
  } catch {
    throw new Error(`Remote upload endpoint returned invalid JSON for ${filename} (${fileSize}).`)
  }

  if (!response.ok || !payload.success || !payload.url) {
    const details = payload.message || `Remote upload failed for ${filename}.`
    throw new Error(`Remote upload failed for ${filename} (${fileSize}). ${details}`)
  }

  return payload.url
}

const deleteRemoteAsset = async ({
  apiKey,
  endpoint,
  url,
}: {
  apiKey: string
  endpoint: string
  url: string
}) => {
  const response = await fetch(endpoint, {
    body: JSON.stringify({
      action: 'delete',
      api_key: apiKey,
      url,
    }),
    headers: {
      'Content-Type': 'application/json',
    },
    method: 'POST',
  })

  const responseText = await response.text()

  let payload: RemoteDeleteResult

  try {
    payload = JSON.parse(responseText) as RemoteDeleteResult
  } catch {
    throw new Error(`Remote delete endpoint returned invalid JSON for ${url}.`)
  }

  if (!response.ok || !payload.success) {
    throw new Error(payload.message || `Remote delete failed for ${url}.`)
  }
}

const deleteRemoteAssets = async ({
  endpoint,
  apiKey,
  urls,
}: {
  endpoint: string
  apiKey: string
  urls: string[]
}) => {
  const uniqueUrls = [...new Set(urls.filter(Boolean))]

  await Promise.all(uniqueUrls.map((url) => deleteRemoteAsset({ apiKey, endpoint, url })))
}

const buildInternalRequest = (req: PayloadRequest): Partial<PayloadRequest> => {
  return {
    ...req,
    file: undefined,
    payloadUploadSizes: undefined,
  }
}

const syncRemoteMedia: CollectionAfterChangeHook = async ({ doc, previousDoc, req }) => {
  if (req.context?.[REMOTE_MEDIA_SYNC_CONTEXT_KEY] || !req.file) {
    return doc
  }

  const mediaDoc = doc as MediaDoc

  if (!mediaDoc?.id || !mediaDoc.filename) {
    return doc
  }

  const { apiKey, endpoint } = getRemoteUploadConfig()
  const originalBuffer = await getFileBuffer(req.file)
  const originalUrl = await uploadRemoteAsset({
    apiKey,
    buffer: originalBuffer,
    endpoint,
    filename: mediaDoc.filename,
    mimeType: mediaDoc.mimeType || req.file.mimetype,
  })

  const updatedSizes = mediaDoc.sizes
    ? Object.fromEntries(
        await Promise.all(
          Object.entries(mediaDoc.sizes).map(async ([sizeName, sizeValue]) => {
            if (!sizeValue?.filename) {
              return [sizeName, sizeValue] as const
            }

            const buffer = req.payloadUploadSizes?.[sizeName]

            if (!buffer) {
              return [sizeName, sizeValue] as const
            }

            const remoteUrl = await uploadRemoteAsset({
              apiKey,
              buffer,
              endpoint,
              filename: sizeValue.filename,
              mimeType: sizeValue.mimeType || mediaDoc.mimeType || req.file?.mimetype,
            })

            return [
              sizeName,
              {
                ...sizeValue,
                url: remoteUrl,
              },
            ] as const
          }),
        ),
      )
    : undefined

  const remoteSizes = updatedSizes
    ? Object.fromEntries(
        Object.entries(updatedSizes)
          .filter(([, sizeValue]) => Boolean(sizeValue?.url))
          .map(([sizeName, sizeValue]) => [
            sizeName,
            {
              url: sizeValue?.url,
            },
          ]),
      )
    : undefined

  const thumbnailUrl =
    typeof updatedSizes?.thumbnail === 'object' && updatedSizes.thumbnail?.url
      ? updatedSizes.thumbnail.url
      : originalUrl

  const previousUrls = collectRemoteUrls(previousDoc as MediaDoc | undefined)

  const updatedDoc = await req.payload.update({
    id: mediaDoc.id,
    collection: 'media',
    context: {
      ...req.context,
      [REMOTE_MEDIA_SYNC_CONTEXT_KEY]: true,
    },
    data: {
      remoteSizes,
      remoteThumbnailURL: thumbnailUrl,
      remoteUrl: originalUrl,
    },
    depth: 0,
    overrideAccess: true,
    req: buildInternalRequest(req),
  })

  const currentUrls = collectRemoteUrls(updatedDoc as MediaDoc)
  const staleUrls = previousUrls.filter((url) => !currentUrls.includes(url))

  if (staleUrls.length > 0) {
    try {
      await deleteRemoteAssets({
        apiKey,
        endpoint,
        urls: staleUrls,
      })
    } catch (error) {
      req.payload.logger.error({
        err: error,
        msg: `Failed to delete replaced remote media assets for document ${mediaDoc.id}.`,
      })
    }
  }

  return updatedDoc
}

const cleanupRemoteMedia: CollectionAfterDeleteHook = async ({ doc, req }) => {
  const urls = collectRemoteUrls(doc as MediaDoc | undefined)

  if (urls.length === 0) {
    return doc
  }

  try {
    const { apiKey, endpoint } = getRemoteUploadConfig()

    await deleteRemoteAssets({
      apiKey,
      endpoint,
      urls,
    })
  } catch (error) {
    req.payload.logger.error({
      err: error,
      msg: `Failed to delete remote media assets for document ${String((doc as MediaDoc | undefined)?.id ?? 'unknown')}.`,
    })
  }

  return doc
}

const exposeRemoteMediaUrls: CollectionAfterReadHook = ({ doc }) => {
  return applyRemoteMediaUrls(doc as MediaDoc | undefined)
}

export const Media: CollectionConfig = {
  slug: 'media',
  folders: true,
  access: {
    create: authenticated,
    delete: authenticated,
    read: anyone,
    update: authenticated,
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      //required: true,
    },
    {
      name: 'caption',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [...rootFeatures, FixedToolbarFeature(), InlineToolbarFeature()]
        },
      }),
    },
    {
      name: 'remoteUrl',
      type: 'text',
      admin: {
        hidden: true,
        readOnly: true,
      },
    },
    {
      name: 'remoteThumbnailURL',
      type: 'text',
      admin: {
        hidden: true,
        readOnly: true,
      },
    },
    {
      name: 'remoteSizes',
      type: 'group',
      admin: {
        hidden: true,
      },
      fields: mediaSizeNames.map((sizeName) => ({
        name: sizeName,
        type: 'group',
        admin: {
          hidden: true,
        },
        fields: [
          {
            name: 'url',
            type: 'text',
            admin: {
              hidden: true,
              readOnly: true,
            },
          },
        ],
      })),
    },
  ],
  hooks: {
    afterRead: [exposeRemoteMediaUrls],
    afterDelete: [cleanupRemoteMedia],
    afterChange: [syncRemoteMedia],
  },
  upload: {
    // Keep Payload's upload metadata generation, but store the actual files remotely for Vercel compatibility.
    disableLocalStorage: true,
    handlers: [
      (_req, { doc, params }): Promise<Response> => {
        const remoteUrl = findRemoteUrlByFilename(doc as MediaDoc | undefined, params.filename)

        if (!remoteUrl) {
          return Promise.resolve(
            new Response(null, {
              status: 404,
              statusText: 'Remote media URL not found',
            }),
          )
        }

        return fetch(remoteUrl).then<Response>((response) => {
          if (!response.ok) {
            return new Response(null, {
              status: response.status,
              statusText: response.statusText,
            })
          }

          return new Response(response.body, {
            headers: new Headers(response.headers),
            status: response.status,
            statusText: response.statusText,
          })
        })
      },
    ],
    staticDir: path.resolve(dirname, '../../public/media'),
    adminThumbnail: ({ doc }) => {
      const mediaDoc = doc as MediaDoc | undefined

      return mediaDoc?.remoteThumbnailURL || mediaDoc?.remoteUrl || mediaDoc?.thumbnailURL || mediaDoc?.url || null
    },
    focalPoint: true,
    imageSizes: [
      {
        name: 'thumbnail',
        width: 300,
      },
      {
        name: 'square',
        width: 500,
        height: 500,
      },
      {
        name: 'small',
        width: 600,
      },
      {
        name: 'medium',
        width: 900,
      },
      {
        name: 'large',
        width: 1400,
      },
      {
        name: 'xlarge',
        width: 1920,
      },
      {
        name: 'og',
        width: 1200,
        height: 630,
        crop: 'center',
      },
    ],
  },
}
