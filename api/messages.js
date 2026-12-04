export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const message =
    typeof req.body?.message === 'string' ? req.body.message.trim() : ''

  if (message.length < 2 || message.length > 2000) {
    return res
      .status(400)
      .json({ error: 'Message must be between 2 and 2,000 characters.' })
  }

  const sheetsWebhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL
  if (!sheetsWebhookUrl) {
    return res
      .status(503)
      .json({ error: 'Message service unavailable. Please try again later.' })
  }

  try {
    const sheetsResponse = await fetch(sheetsWebhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        receivedAt: new Date().toISOString(),
      }),
    })
    const sheetsResult = await sheetsResponse.json()

    if (!sheetsResponse.ok || sheetsResult.ok !== true) {
      console.error('Google Sheets rejected an anonymous message.')
      return res
        .status(502)
        .json({ error: 'Message service unavailable. Please try again later.' })
    }

    return res.status(200).json({ ok: true })
  } catch {
    console.error('Unable to deliver anonymous message to Google Sheets.')
    return res
      .status(502)
      .json({ error: 'Message service unavailable. Please try again later.' })
  }
}
