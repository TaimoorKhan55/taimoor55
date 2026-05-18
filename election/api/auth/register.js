// Vercel serverless handler: POST /api/auth/register
import { register } from '../../../backend/src/controllers/authController.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  return register(req, res);
}


