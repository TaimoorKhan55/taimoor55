// Vercel serverless handler: POST /api/auth/login
import { login } from '../../../backend/src/controllers/authController.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  return login(req, res);
}


