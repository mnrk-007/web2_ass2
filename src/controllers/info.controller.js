'use strict';

const API_INFO = {
  fullName: 'Nurken Mamay',
  group: 'SE-2536',
  studentIdLastDigit: 5,
  variant: 5,
  resource: 'Events',
  basePath: '/api/events',
  endpoints: [
    { method: 'GET', path: '/', description: 'API info' },
    { method: 'GET', path: '/api/events', description: 'List all events (optional filter: ?city=<name>)' },
    { method: 'GET', path: '/api/events/:id', description: 'Get one event by id' },
    { method: 'POST', path: '/api/events', description: 'Create a new event' },
    { method: 'PUT', path: '/api/events/:id', description: 'Replace an event (all fields required)' },
    { method: 'PATCH', path: '/api/events/:id', description: 'Partially update an event' },
    { method: 'DELETE', path: '/api/events/:id', description: 'Delete an event' }
  ]
};

function getInfo(req, res) {
  res.status(200).json({ data: API_INFO });
}

module.exports = { getInfo };
