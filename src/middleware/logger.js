'use strict';

function logger(req, res, next) {
  const startedAt = Date.now();
  const [pathname] = req.originalUrl.split('?');

  res.on('finish', () => {
    const duration = Date.now() - startedAt;
    console.log(
      `[${new Date().toISOString()}] ${req.id.slice(0, 8)} ${req.method} ${pathname} ${res.statusCode} - ${duration}ms`
    );
  });

  next();
}

module.exports = logger;
