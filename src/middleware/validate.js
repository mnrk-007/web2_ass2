'use strict';

const sendError = require('./sendError');

function validate(validator, options) {
  return (req, res, next) => {
    const { body } = req;
    if (body === null || typeof body !== 'object' || Array.isArray(body)) {
      return sendError(res, 400, 'Validation failed', {
        details: ['Request body must be a JSON object']
      });
    }

    const { details, data } = validator(body, options);
    if (details.length > 0) {
      return sendError(res, 400, 'Validation failed', { details });
    }

    req.body = data;
    next();
  };
}

module.exports = validate;
