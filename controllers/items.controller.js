const service = require('../services/items.service');
const schema = require('../services/items.schema');
const api = (req) => req.baseUrl === '/api';
const form = (res, values) => res.render('items/form', { schema, values, errors: {} });

exports.list = async (req, res) => {
  const items = await service.list(req.query);
  if (api(req)) return res.json(items);
  res.render('items/list', { items, query: req.query, categories: schema.category.values, msg: req.query.msg });
};
exports.show = (req, res) => api(req) ? res.json(req.item) : res.render('items/show', { item: req.item, msg: req.query.msg });
exports.newForm = (req, res) => form(res, {});
exports.editForm = (req, res) => form(res, req.item);
exports.create = async (req, res) => {
  const item = await service.create(req.body);
  res.redirect(303, `/clubs/${item.id}?msg=created`);
};
exports.update = async (req, res) => {
  await service.update(req.item.id, req.body);
  res.redirect(303, `/clubs/${req.item.id}?msg=updated`);
};
exports.remove = async (req, res) => {
  await service.remove(req.item.id);
  res.redirect(303, '/clubs?msg=deleted');
};
