const fs = require('node:fs/promises');
const path = require('node:path');
const file = path.join(__dirname, '../data/clubs.json');
exports.readAll = async () => JSON.parse(await fs.readFile(file, 'utf8'));
exports.writeAll = (items) => fs.writeFile(file, JSON.stringify(items, null, 2));
