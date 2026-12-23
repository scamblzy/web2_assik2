const router = require('express').Router();
const c = require('../controllers/items.controller');
const loadItem = require('../middlewares/load-item');
const validate = require('../middlewares/validate')(require('../services/items.schema'));
// tells the error handler where to re-show the form
const action = (req, res, next) => { res.locals.action = req.originalUrl.split('?')[0]; next(); };
router.get('/', c.list);
router.post('/', action, validate, c.create);
router.get('/new', (req, res, next) => { res.locals.action = '/clubs'; next(); }, c.newForm);
router.get('/:id', loadItem, c.show);
router.get('/:id/edit', loadItem, (req, res, next) => { res.locals.action = `/clubs/${req.item.id}`; next(); }, c.editForm);
router.post('/:id', loadItem, action, validate, c.update);
router.post('/:id/delete', loadItem, c.remove);
module.exports = router;
