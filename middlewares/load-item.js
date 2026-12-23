const service = require('../services/items.service');
module.exports = async (req, res, next) => {
  req.item = await service.find(req.params.id);
  if (!req.item) return next(Object.assign(new Error('Club not found'), { status: 404 }));
  next();
};
