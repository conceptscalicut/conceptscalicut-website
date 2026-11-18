// Blog editor (/admin) login with GitHub. Needs GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET in Cloudflare.
export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const state = crypto.randomUUID();
  const gh = new URL('https://github.com/login/oauth/authorize');
  gh.searchParams.set('client_id', (env.GITHUB_CLIENT_ID || '').trim());
  gh.searchParams.set('redirect_uri', url.origin + '/api/callback');
  gh.searchParams.set('scope', 'public_repo,read:user');
  gh.searchParams.set('state', state);
  return new Response(null, { status: 302, headers: {
    Location: gh.toString(),
    'Set-Cookie': `cms_state=${state}; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
  } });
}
