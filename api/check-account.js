// Tells the login pages if an email has an account: 'none', 'unconfirmed' or 'confirmed'
var ALLOWED_ORIGIN = 'https://kidventure-three.vercel.app';

function isSameOrigin(req, origin) {
  try {
    var originUrl = new URL(origin);
    var hostHeader = String(
      (req.headers && (req.headers['x-forwarded-host'] || req.headers.host)) || ''
    )
      .split(',')[0]
      .trim();
    return Boolean(hostHeader && originUrl.host === hostHeader);
  } catch (error) {
    return false;
  }
}

module.exports = async function handler(req, res) {
  var origin = req.headers && req.headers.origin ? String(req.headers.origin) : '';
  res.setHeader('Vary', 'Origin');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Only our live Kidventure site or same-origin requests may use this check
  if (origin && origin !== ALLOWED_ORIGIN && !isSameOrigin(req, origin)) {
    return res.status(403).json({ ok: false, error: 'Origin not allowed.' });
  }
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
  }

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  var supabaseUrl = process.env.SUPABASE_URL;
  var secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!supabaseUrl || !secretKey) {
    return res.status(500).json({ ok: false, error: 'Account check is not configured yet.' });
  }

  try {
    var body;
    if (typeof req.body === 'string') {
      try {
        body = JSON.parse(req.body);
      } catch (e) {
        return res.status(400).json({ ok: false, error: 'Invalid request body.' });
      }
    } else {
      body = req.body || {};
    }
    // Supabase stores emails in lowercase
    var email = String(body.email || '').trim().toLowerCase();
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' });
    }

    var headers = { apikey: secretKey };
    if (secretKey.indexOf('sb_secret_') !== 0) {
      headers.Authorization = 'Bearer ' + secretKey;
    }
    var response = await fetch(
      supabaseUrl.replace(/\/+$/, '') + '/auth/v1/admin/users?per_page=1000&filter=' + encodeURIComponent(email),
      { headers: headers }
    );
    if (!response.ok) {
      return res.status(502).json({ ok: false, error: 'Could not check this email right now.' });
    }

    // The search also finds similar emails, so only accept an exact match
    var data = await response.json();
    var users = data.users || [];
    var status = 'none';
    for (var i = 0; i < users.length; i++) {
      if (String(users[i].email || '').toLowerCase() === email) {
        status = users[i].email_confirmed_at ? 'confirmed' : 'unconfirmed';
      }
    }
    return res.status(200).json({ ok: true, status: status });
  } catch (error) {
    return res.status(500).json({ ok: false, error: 'Could not check this email right now.' });
  }
};
