'use strict';

const express = require('express');
const controller = require('../controllers/events.controller');
const validate = require('../middleware/validate');
const methodNotAllowed = require('../middleware/methodNotAllowed');
const { validateEvent } = require('../models/events.model');

const router = express.Router();

router.route('/')
  .get(controller.list)
  .post(validate(validateEvent), controller.create)
  .all(methodNotAllowed(['GET', 'POST']));

router.route('/:id')
  .get(controller.getById)
  .put(validate(validateEvent), controller.replace)
  .patch(validate(validateEvent, { partial: true }), controller.update)
  .delete(controller.remove)
  .all(methodNotAllowed(['GET', 'PUT', 'PATCH', 'DELETE']));

module.exports = router;
