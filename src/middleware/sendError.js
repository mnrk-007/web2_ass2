'use strict';

// The single place that builds the JSON error format.
function sendError(res, status, message, extra = {}) {
  res.status(status).json({ error: { status, message, ...extra } });
}

module.exports = sendError;
