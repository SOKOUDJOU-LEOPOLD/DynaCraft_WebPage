export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.startsWith('/r2/')) {
      const key = decodeURIComponent(url.pathname.slice(4));
      const object = await env.MEDIA.get(key);
      if (!object) return new Response('Not Found', { status: 404 });

      const headers = new Headers();
      object.writeHttpMetadata(headers);
      headers.set('cache-control', 'public, max-age=86400');
      return new Response(object.body, { headers });
    }

    return env.ASSETS.fetch(request);
  }
};
