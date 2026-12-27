'use strict';

const events = require('../models/events.model');
const sendError = require('../middleware/sendError');

async function list(req, res) {
  const result = await events.findAll({ city: req.query.city });
  res.status(200).json({ count: result.length, data: result });
}

async function getById(req, res) {
  const event = await events.findById(req.params.id);
  if (!event) {
    return sendError(res, 404, 'Event not found');
  }
  res.status(200).json({ data: event });
}

async function create(req, res) {
  const event = await events.create(req.body);
  res.status(201)
    .set('Location', `/api/events/${event.id}`)
    .json({ data: event });
}

// PUT and PATCH differ only in validation: PUT arrives with all fields, PATCH with some.
async function update(req, res) {
  const event = await events.update(req.params.id, req.body);
  if (!event) {
    return sendError(res, 404, 'Event not found');
  }
  res.status(200).json({ data: event });
}

async function remove(req, res) {
  const removed = await events.remove(req.params.id);
  if (!removed) {
    return sendError(res, 404, 'Event not found');
  }
  res.status(204).end();
}

module.exports = { list, getById, create, replace: update, update, remove };
