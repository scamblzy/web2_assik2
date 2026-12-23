const router = require('express').Router();
const c = require('../controllers/items.controller');
const calc = require('../controllers/calculator.controller');
router.get('/clubs', c.list);
router.get('/clubs/:id', require('../middlewares/load-item'), c.show);
router.get('/calculate', calc.api);
router.get('/history', calc.history);
router.get('/history.csv', calc.csv);
module.exports = router;    