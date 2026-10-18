/**
 * Parse the raw AI response text into structured JSON.
 * Handles markdown code fences, partial JSON, and common formatting issues.
 */
export function parseAnalysisResponse(rawText) {
  if (!rawText) throw new Error('Empty response from AI');

  let cleaned = rawText.trim();

  // Strip markdown code fences if present
  cleaned = cleaned.replace(/```json\s*/gi, '').replace(/```\s*/g, '');

  // Try to extract JSON object
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('No JSON object found in response');
  }

  try {
    const parsed = JSON.parse(jsonMatch[0]);
    return validateResponse(parsed);
  } catch (e) {
    // Attempt to fix common JSON issues
    let fixedJson = jsonMatch[0]
      .replace(/,\s*}/g, '}')       // trailing commas before }
      .replace(/,\s*\]/g, ']')      // trailing commas before ]
      .replace(/'/g, '"')           // single quotes to double
      .replace(/(\w+)\s*:/g, '"$1":'); // unquoted keys

    try {
      const parsed = JSON.parse(fixedJson);
      return validateResponse(parsed);
    } catch (e2) {
      throw new Error('Failed to parse AI response as JSON');
    }
  }
}

function validateResponse(data) {
  // Ensure all required fields exist with defaults
  return {
    summary: data.summary || 'Analysis complete. See details below.',
    total_cost: {
      principal: data.total_cost?.principal || 0,
      interest: data.total_cost?.interest || 0,
      fees: data.total_cost?.fees || 0,
      grand_total: data.total_cost?.grand_total || 0,
      currency: data.total_cost?.currency || 'INR',
    },
    hidden_charges: Array.isArray(data.hidden_charges) ? data.hidden_charges : [],
    risk_level: ['Low', 'Medium', 'High'].includes(data.risk_level)
      ? data.risk_level
      : 'Medium',
    risk_reasons: Array.isArray(data.risk_reasons) ? data.risk_reasons : [],
    emi: data.emi || 0,
    tenure_months: data.tenure_months || 0,
    warnings: Array.isArray(data.warnings) ? data.warnings : [],
  };
}
