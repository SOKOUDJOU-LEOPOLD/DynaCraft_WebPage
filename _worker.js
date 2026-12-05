const R2_PUBLIC = 'https://pub-3944f87b3d6f44ecbc8424a1952446f6.r2.dev';

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/r2/')) {
      const r2Path = url.pathname.slice(4);
      const r2Response = await fetch(`${R2_PUBLIC}/${r2Path}`);
      if (!r2Response.ok) return new Response('Not Found', { status: 404 });

      const headers = new Headers(r2Response.headers);
      headers.set('cache-control', 'public, max-age=86400');
      return new Response(r2Response.body, { status: 200, headers });
    }

    return env.ASSETS.fetch(request);
  }
};
