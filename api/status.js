
  export default async function handler(req, res){
    try {

const { id } = req.query;
if (!id) return res.status(400).json({ error: 'id required' });
const { getBase } = await import('../../lib/shotstack.js');
const { host, env } = getBase();
const url = `${host}/edit/${env}/render/${id}`;
const r = await fetch(url, { headers: { 'x-api-key': process.env.SHOTSTACK_API_KEY || '' } });
const text = await r.text();
let data; try{ data = JSON.parse(text); }catch{ data = { raw: text }; }
const status = data?.response?.status || data?.status || 'unknown';
const urlOut = data?.response?.url || data?.url || data?.data?.output?.url || null;
res.status(200).json({ status, url: urlOut, raw: data });

    } catch (e) {
      console.error(e);
      const msg = e?.message || 'Unexpected error';
      if (!res.headersSent) res.status(200).json({ error: msg });
    }
  }
