const history = require('../services/history.service');
const { validate } = require('../lib/validate');
const fail = (errors) => Object.assign(new Error('Validation failed'), { status: 400, errors });

const render = async (res, query, result, errors) =>
  res.render('calculator', { query, result, errors, history: await history.list(10) });

exports.page = (req, res) => render(res, {}, null, {});
exports.submit = async (req, res) => {
  const body = req.body ?? {};
  const v = validate(body);
  if (!v.ok) return render(res.status(400), body, null, v.errors);
  const { result } = await history.calculateAndSave(v.values);
  await render(res, body, result, {});
};
exports.api = async (req, res) => {
  const v = validate(req.query);
  if (!v.ok) throw fail(v.errors);
  res.json({ input: v.values, ...(await history.calculateAndSave(v.values)) });
};
exports.history = async (req, res) => {
  const { limit = '20' } = req.query;
  if (!/^\d+$/.test(limit) || limit < 1 || limit > 100) throw fail({ limit: 'Limit must be a whole number between 1 and 100' });
  res.json(await history.list(Number(limit)));
};
exports.csv = async (req, res) => {
  const rows = (await history.list(Infinity)).map((e) =>
    [e.id, ...['totalSessions', 'attendedSessions', 'excusedAbsences'].map((k) => e.input[k]),
      e.result.attendancePercent, e.result.status, e.result.canMissMore, e.createdAt].join(','));
  res.attachment('history.csv').send(['id,totalSessions,attendedSessions,excusedAbsences,attendancePercent,status,canMissMore,createdAt', ...rows].join('\n') + '\n');
};  