const schema = require('../services/items.schema');
const NAMES = { 400: 'BadRequest', 404: 'NotFound', 409: 'Conflict', 500: 'InternalError' };
module.exports = (err, req, res, next) => {
  if (res.headersSent) return next(err);
  const status = err.status || 500;
  if (status === 500) console.error(err.stack);
  const message = status === 500 ? 'Something went wrong' : err.message;
  res.status(status);
  if (req.originalUrl.startsWith('/api/')) return res.json({ error: NAMES[status] || 'Error', message, errors: err.errors });
  if (err.errors && res.locals.action) return res.render('items/form', { schema, values: req.body, errors: err.errors });
  res.render('error', { status, message });
};
