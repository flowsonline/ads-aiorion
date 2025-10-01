
export default async function handler(_req, res){
  res.status(200).json({ name: 'orion-social-media-ai-studio', version: '1.4.0' });
}
