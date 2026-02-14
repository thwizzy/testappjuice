import {
  getMissingEnv,
  jsonResponse,
  parseEventBody,
  sendContactEmail,
  validateContactPayload,
} from './_emailCore.mjs';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  'Access-Control-Allow-Methods': 'POST,OPTIONS',
};

export const handler = async (event) => {
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 204,
      headers: corsHeaders,
      body: '',
    };
  }

  if (event.httpMethod !== 'POST') {
    return {
      ...jsonResponse(405, { ok: false, error: 'Method not allowed.' }),
      headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' },
    };
  }

  const missingEnv = getMissingEnv();
  if (missingEnv.length > 0) {
    return {
      ...jsonResponse(500, {
        ok: false,
        error: `Missing email env vars: ${missingEnv.join(', ')}`,
      }),
      headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' },
    };
  }

  let payload;
  try {
    payload = parseEventBody(event);
  } catch (err) {
    return {
      ...jsonResponse(400, { ok: false, error: err.message }),
      headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' },
    };
  }

  const missingFields = validateContactPayload(payload);
  if (missingFields.length > 0) {
    return {
      ...jsonResponse(400, {
        ok: false,
        error: `Missing required fields: ${missingFields.join(', ')}`,
      }),
      headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' },
    };
  }

  try {
    const messageId = await sendContactEmail(payload);
    return {
      ...jsonResponse(200, { ok: true, messageId }),
      headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' },
    };
  } catch (error) {
    return {
      ...jsonResponse(502, {
        ok: false,
        error: 'Failed to send contact email.',
        details: error instanceof Error ? error.message : 'Unknown error',
      }),
      headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' },
    };
  }
};
