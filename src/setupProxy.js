const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function (app) {
  // When Express matches '/api', it strips that prefix before passing to middleware.
  // pathRewrite restores it so the backend receives the full path.
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'http://localhost:8000',
      changeOrigin: true,
      pathRewrite: { '^/': '/api/' },
    })
  );

  app.use(
    '/health',
    createProxyMiddleware({
      target: 'http://localhost:8000',
      changeOrigin: true,
      pathRewrite: { '^.*$': '/health' },
    })
  );
};
