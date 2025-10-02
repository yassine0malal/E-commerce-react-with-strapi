module.exports = ({ env }) => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),
  url: env('PUBLIC_URL', undefined),
  // When Strapi is running behind a proxy (Render, Heroku, etc.)
  // enable `proxy` so it trusts X-Forwarded-* headers and can
  // correctly detect HTTPS. This prevents the "Cannot send secure cookie over unencrypted connection" error.
  proxy: true,
  app: {
    keys: env.array('APP_KEYS'),
  },
  webhooks: {
    populateRelations: env.bool('WEBHOOKS_POPULATE_RELATIONS', false),
  },
});
