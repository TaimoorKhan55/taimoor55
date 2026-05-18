const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const dotenv = require('dotenv');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');
const { testDb } = require('./src/utils/supabaseClient');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

const generalLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(generalLimiter);

app.get('/', (req, res) => res.json({ ok: true, message: 'Election backend running' }));

app.get('/api/debug/db-test', async (req, res) => {
  try {
    const info = await testDb();
    res.json({ ok: true, info });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// routes
const authRoutes = require('./src/routes/auth');
app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
