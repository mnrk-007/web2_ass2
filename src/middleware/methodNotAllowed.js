'use strict';

const sendError = require('./sendError');

function methodNotAllowed(allowed) {
  return (req, res) => {
    res.set('Allow', allowed.join(', '));
    sendError(res, 405, `Method ${req.method} is not allowed on this path`);
  };
}

module.exports = methodNotAllowed;
