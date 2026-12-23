module.exports = (schema) => (req, res, next) => {
  const errors = {}, clean = {};
  for (const [name, r] of Object.entries(schema)) {
    const raw = String(req.body?.[name] ?? '').trim();
    if (!raw) { if (r.required) errors[name] = 'This field is required'; continue; }
    let v = raw, size = raw.length;
    if (r.type === 'number' || r.type === 'integer') {
      v = size = Number(raw);
      if (!Number.isFinite(v) || (r.type === 'integer' && !Number.isInteger(v))) errors[name] = 'Must be a whole number';
    } else if (r.type === 'date') {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(raw) || Number.isNaN(Date.parse(raw))) errors[name] = 'Invalid date';
    } else if (r.type === 'enum' && !r.values.includes(raw)) errors[name] = 'Invalid value';
    if (['string', 'number', 'integer'].includes(r.type) && !errors[name]) {
      if (r.min !== undefined && size < r.min) errors[name] = `Minimum ${r.min}`;
      if (r.max !== undefined && size > r.max) errors[name] = `Maximum ${r.max}`;
    }
    clean[name] = v;
  }
  if (Object.keys(errors).length) return next(Object.assign(new Error('Validation failed'), { status: 400, errors }));
  req.body = clean;
  next();
};
