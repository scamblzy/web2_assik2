const path = require('node:path');
const express = require('express');
const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.locals.config = require('./config');
app.locals.msg = null;
// order: parsers and static -> logger -> routes -> 404 -> errors
app.use(express.urlencoded({ extended: false }), express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(require('./middlewares/logger'));
app.use('/', require('./routes/pages.routes'));
app.use('/clubs', require('./routes/items.routes'));
app.use('/calculator', require('./routes/calculator.routes'));
app.use('/api', require('./routes/api.routes'));
app.use(require('./middlewares/not-found'));
app.use(require('./middlewares/error-handler'));
module.exports = app;
