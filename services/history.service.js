const repo = require('../models/history.repository');
const { calculate } = require('../lib/calculator');

exports.calculateAndSave = async (input) => {
  const result = calculate(input);
  const entry = await repo.addEntry(input, result);
  return { result, calculatedAt: entry.createdAt };
};
exports.list = (limit) => repo.getHistory(limit);