module.exports = {
  name: { type: 'string', required: true, min: 2, max: 100 },
  category: { type: 'enum', required: true, values: ['sport', 'tech', 'art', 'academic'] },
  room: { type: 'string', required: true, min: 1, max: 20 },
  capacity: { type: 'integer', required: true, min: 1, max: 500 },
  memberCount: { type: 'integer', required: true, min: 0, max: 500 },
  description: { type: 'string', max: 500 },
};
