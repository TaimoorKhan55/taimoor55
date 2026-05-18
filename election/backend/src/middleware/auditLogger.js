const { supabase } = require('../utils/supabaseClient');

module.exports = function auditLogger(action) {
  return async (req, res, next) => {
    // only log write operations; middleware can be used on routes
    const userId = req.user?.sub || req.user?.id || null;
    const ip = req.ip || req.headers['x-forwarded-for'] || null;
    const metadata = {
      path: req.path,
      method: req.method,
      body: req.body,
      query: req.query
    };
    // insert via service role using supabase client
    try {
      await supabase.from('audit_logs').insert([{
        action: action || `${req.method}_${req.path}`,
        performed_by: userId,
        target_id: null,
        metadata: metadata,
        ip_address: ip
      }]);
    } catch (err) {
      console.warn('Audit log failed', err.message || err);
    }
    next();
  };
};
