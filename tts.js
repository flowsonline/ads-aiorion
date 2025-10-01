
  export default async function handler(req, res){
    try {

if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
const { script, voice } = req.body || {};
if (!script) return res.status(200).json({ audioUrl: '' });
try {
  const OpenAI = (await import('openai')).default;
  const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const out = await client.audio.speech.create({ model: 'gpt-4o-mini-tts', voice: voice || 'alloy', input: script, format: 'mp3' });
  const arrayBuffer = await out.arrayBuffer();
  const base64 = Buffer.from(arrayBuffer).toString('base64');
  res.status(200).json({ audioUrl: `data:audio/mpeg;base64,${base64}` });
} catch (e) {
  res.status(200).json({ audioUrl: '', error: e?.message || 'TTS unavailable' });
}

    } catch (e) {
      console.error(e);
      const msg = e?.message || 'Unexpected error';
      if (!res.headersSent) res.status(200).json({ error: msg });
    }
  }
