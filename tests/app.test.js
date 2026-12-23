const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const app = require('../app');
const file = `${__dirname}/../data/clubs.json`;
const seed = fs.readFileSync(file);
let server, url;
test.before(() => new Promise((done) => { server = app.listen(0, () => { url = `http://localhost:${server.address().port}`; done(); }); }));
test.after(() => { server.close(); fs.writeFileSync(file, seed); });
const get = (p) => fetch(url + p);
const post = (p, body) => fetch(url + p, { method: 'POST', redirect: 'manual', body: new URLSearchParams(body) });

test('statuses', async () => {
  const cases = { '/': 200, '/about': 200, '/clubs': 200, '/clubs/new': 200, '/api/clubs': 200, '/api/clubs?sort=bad': 400, '/api/clubs/nope': 404, '/nope': 404,
    '/calculator': 200, '/api/calculate?totalSessions=20&attendedSessions=15&excusedAbsences=0': 200, '/api/calculate': 400 };
  for (const [p, s] of Object.entries(cases)) assert.equal((await get(p)).status, s, p);
});
test('create, escape, rules, update, delete', async () => {
  const club = { name: '<script>alert(1)</script>', category: 'tech', room: 'C1', capacity: '10', memberCount: '0' };
  const created = await post('/clubs', club);
  assert.equal(created.status, 303);
  const path = created.headers.get('location').split('?')[0];
  const html = await (await get(path)).text();
  assert.ok(!html.includes('<script>alert'));
  assert.equal((await get(`${path}/edit`)).status, 200);
  assert.equal((await post('/clubs', club)).status, 409);
  assert.equal((await post(path, { ...club, memberCount: '11' })).status, 400);
  assert.equal((await post(path, { ...club, memberCount: '5' })).status, 303);
  assert.equal((await post(`${path}/delete`, {})).status, 303);
  assert.equal((await get(path)).status, 404);
});
