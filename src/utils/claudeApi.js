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

export async function analyzeAgreement(text) {
  const response = await fetch('/api/analyze', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, systemPrompt: SYSTEM_PROMPT }),
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.status} — ${response.statusText}`);
  }

  const data = await response.json();
  return data.result;
}
