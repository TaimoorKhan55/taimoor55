const jwt = require('jsonwebtoken');
const { supabase } = require('../utils/supabaseClient');

module.exports = async function authenticateUser(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return res.status(401).json({ error: 'Missing token' });
  const token = authHeader.split(' ')[1];
  try {
    // Verify JWT locally using JWT_SECRET if available, otherwise verify via supabase
    if (process.env.JWT_SECRET) {
      const payload = jwt.verify(token, process.env.JWT_SECRET);
      req.user = payload;
      return next();
    }
    // fallback: use supabase to get user
    const { data, error } = await supabase.auth.getUser(token);
    if (error || !data) return res.status(401).json({ error: 'Invalid token' });
    req.user = data.user;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
};
