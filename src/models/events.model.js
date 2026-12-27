'use strict';

const fs = require('fs/promises');
const path = require('path');
const crypto = require('crypto');

const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'events.json');
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function isCalendarDate(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) {
    return false;
  }
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

const RULES = {
  title: { isValid: isNonEmptyString, message: 'title must be a non-empty string' },
  city: { isValid: isNonEmptyString, message: 'city must be a non-empty string' },
  date: { isValid: isCalendarDate, message: 'date must be a valid calendar date in YYYY-MM-DD format' },
  capacity: {
    isValid: (value) => Number.isInteger(value) && value > 0,
    message: 'capacity must be an integer greater than 0'
  }
};

function validateEvent(payload, { partial = false } = {}) {
  const details = [];
  const data = {};

  for (const [field, rule] of Object.entries(RULES)) {
    if (!Object.hasOwn(payload, field)) {
      if (!partial) {
        details.push(`${field} is required`);
      }
    } else if (!rule.isValid(payload[field])) {
      details.push(rule.message);
    } else {
      const value = payload[field];
      data[field] = typeof value === 'string' ? value.trim() : value;
    }
  }

  return { details, data };
}

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(DATA_FILE, 'utf8'));
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

async function writeAll(records) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, `${JSON.stringify(records, null, 2)}\n`, 'utf8');
}

async function findAll({ city } = {}) {
  const records = await readAll();
  if (typeof city !== 'string' || city.trim() === '') {
    return records;
  }
  const wanted = city.trim().toLowerCase();
  return records.filter((event) => event.city.trim().toLowerCase() === wanted);
}

async function findById(id) {
  const records = await readAll();
  return records.find((event) => event.id === id);
}

async function create(data) {
  const records = await readAll();
  const now = new Date().toISOString();
  const event = { id: crypto.randomUUID(), ...data, createdAt: now, updatedAt: now };
  records.push(event);
  await writeAll(records);
  return event;
}

async function update(id, changes) {
  const records = await readAll();
  const event = records.find((item) => item.id === id);
  if (!event) {
    return undefined;
  }
  Object.assign(event, changes, { updatedAt: new Date().toISOString() });
  await writeAll(records);
  return event;
}

async function remove(id) {
  const records = await readAll();
  const remaining = records.filter((event) => event.id !== id);
  if (remaining.length === records.length) {
    return false;
  }
  await writeAll(remaining);
  return true;
}

module.exports = { validateEvent, findAll, findById, create, update, remove };
