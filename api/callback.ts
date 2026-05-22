import type { VercelRequest, VercelResponse } from '@vercel/node';

const GITHUB_ACCESS_TOKEN_URL = 'https://github.com/login/oauth/access_token';

function getCookie(req: VercelRequest, name: string): string | null {
  const cookie = req.headers.cookie;
  if (!cookie) return null;
  const match = cookie
    .split(';')
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null;
}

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
    const clientSecret = requireEnv('GITHUB_CLIENT_SECRET');

    const code = String(req.query.code || '');
    const state = String(req.query.state || '');
    const cookieState = getCookie(req, 'decap-cms-state');

    if (!code || !state || !cookieState || state !== cookieState) {
      res.status(400).send('Invalid OAuth state');
      return;
    }

    const tokenResponse = await fetch(GITHUB_ACCESS_TOKEN_URL, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
      }),
    });

    const tokenData = (await tokenResponse.json()) as { access_token?: string; error?: string; error_description?: string };

    if (!tokenResponse.ok || !tokenData.access_token) {
      const reason = tokenData.error_description || tokenData.error || 'Could not obtain access token';
      res.status(502).send(reason);
      return;
    }

    res.setHeader('Set-Cookie', 'decap-cms-state=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax; Secure');
    res.setHeader('Content-Type', 'text/html');
    res.status(200).send(`
<!doctype html>
<html>
  <body>
    <script>
      window.opener.postMessage('authorization:github:success:${tokenData.access_token}', window.location.origin);
      window.close();
    </script>
  </body>
</html>
`);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'OAuth callback error';
    res.status(500).send(message);
  }
}
