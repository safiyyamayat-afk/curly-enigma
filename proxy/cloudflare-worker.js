/**
 * Mayat Study Hub v22.0 — Optional Free-Tier Cloudflare Worker Proxy for Gemini Vision
 * Keeps your Gemini API key 100% server-side (never exposed in client-side JS or GitHub).
 *
 * Deployment (Free Tier: 100,000 requests/day):
 * 1. Create a free Cloudflare account -> Workers & Pages -> Create Worker.
 * 2. Paste this file into the Worker editor and click Deploy.
 * 3. In Worker Settings -> Variables and Secrets, add a Secret named:
 *      GEMINI_API_KEY = <your free Google AI Studio key>
 * 4. Optional: set ALLOWED_ORIGIN = https://safiyyamayat-afk.github.io
 * 5. Paste your Worker URL (e.g. https://mayat-vision.<you>.workers.dev) into
 *    Mayat Study Hub -> Snap & Analyze -> AI Vision Connection -> Proxy URL.
 */
export default {
  async fetch(request, env) {
    const allowedOrigin = env.ALLOWED_ORIGIN || 'https://safiyyamayat-afk.github.io';
    const origin = request.headers.get('Origin') || '';
    const corsOrigin = (origin === allowedOrigin || origin.startsWith('http://localhost')) ? origin : allowedOrigin;

    const corsHeaders = {
      'Access-Control-Allow-Origin': corsOrigin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ error: 'Method not allowed' }), {
        status: 405,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
    if (!env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: 'Server missing GEMINI_API_KEY secret' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    try {
      const payload = await request.json();
      const model = (payload && payload.model) || 'gemini-3.5-flash-lite';
      const body = payload && payload.body ? payload.body : payload;
      const upstream = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(env.GEMINI_API_KEY)}`;

      const resp = await fetch(upstream, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const text = await resp.text();
      return new Response(text, {
        status: resp.status,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: String(err && err.message ? err.message : err) }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }
  },
};
