import crypto from 'node:crypto'

const getWebhookSecret = () => process.env.CASHFREE_SECRET_KEY

const verifySignature = (signature, timestamp, rawBody, secretKey) => {
  if (!signature || !timestamp || !rawBody || !secretKey) return false

  const expected = crypto
    .createHmac('sha256', secretKey)
    .update(`${timestamp}${rawBody}`)
    .digest('base64')

  try {
    return crypto.timingSafeEqual(Buffer.from(String(signature)), Buffer.from(expected))
  } catch {
    return false
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const secretKey = getWebhookSecret()
  const signature = req.headers['x-webhook-signature']
  const timestamp = req.headers['x-webhook-timestamp']
  const rawBody = typeof req.rawBody === 'string' ? req.rawBody : ''

  if (!secretKey) {
    res.status(500).json({ error: 'Cashfree webhook secret is not configured.' })
    return
  }

  if (!verifySignature(signature, timestamp, rawBody, secretKey)) {
    res.status(401).json({ error: 'Invalid webhook signature.' })
    return
  }

  if (process.env.NODE_ENV !== 'production') {
    console.log('Cashfree webhook received:', {
      eventType: req.body?.type || req.body?.event_type || 'unknown',
      orderId: req.body?.data?.order?.order_id || req.body?.data?.order_id || null,
    })
  }

  // TODO: Persist and reconcile webhook events idempotently before marking bookings paid.
  res.status(200).json({ ok: true })
}
