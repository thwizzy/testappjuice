export const handler = async () => {
  return {
    statusCode: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
    body: JSON.stringify({
      ok: true,
      service: 'email-order-api',
      timestamp: new Date().toISOString(),
      runtime: 'netlify-function',
    }),
  };
};
