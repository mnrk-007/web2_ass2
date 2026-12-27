'use strict';

const sendError = require('./sendError');

function notFound(req, res) {
  sendError(res, 404, 'Route not found');
}

module.exports = notFound;
