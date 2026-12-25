export default (err, req, res, next) => {
  const invalid = err.name === 'ValidationError';
  const status = invalid ? 400 : err.status || 500;
  if (status === 500) console.error(err);
  res.status(status).json({ message: invalid ? Object.values(err.errors).map(e => e.message).join('. ') : status === 500 ? 'Server error' : err.message });
};
