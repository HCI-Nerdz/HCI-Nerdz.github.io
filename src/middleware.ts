import { defineMiddleware } from 'astro:middleware';

/** Dev does not serve public/agent-canvas/index.html at /agent-canvas/. Production does. */
export const onRequest = defineMiddleware(async (context, next) => {
  if (import.meta.env.DEV && context.url.pathname === '/agent-canvas/') {
    return context.redirect('/agent-canvas/index.html');
  }
  return next();
});
