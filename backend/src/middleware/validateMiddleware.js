const validate = (schema) => (req, res, next) => {
  try {
    const parsed = schema.parse(req.body);
    req.body = parsed;
    next();
  } catch (error) {
    if (error.errors) {
      const messages = error.errors.map((e) => e.message);
      return res.status(400).json({ error: messages.join('. '), details: messages });
    }
    return res.status(400).json({ error: 'Invalid input data' });
  }
};

module.exports = validate;
