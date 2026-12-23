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

// Helper 1: Set strict CORS headers allowing our live Kidventure site and same-origin requests
function applyCors(req, res) {
  var origin = req.headers && req.headers.origin ? String(req.headers.origin) : '';
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (origin === ALLOWED_ORIGIN || (origin && isSameOrigin(req, origin))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    return true;
  }

  // Requests with no Origin header are allowed through to the Bearer token check
  if (!origin) {
    return true;
  }

  return false;
}

// Helper 2: Read Bearer token from the Authorization header
function getBearerToken(req) {
  var authHeader = req.headers && (req.headers.authorization || req.headers.Authorization);
  if (!authHeader || typeof authHeader !== 'string') {
    return '';
  }
  var prefix = 'Bearer ';
  if (authHeader.indexOf(prefix) !== 0) {
    return '';
  }
  return authHeader.slice(prefix.length).trim();
}

// Helper 3: Build Admin API headers (supports both sb_secret_ keys and legacy service_role JWTs)
function buildAdminHeaders(secretKey) {
  var headers = {
    apikey: secretKey
  };
  if (secretKey.indexOf('sb_secret_') !== 0) {
    headers.Authorization = 'Bearer ' + secretKey;
  }
  return headers;
}

module.exports = async function handler(req, res) {
  var originAllowed = applyCors(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(originAllowed ? 204 : 403).end();
  }

  if (!originAllowed) {
    return res.status(403).json({ ok: false, error: 'Origin not allowed.' });
  }

  if (req.method !== 'POST' && req.method !== 'DELETE') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  var supabaseUrl = process.env.SUPABASE_URL;
  var supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !supabaseSecretKey) {
    return res.status(500).json({ ok: false, error: 'Account deletion service is not configured yet.' });
  }

  var accessToken = getBearerToken(req);
  if (!accessToken) {
    return res.status(401).json({ ok: false, error: 'Please log in before deleting your account.' });
  }

  var cleanUrl = supabaseUrl.replace(/\/+$/, '');

  try {
    // 1. Verify the caller's session token so users can ONLY delete their own account
    var userResponse = await fetch(cleanUrl + '/auth/v1/user', {
      method: 'GET',
      headers: {
        apikey: supabaseSecretKey,
        Authorization: 'Bearer ' + accessToken
      }
    });

    if (!userResponse.ok) {
      return res.status(401).json({ ok: false, error: 'Your session expired. Please log in again.' });
    }

    var userData = await userResponse.json();
    if (!userData || !userData.id) {
      return res.status(401).json({ ok: false, error: 'Could not verify your account.' });
    }

    var userId = String(userData.id);

    // 2. Delete the user from auth.users (ON DELETE CASCADE removes settings, profiles, and history)
    var deleteResponse = await fetch(cleanUrl + '/auth/v1/admin/users/' + encodeURIComponent(userId), {
      method: 'DELETE',
      headers: buildAdminHeaders(supabaseSecretKey)
    });

    if (!deleteResponse.ok) {
      return res.status(502).json({
        ok: false,
        error: 'Could not delete your account right now. Please try again.'
      });
    }

    return res.status(200).json({ ok: true });
  } catch (error) {
    return res.status(500).json({
      ok: false,
      error: 'Something went wrong while deleting your account. Please try again.'
    });
  }
};
