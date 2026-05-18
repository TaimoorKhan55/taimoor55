const rateLimit = require('express-rate-limit');

const generalLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 10 });
const castVoteLimiter = rateLimit({ windowMs: 60 * 60 * 1000, max: 5 });

module.exports = { generalLimiter, loginLimiter, castVoteLimiter };
