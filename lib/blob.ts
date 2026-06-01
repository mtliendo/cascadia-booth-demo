import { put } from '@vercel/blob'

export async function uploadImageToBlob(
  imageUrlOrBase64: string,
  filename: string
): Promise<string> {
  let body: ArrayBuffer

  if (imageUrlOrBase64.startsWith('http')) {
    const res = await fetch(imageUrlOrBase64)
    if (!res.ok) throw new Error(`Failed to fetch image: ${res.status}`)
    body = await res.arrayBuffer()
  } else {
    const base64 = imageUrlOrBase64.replace(/^data:image\/\w+;base64,/, '')
    const bytes = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0))
    body = bytes.buffer as ArrayBuffer
  }

  const { url } = await put(filename, body, {
    access: 'public',
    contentType: 'image/png',
  })

  return url
}
