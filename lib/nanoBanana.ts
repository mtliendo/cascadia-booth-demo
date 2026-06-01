interface GeneratePartnerImageOptions {
  username: string
  bio: string | null
  topLanguage: string
  partnerType: string
  level: number
  hp: number
}

function buildPrompt(data: GeneratePartnerImageOptions): string {
  return [
    `A cute fantasy creature battle partner for a developer named ${data.username}.`,
    `The creature embodies the ${data.partnerType} type.`,
    `It is level ${data.level} and looks ${data.level > 10 ? 'powerful and evolved' : 'young and eager'}.`,
    data.bio ? `Inspired by this personality: "${data.bio}".` : '',
    `The creature has visual motifs referencing ${data.topLanguage} programming.`,
    `Pixel art style, vibrant colors, white background, game-ready sprite aesthetic.`,
  ]
    .filter(Boolean)
    .join(' ')
}

export async function generatePartnerImage(
  options: GeneratePartnerImageOptions
): Promise<string> {
  const prompt = buildPrompt(options)

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image:generateContent`,
    {
      method: 'POST',
      headers: {
        'x-goog-api-key': process.env.NANO_BANANA_API_KEY!,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseModalities: ['TEXT', 'IMAGE'] },
      }),
    }
  )

  if (!response.ok) {
    const body = await response.text()
    throw new Error(`Gemini image generation error ${response.status}: ${body}`)
  }

  const data = await response.json()
  const parts: Array<{ text?: string; inlineData?: { mimeType: string; data: string } }> =
    data.candidates?.[0]?.content?.parts ?? []

  const imagePart = parts.find((p) => p.inlineData)
  if (!imagePart?.inlineData) {
    throw new Error('Gemini response contained no image data')
  }

  const { mimeType, data: base64 } = imagePart.inlineData
  return `data:${mimeType};base64,${base64}`
}
