const { supabase } = require('../utils/supabaseClient');
const jwt = require('jsonwebtoken');

async function register(req, res) {
  const { email, password, full_name } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing email or password' });
  try {
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: false,
      user_metadata: { full_name }
    });
    if (error) return res.status(400).json({ error: error.message });
    // create profile row
    await supabase.from('profiles').insert([{ id: data.user.id, full_name }]);
    return res.json({ ok: true, user: { id: data.user.id, email } });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing email or password' });
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return res.status(401).json({ error: error.message });
    const token = data.session?.access_token;
    if (!token) return res.status(500).json({ error: 'No token returned' });
    // Optionally create a JWT using JWT_SECRET
    if (process.env.JWT_SECRET) {
      const payload = { sub: data.user.id, email: data.user.email };
      const jwtToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
      return res.json({ ok: true, token: jwtToken });
    }
    return res.json({ ok: true, token });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

async function logout(req, res) {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) return res.status(400).json({ error: 'Missing token' });
    await supabase.auth.signOut();
    return res.json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}

module.exports = { register, login, logout };
