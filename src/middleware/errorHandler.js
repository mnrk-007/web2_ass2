'use strict';

const sendError = require('./sendError');

// Errors caused by the client; everything else is a server error.
function clientMessage(err) {
  if (err.type === 'entity.parse.failed') return 'Invalid JSON in request body';
  if (err.type === 'entity.too.large') return 'Request body is too large (max 1 MB)';
  if (err instanceof URIError) return 'Invalid URL encoding';
  return null;
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  const message = clientMessage(err);
  if (message) {
    return sendError(res, 400, message);
  }

  console.error(`[${req.id}]`, err.stack);
  sendError(res, 500, 'Internal server error', { requestId: req.id });
}

module.exports = errorHandler;
