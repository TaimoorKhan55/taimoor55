module.exports = function requireRole(role) {
  return (req, res, next) => {
    const user = req.user;
    if (!user) return res.status(401).json({ error: 'Not authenticated' });
    // user may be supabase jwt payload or custom
    const userRole = user.role || (user?.app_metadata && user.app_metadata.role) || null;
    if (userRole === role || (Array.isArray(role) && role.includes(userRole))) return next();
    return res.status(403).json({ error: 'Insufficient role' });
  };
};
