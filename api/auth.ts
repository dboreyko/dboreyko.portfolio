import type { VercelRequest, VercelResponse } from '@vercel/node';

const GITHUB_OAUTH_URL = 'https://github.com/login/oauth/authorize';

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  try {
    const clientId = requireEnv('GITHUB_CLIENT_ID');
    const provider = String(req.query.provider || 'github');

    if (provider !== 'github') {
      res.status(400).send('Unsupported provider');
      return;
    }

    const origin = `${req.headers['x-forwarded-proto'] || 'https'}://${req.headers.host}`;
    const redirectUri = `${origin}/api/callback`;

    const state = Math.random().toString(36).slice(2);
    res.setHeader('Set-Cookie', `decap-cms-state=${state}; HttpOnly; Path=/; SameSite=Lax; Secure`);

    const url = new URL(GITHUB_OAUTH_URL);
    url.searchParams.set('client_id', clientId);
    url.searchParams.set('redirect_uri', redirectUri);
    url.searchParams.set('scope', 'repo');
    url.searchParams.set('state', state);

    res.redirect(302, url.toString());
  } catch (error) {
    const message = error instanceof Error ? error.message : 'OAuth init error';
    res.status(500).send(message);
  }
}
