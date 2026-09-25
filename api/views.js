// Vercel serverless function: GET returns the visit count, POST adds one.
// Needs UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN (see README).
const KEY = 'portfolio:views';

export default async function handler(req, res) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return res.status(503).json({ error: 'Counter not configured' });
  const cmd = req.method === 'POST' ? 'incr' : 'get';
  const r = await fetch(`${url}/${cmd}/${KEY}`, { headers: { Authorization: `Bearer ${token}` } });
  const { result } = await r.json();
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({ views: Number(result ?? 0) });
}
