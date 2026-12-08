/**
 * SubConsole – Gemini 2.5 Flash Receipt & Bank SMS Parser
 *
 * Usage Note:
 * Run this module inside a backend route, serverless function (Vercel / Cloud Run /
 * Cloudflare Worker), or local Node.js script so `GEMINI_API_KEY` stays private.
 */

const GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-2.5-flash';

export const SUBSCRIPTION_RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    name: {
      type: 'STRING',
      description: 'Clean service or merchant name, e.g. Netflix, Claude Pro, Google One'
    },
    price: {
      type: 'NUMBER',
      description: 'Numeric billing amount greater than 0'
    },
    currency: {
      type: 'STRING',
      enum: ['THB', 'USD'],
      description: 'Billing currency code (THB or USD)'
    },
    cycle: {
      type: 'STRING',
      enum: ['monthly', 'yearly'],
      description: 'Recurring billing frequency'
    },
    nextBillingDate: {
      type: 'STRING',
      description: 'Next renewal or trial expiration date in YYYY-MM-DD format'
    },
    paymentMethod: {
      type: 'STRING',
      description: 'Simple payment method label only (e.g. KBank Visa, SCB Mastercard, TrueMoney) without card numbers'
    },
    category: {
      type: 'STRING',
      enum: [
        'AI & Work Software',
        'Entertainment',
        'Cloud & Storage',
        'Health & Fitness',
        'Music',
        'Utilities & Other'
      ]
    },
    isTrial: {
      type: 'BOOLEAN',
      description: 'True if the receipt indicates a free trial before first charge'
    }
  },
  required: [
    'name',
    'price',
    'currency',
    'cycle',
    'nextBillingDate',
    'paymentMethod',
    'category',
    'isTrial'
  ]
};

/**
 * Parses bank SMS notification text or an invoice screenshot using Gemini 2.5 Flash.
 *
 * @param {Object} options
 * @param {string} options.apiKey - Your Google Gemini API key
 * @param {string} [options.text] - Raw email receipt or bank debit SMS text
 * @param {string} [options.base64Image] - Optional base64-encoded image string (without data URI prefix)
 * @param {string} [options.mimeType] - Image MIME type, e.g. "image/jpeg" or "image/png"
 * @returns {Promise<Object>} Structured subscription object ready to push to SubConsole state
 */
export async function parseSubscriptionWithGemini({
  apiKey,
  text = '',
  base64Image = null,
  mimeType = 'image/jpeg'
}) {
  if (!apiKey) {
    throw new Error('Missing GEMINI_API_KEY.');
  }

  const parts = [
    {
      text: [
        'Extract the recurring subscription details from this receipt or bank notification.',
        'Rules:',
        '1. For paymentMethod, return ONLY a clean label like "KBank Visa", "SCB Mastercard", or "TrueMoney" (strip all card digits).',
        '2. Format nextBillingDate strictly as YYYY-MM-DD.',
        text ? `Receipt / SMS Text:\n${text}` : ''
      ].filter(Boolean).join('\n')
    }
  ];

  if (base64Image) {
    parts.push({
      inlineData: {
        mimeType,
        data: base64Image
      }
    });
  }

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${apiKey}`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts }],
      generationConfig: {
        temperature: 0.1,
        responseMimeType: 'application/json',
        responseSchema: SUBSCRIPTION_RESPONSE_SCHEMA
      }
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API Error (${response.status}): ${errText}`);
  }

  const result = await response.json();
  const rawJson = result?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawJson) {
    throw new Error('No structured JSON returned from Gemini.');
  }

  return JSON.parse(rawJson);
}
