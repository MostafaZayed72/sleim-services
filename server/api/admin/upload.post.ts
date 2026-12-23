import crypto from 'node:crypto'
import { requireAdmin } from '../../utils/auth'

export default defineEventHandler(async (event) => {
  requireAdmin(event)

  const config = useRuntimeConfig()
  const cloudName = (config.cloudinaryCloudName || process.env.CLOUDINARY_CLOUD_NAME || '').trim()
  const apiKey = (config.cloudinaryApiKey || process.env.CLOUDINARY_API_KEY || '').trim()
  const apiSecret = (config.cloudinaryApiSecret || process.env.CLOUDINARY_API_SECRET || '').trim()

  if (!cloudName || !apiKey || !apiSecret) {
    throw createError({
      statusCode: 503,
      statusMessage: 'إعدادات Cloudinary غير مكتملة في ملف .env',
    })
  }

  const formParts = await readMultipartFormData(event)
  const filePart = formParts?.find((p) => p.name === 'file' && p.data?.length)

  if (!filePart) {
    throw createError({
      statusCode: 400,
      statusMessage: 'يرجى اختيار ملف صورة للرفع',
    })
  }

  const timestamp = Math.floor(Date.now() / 1000)
  const folder = 'sleim-services'
  const signatureBase = `folder=${folder}&timestamp=${timestamp}${apiSecret}`
  const signature = crypto.createHash('sha1').update(signatureBase).digest('hex')

  const formData = new FormData()
  const mime = filePart.type || 'image/jpeg'
  const blob = new Blob([new Uint8Array(filePart.data)], { type: mime })
  formData.append('file', blob, filePart.filename || 'upload.jpg')
  formData.append('api_key', apiKey)
  formData.append('timestamp', String(timestamp))
  formData.append('folder', folder)
  formData.append('signature', signature)

  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: 'POST',
    body: formData,
  })

  const data = (await response.json()) as {
    secure_url?: string
    public_id?: string
    error?: { message?: string }
  }

  if (!response.ok || !data.secure_url) {
    throw createError({
      statusCode: 502,
      statusMessage: data.error?.message || 'فشل رفع الصورة إلى Cloudinary',
    })
  }

  return {
    url: data.secure_url,
    publicId: data.public_id,
  }
})
