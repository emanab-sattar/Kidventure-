// Turns one of Hoot's signed lines into speech with Gemini text-to-speech, and sends it back as a WAV file
var voiceSigning = require('../lib/voice-signing');

var ALLOWED_ORIGIN = 'https://kidventure-three.vercel.app';

// Model and voice can be changed in Vercel's Environment Variables without editing code
var DEFAULT_TTS_MODEL = 'gemini-3.8-flash-tts';
var DEFAULT_HOOT_VOICE = 'Leda'; // youthful and bright; try others with HOOT_VOICE

// How Hoot should sound: a super cheerful, playful owl hosting a show for young kids.
// (Said before every line, never read out on its own.)
var HOOT_STYLE =
  'Say this as Hoot, a playful, super cheerful owl hosting a game show for young children. ' +
  'Smile the whole time so the smile comes through. Use a bright, bouncy, sing-song voice full of energy, ' +
  'with a little giggle in it. Speak slowly and very clearly and stretch the fun words. ' +
  'Sound amazed and delighted when you praise, and wonderfully curious when you ask a question:\n';

// Helper 1: Read the data sent from our HTML page
function getRequestData(req) {
  if (!req.body) {
    return {};
  }
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch (e) {
      return null;
    }
  }
  return req.body;
}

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

// Helper 2: Set strict CORS headers allowing our live Kidventure site and same-origin requests
function applyCors(req, res) {
  var origin = req.headers && req.headers.origin ? String(req.headers.origin) : '';
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  if (origin === ALLOWED_ORIGIN || (origin && isSameOrigin(req, origin))) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    return true;
  }
  return !origin;
}

// Helper 3: Read Bearer token from the Authorization header
function getBearerToken(req) {
  var authHeader = req.headers && (req.headers.authorization || req.headers.Authorization);
  if (!authHeader || typeof authHeader !== 'string' || authHeader.indexOf('Bearer ') !== 0) {
    return '';
  }
  return authHeader.slice('Bearer '.length).trim();
}

// Helper 4: Verify the caller's Supabase access token and return the authenticated user
async function verifySupabaseUser(accessToken) {
  var supabaseUrl = process.env.SUPABASE_URL;
  var supabaseSecretKey = process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !supabaseSecretKey) {
    return { ok: false, status: 500, error: 'Server authentication is not configured yet.' };
  }
  if (!accessToken) {
    return { ok: false, status: 401, error: 'Please log in to hear Hoot.' };
  }

  var response = await fetch(supabaseUrl.replace(/\/+$/, '') + '/auth/v1/user', {
    method: 'GET',
    headers: { apikey: supabaseSecretKey, Authorization: 'Bearer ' + accessToken }
  });
  if (!response.ok) {
    return { ok: false, status: 401, error: 'Your session expired. Please log in again.' };
  }

  var userData = await response.json();
  if (!userData || !userData.id) {
    return { ok: false, status: 401, error: 'Could not verify your account. Please log in again.' };
  }
  return { ok: true, user: userData };
}

// Helper 5: Find the audio part in Gemini's reply ({ data, mimeType } or null)
function extractAudio(data) {
  var candidates = data && data.candidates;
  if (!candidates || !candidates.length || !candidates[0].content || !candidates[0].content.parts) {
    return null;
  }
  var parts = candidates[0].content.parts;
  for (var i = 0; i < parts.length; i++) {
    var inline = parts[i].inlineData || parts[i].inline_data;
    if (inline && inline.data) {
      return { data: inline.data, mimeType: inline.mimeType || inline.mime_type || '' };
    }
  }
  return null;
}

// Helper 6: Gemini sends raw 16-bit PCM audio, so add a WAV header that browsers understand
function pcmToWav(pcmBuffer, sampleRate) {
  var channels = 1;
  var bitsPerSample = 16;
  var byteRate = sampleRate * channels * (bitsPerSample / 8);
  var header = Buffer.alloc(44);

  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(channels * (bitsPerSample / 8), 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmBuffer.length, 40);

  return Buffer.concat([header, pcmBuffer]);
}

// Helper 7: Read the sample rate from a type like "audio/L16;codec=pcm;rate=24000"
function getSampleRate(mimeType) {
  var match = /rate=(\d+)/i.exec(mimeType || '');
  return match ? Number(match[1]) : 24000;
}

module.exports = async function handler(req, res) {
  var originAllowed = applyCors(req, res);

  if (req.method === 'OPTIONS') {
    return res.status(originAllowed ? 204 : 403).end();
  }
  if (!originAllowed) {
    return res.status(403).json({ ok: false, error: 'Origin not allowed.' });
  }
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  try {
    var authResult = await verifySupabaseUser(getBearerToken(req));
    if (!authResult.ok) {
      return res.status(authResult.status).json({ ok: false, error: authResult.error });
    }

    var geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey || !process.env.VOICE_SIGNING_SECRET) {
      return res.status(503).json({ ok: false, error: 'Hoot\'s voice is not set up yet.' });
    }

    var body = getRequestData(req);
    if (!body || typeof body !== 'object') {
      return res.status(400).json({ ok: false, error: 'Invalid request body.' });
    }
    var text = typeof body.text === 'string' ? body.text : '';
    var token = typeof body.token === 'string' ? body.token : '';
    var playerLabel = typeof body.player === 'string' ? body.player : '';

    // Only read Hoot's fixed show lines, or lines api/generate.js signed after the Groq safety checks
    if (!voiceSigning.isFixedLine(text) && !voiceSigning.checkVoiceToken(authResult.user.id, text, token)) {
      return res.status(403).json({ ok: false, error: 'Hoot can only read lines from your game.' });
    }

    // {player} becomes "Player 1" ... "Player 8" or "Superstar" (never a typed name)
    var spokenText = voiceSigning.fillPlayer(text, playerLabel);

    var model = process.env.GEMINI_TTS_MODEL || DEFAULT_TTS_MODEL;
    // The voice the kids picked, if it is one of Hoot's voices; otherwise the default
    var pickedVoice = typeof body.voice === 'string' ? body.voice : '';
    var voiceName = voiceSigning.isHootVoice(pickedVoice) ? pickedVoice : (process.env.HOOT_VOICE || DEFAULT_HOOT_VOICE);

    var geminiBody = {
      contents: [{ role: 'user', parts: [{ text: HOOT_STYLE + spokenText }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: voiceName } }
        }
      }
    };

    var geminiUrl =
      'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) +
      ':generateContent?key=' + encodeURIComponent(geminiKey);

    var geminiResponse = await fetch(geminiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(geminiBody)
    });

    if (!geminiResponse.ok) {
      return res.status(502).json({ ok: false, error: 'Hoot\'s voice needs a quick rest. Please try again!' });
    }

    var audio = extractAudio(await geminiResponse.json());
    if (!audio) {
      return res.status(502).json({ ok: false, error: 'Hoot\'s voice needs a quick rest. Please try again!' });
    }

    var wav = pcmToWav(Buffer.from(audio.data, 'base64'), getSampleRate(audio.mimeType));
    res.setHeader('Content-Type', 'audio/wav');
    res.setHeader('Cache-Control', 'private, max-age=1800');
    return res.status(200).send(wav);
  } catch (error) {
    return res.status(500).json({ ok: false, error: 'Hoot\'s voice needs a quick rest. Please try again!' });
  }
};

// Exported for tests
module.exports.pcmToWav = pcmToWav;
module.exports.getSampleRate = getSampleRate;
module.exports.extractAudio = extractAudio;
