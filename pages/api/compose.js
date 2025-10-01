
    export default async function handler(req, res){
      try {

  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { brandName, website, description, industry, goal, tone, platform, audience, palette } = req.body || {};
  if (!brandName || !description) return res.status(400).json({ error: 'brandName and description are required' });

  let generated = null;
  try {
    const OpenAI = (await import('openai')).default;
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const completion = await client.responses.create({
      model: 'gpt-4o-mini',
      input: [
        { role: 'system', content: 'You are Orion. Return strict JSON.' },
        { role: 'user', content:
`Brand: ${brandName}
Website: ${website || 'n/a'}
Industry: ${industry || 'general'}
Goal: ${goal || 'awareness'}
Tone: ${tone || 'friendly'}
Platform: ${platform || 'Instagram Reel 9:16'}
Audience: ${audience || 'general'}
Palette: ${palette || 'brand'}
Description: ${description}

Return strict JSON with keys: headline (<=60 chars), caption (two short lines), hashtags (array 6-10 lowercase items without #), script (60-80 word voiceover).` }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
      max_output_tokens: 700
    });
    generated = JSON.parse(completion.output_text);
  } catch (e) {
    const words = (description || '').split(/\W+/).filter(Boolean);
    const uniq = Array.from(new Set(words.map(w=>w.toLowerCase()))).slice(0, 10);
    const hash = (uniq.slice(0, 8).length ? uniq.slice(0,8) : ['brand','launch','promo','creative','media','social']);
    generated = {
      headline: (brandName + ': ' + (description || '').slice(0, 40)).slice(0, 60),
      caption: `${brandName} — ${description}`.slice(0, 120) + "\nLearn more at " + (website || '#'),
      hashtags: hash,
      script: `${brandName} presents: ${description}`.slice(0, 280)
    };
  }
  res.status(200).json(generated);

      } catch (e) {
        console.error(e);
        const msg = e?.message || 'Unexpected error';
        if (!res.headersSent) res.status(200).json({ error: msg });
      }
    }
