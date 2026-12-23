const { randomUUID } = require('node:crypto');
const repo = require('../models/items.repository');
const schema = require('./items.schema');
const fail = (status, message, errors) => Object.assign(new Error(message), { status, errors });
const SORT = ['name', 'memberCount'];

exports.list = async ({ q = '', category = '', sort = 'name', order = 'asc' }) => {
  if (typeof q !== 'string' || (category && !schema.category.values.includes(category)) || !SORT.includes(sort) || !['asc', 'desc'].includes(order))
    throw fail(400, 'Invalid query parameters');
  const s = q.toLowerCase();
  const items = (await repo.readAll()).filter((c) =>
    (!category || c.category === category) && [c.name, c.room, c.description].some((v) => (v || '').toLowerCase().includes(s)));
  items.sort((a, b) => (sort === 'memberCount' ? a.memberCount - b.memberCount : a.name.localeCompare(b.name)) * (order === 'asc' ? 1 : -1));
  return items;
};
exports.find = async (id) => (await repo.readAll()).find((b) => b.id === id);
// business rules: unique club name (409), members cannot exceed capacity (400)
const assertRules = (items, data, id) => {
  if (items.some((c) => c.name.toLowerCase() === data.name.toLowerCase() && c.id !== id))
    throw fail(409, 'Club name already exists', { name: 'A club with this name already exists' });
  if (data.memberCount > data.capacity)
    throw fail(400, 'Too many members', { memberCount: 'Members cannot exceed capacity' });
};
exports.create = async (data) => {
  const items = await repo.readAll();
  assertRules(items, data);
  const now = new Date().toISOString();
  const item = { id: randomUUID(), ...data, createdAt: now, updatedAt: now };
  await repo.writeAll([...items, item]);
  return item;
};
exports.update = async (id, data) => {
  const items = await repo.readAll();
  assertRules(items, data, id);
  await repo.writeAll(items.map((b) => (b.id === id ? { ...b, description: '', ...data, updatedAt: new Date().toISOString() } : b)));
};
exports.remove = async (id) => repo.writeAll((await repo.readAll()).filter((b) => b.id !== id));
