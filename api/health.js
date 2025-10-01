
export default async function handler(_req, res){
  res.status(200).json({
    ok: true,
    version: '1.4.0',
    hasOpenAI: !!process.env.OPENAI_API_KEY,
    hasShotstack: !!process.env.SHOTSTACK_API_KEY,
    shotstackHost: process.env.SHOTSTACK_HOST || 'https://api.shotstack.io',
    env: process.env.SHOTSTACK_ENV || 'v1'
  });
}
