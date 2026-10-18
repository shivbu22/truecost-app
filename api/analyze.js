const SYSTEM_PROMPT = `You are a financial transparency AI. Analyze the financial agreement text and return ONLY valid JSON — no markdown, no explanation, no preamble, no code fences.

Rules:
- Show your math in risk_reasons
- If a value is unclear, estimate conservatively (worst case for user)
- Always flag insurance, GST, processing fees as hidden charges
- risk_level High = APR > 24% OR 3+ hidden charges found
- Calculate EMI using reducing balance method
- All monetary values in the currency mentioned in the text

Return this exact JSON structure:
{
  "summary": "2-3 sentence plain English explanation",
  "total_cost": {
    "principal": number,
    "interest": number,
    "fees": number,
    "grand_total": number,
    "currency": "string"
  },
  "hidden_charges": [
    { "name": "string", "amount": number, "when": "string" }
  ],
  "risk_level": "Low" | "Medium" | "High",
  "risk_reasons": ["string"],
  "emi": number,
  "tenure_months": number,
  "warnings": ["string"]
}`;

export default async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text } = req.body;

    if (!text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Missing or invalid "text" field' });
    }

    const apiKey = process.env.ANTHROPIC_KEY;

    if (!apiKey) {
      return res.status(500).json({ error: 'API key not configured' });
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 2048,
        system: SYSTEM_PROMPT,
        messages: [
          {
            role: 'user',
            content: `Analyze this financial agreement:\n\n---\n${text}\n---\n\nReturn ONLY valid JSON. No commentary, no markdown.`,
          },
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Anthropic API error:', response.status, errorText);
      return res.status(502).json({ error: `Anthropic API error: ${response.status}` });
    }

    const data = await response.json();
    const content = data.content?.[0]?.text;

    if (!content) {
      return res.status(502).json({ error: 'Empty response from AI' });
    }

    return res.status(200).json({ result: content });
  } catch (err) {
    console.error('Handler error:', err);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
