// Turns one of Hoot's signed lines into speech with Gemini text-to-speech, and sends it back as a WAV file
var crypto = require('crypto');
var voiceSigning = require('../lib/voice-signing');

var ALLOWED_ORIGIN = 'https://kidventure-three.vercel.app';

// Model and voice can be changed in Vercel's Environment Variables without editing code
var DEFAULT_TTS_MODEL = 'gemini-3.8-flash-tts';
// Each model has its own limit, so when one is used up the next one says the line (always as Leda).
// Google plans to retire the last two from January 30, 2027; a retired model is simply skipped.
var BACKUP_TTS_MODELS = ['gemini-3.8-flash-lite-tts', 'gemini-3.1-flash-tts-preview', 'gemini-2.5-flash-preview-tts'];
var DEFAULT_HOOT_VOICE = 'Leda'; // youthful and bright; try others with HOOT_VOICE

// How Hoot should sound: a warm, lively owl storyteller for kids aged 6 to 12.
// Sent in speechMetadata.style for gemini-3.8-flash-tts so it is NEVER read out loud!
var HOOT_STYLE =
  'warm, lively, smiling kids storyteller hosting a fun game show, expressive and friendly, gentle suspense on dares, joyful on wins, clear unhurried pacing';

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

// Helper 6b: Cut the quiet part before (and after) Hoot's words, so the voice starts right after a tap
function trimQuiet(wav) {
  try {
    if (wav.toString('ascii', 0, 4) !== 'RIFF' || wav.toString('ascii', 8, 12) !== 'WAVE') return wav;
    var at = 12, format = null, start = 0, size = 0;
    while (at + 8 <= wav.length) {
      var id = wav.toString('ascii', at, at + 4), length = wav.readUInt32LE(at + 4);
      if (id === 'fmt ') format = { type: wav.readUInt16LE(at + 8), channels: wav.readUInt16LE(at + 10), rate: wav.readUInt32LE(at + 12), bits: wav.readUInt16LE(at + 22) };
      if (id === 'data') { start = at + 8; size = Math.min(length, wav.length - start); break; }
      at = at + 8 + length + (length % 2);
    }
    if (!format || format.type !== 1 || format.channels !== 1 || format.bits !== 16 || !size) return wav;
    var total = Math.floor(size / 2), first = -1, last = -1;
    for (var i = 0; i < total; i++) {
      if (Math.abs(wav.readInt16LE(start + i * 2)) > 400) { if (first === -1) first = i; last = i; }
    }
    if (first === -1) return wav;
    var from = Math.max(0, first - Math.round(format.rate * 0.04));
    var to = Math.min(total, last + Math.round(format.rate * 0.2));
    return pcmToWav(wav.subarray(start + from * 2, start + to * 2), format.rate);
  } catch (error) {
    return wav;
  }
}

// Helper 7: Read the sample rate from a type like "audio/L16;codec=pcm;rate=24000"
function getSampleRate(mimeType) {
  var match = /rate=(\d+)/i.exec(mimeType || '');
  return match ? Number(match[1]) : 24000;
}

// Helper 8: Work out why Google said no, so the browser knows whether trying again can help.
// 'daily-limit' = no more clips until Google resets the limit, 'minute-limit' = wait a little,
// 'busy' = Google had a hiccup, 'rejected' = a key, model or request problem (trying again won't help)
function explainGeminiError(status, errText) {
  var result = { reason: 'rejected', googleStatus: status, retryAfterMs: 0 };
  if (status >= 500) {
    result.reason = 'busy';
    return result;
  }
  if (status !== 429) {
    return result;
  }
  result.reason = 'minute-limit';
  var details = [];
  try {
    details = JSON.parse(errText).error.details || [];
  } catch (e) {}
  if (!Array.isArray(details)) details = [];
  details.forEach(function (detail) {
    var type = String((detail && detail['@type']) || '');
    if (/QuotaFailure$/.test(type) && Array.isArray(detail.violations)) {
      detail.violations.forEach(function (violation) {
        if (/PerDay|Daily/i.test(String((violation && violation.quotaId) || ''))) result.reason = 'daily-limit';
      });
    }
    var delay = /RetryInfo$/.test(type) ? /^(\d+(?:\.\d+)?)s$/.exec(String(detail.retryDelay || '')) : null;
    if (delay) result.retryAfterMs = Math.ceil(Number(delay[1]) * 1000);
  });
  return result;
}

// Helper 9: Ask Gemini for one line, trying each model in turn.
// Returns { audio } or { problem } if none of them could do it
var modelRestsUntil = {}; // model -> when to try it again (remembered while this server is awake)

async function askGemini(spokenText, geminiKey) {
  var models = [process.env.GEMINI_TTS_MODEL || DEFAULT_TTS_MODEL].concat(BACKUP_TTS_MODELS)
    .filter(function (name, index, all) { return all.indexOf(name) === index; });
  var startedAt = Date.now();
  var problem = { reason: 'daily-limit', googleStatus: 429, retryAfterMs: 0 };
  var firstProblem = true;

  for (var i = 0; i < models.length; i++) {
    var model = models[i];
    if (modelRestsUntil[model] > Date.now()) continue;
    if (Date.now() - startedAt > 12000) break; // the kids are waiting

    var newest = /^gemini-3\.8-/i.test(model);
    var textPart = newest
      ? { text: spokenText, speechMetadata: { style: HOOT_STYLE } }
      : { text: 'Say this warmly and expressively like a lively kids storyteller: ' + spokenText };
    var found;
    var controller = new AbortController();
    var timer = setTimeout(function (c) { c.abort(); }, 14000, controller);
    try {
      var response = await fetch(
        'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': geminiKey },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [textPart] }],
            generationConfig: {
              responseModalities: ['AUDIO'],
              speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: DEFAULT_HOOT_VOICE } } }
            }
          }),
          signal: controller.signal
        }
      );
      if (response.ok) {
        var audio = extractAudio(await response.json());
        if (audio) return { audio: audio };
        console.error('[voice] Gemini TTS returned no audio (model=' + model + ')');
        found = { reason: 'busy', googleStatus: 200, retryAfterMs: 0 };
      } else {
        var errText = await response.text();
        found = explainGeminiError(response.status, errText);
        console.error('[voice] Gemini TTS HTTP ' + response.status + ' ' + found.reason + ' (model=' + model + '):', errText.slice(0, 300));
      }
    } catch (error) {
      console.error('[voice] Gemini TTS failed (model=' + model + '):', error && error.message ? error.message : error);
      found = { reason: 'busy', googleStatus: 0, retryAfterMs: 0 };
    } finally {
      clearTimeout(timer);
    }

    if (found.reason === 'daily-limit') modelRestsUntil[model] = Date.now() + 10 * 60 * 1000;
    if (found.reason === 'minute-limit') modelRestsUntil[model] = Date.now() + (found.retryAfterMs || 10000);
    if (found.googleStatus === 404) modelRestsUntil[model] = Date.now() + 60 * 60 * 1000; // retired or not available

    // Tell the browser the most hopeful reason: one that may work again soon beats one that won't
    var hope = { 'minute-limit': 3, busy: 2, 'daily-limit': 1, rejected: 0 };
    if (firstProblem || hope[found.reason] > hope[problem.reason]) problem = found;
    firstProblem = false;
  }

  // Every model was already resting: say how long until the first one is back
  if (firstProblem) {
    var wait = Math.min.apply(null, models.map(function (name) { return modelRestsUntil[name] || Date.now(); })) - Date.now();
    if (wait < 60000) problem = { reason: 'minute-limit', googleStatus: 429, retryAfterMs: Math.max(1000, wait) };
  }
  return { problem: problem };
}

// Helper 10: Keep Hoot's fixed lines in a private Supabase Storage folder (made by itself the first time).
// Only our own ready-made lines go here, never lines made for a child's game.
var CLIP_BUCKET = 'hoot-voice';

function savedClipName(spokenText) {
  // A new voice or style gets new files
  return crypto.createHash('sha256').update(DEFAULT_HOOT_VOICE + '|' + HOOT_STYLE + '|' + spokenText).digest('hex') + '.wav';
}

function askStorage(path, options) {
  var secretKey = process.env.SUPABASE_SECRET_KEY;
  var headers = Object.assign({ apikey: secretKey }, options.headers);
  if (secretKey.indexOf('sb_secret_') !== 0) headers.Authorization = 'Bearer ' + secretKey;
  return fetch(process.env.SUPABASE_URL.replace(/\/+$/, '') + '/storage/v1/' + path,
    Object.assign({}, options, { headers: headers, signal: AbortSignal.timeout(4000) }));
}

async function readSavedClip(name) {
  try {
    var response = await askStorage('object/authenticated/' + CLIP_BUCKET + '/' + name, { method: 'GET' });
    if (!response.ok) return null;
    var clip = Buffer.from(await response.arrayBuffer());
    return clip.length > 44 ? clip : null;
  } catch (error) {
    return null;
  }
}

async function saveClip(name, wav) {
  function upload() {
    return askStorage('object/' + CLIP_BUCKET + '/' + name, {
      method: 'POST',
      headers: { 'Content-Type': 'audio/wav', 'x-upsert': 'true' },
      body: wav
    });
  }
  try {
    var response = await upload();
    if (!response.ok && /bucket/i.test(await response.clone().text())) {
      await askStorage('bucket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: CLIP_BUCKET, name: CLIP_BUCKET, public: false })
      });
      response = await upload();
    }
    if (!response.ok) console.error('[voice] Could not save a fixed line: HTTP ' + response.status, (await response.text()).slice(0, 200));
  } catch (error) {
    console.error('[voice] Could not save a fixed line:', error && error.message ? error.message : error);
  }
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
    // Look for a saved clip while the login is being checked (it is only sent if the login is fine)
    var early = getRequestData(req) || {};
    var earlyClip = typeof early.text === 'string' && voiceSigning.isFixedLine(early.text) && process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY
      ? readSavedClip(savedClipName(voiceSigning.fillPlayer(early.text, typeof early.player === 'string' ? early.player : '')))
      : null;
    var authResult = await verifySupabaseUser(getBearerToken(req));
    if (!authResult.ok) {
      return res.status(authResult.status).json({ ok: false, error: authResult.error });
    }

    var geminiKey = process.env.GEMINI_API_KEY;
    if (!geminiKey || !process.env.VOICE_SIGNING_SECRET) {
      return res.status(503).json({ ok: false, reason: 'not-set-up', error: 'Hoot\'s voice is not set up yet.' });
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

    // Hoot's fixed lines are the same for everyone, so each one is made once and kept in Supabase
    var savedName = voiceSigning.isFixedLine(text) ? savedClipName(spokenText) : '';
    if (savedName) {
      var savedClip = await (earlyClip || readSavedClip(savedName));
      if (savedClip) {
        res.setHeader('X-Hoot-Voice', 'saved');
        res.setHeader('Content-Type', 'audio/wav');
        return res.status(200).send(trimQuiet(savedClip));
      }
    }
    if (body.savedOnly) {
      return res.status(404).json({ ok: false, reason: 'not-saved', error: 'This line is not saved yet.' });
    }

    var result = await askGemini(spokenText, geminiKey);
    if (!result.audio) {
      return res.status(result.problem.googleStatus === 429 ? 429 : 502).json({
        ok: false,
        reason: result.problem.reason,
        googleStatus: result.problem.googleStatus,
        retryAfterMs: result.problem.retryAfterMs,
        error: 'Hoot\'s voice needs a quick rest. Please try again!'
      });
    }
    var audio = result.audio;

    var rawAudio = Buffer.from(audio.data, 'base64');
    var cleanMime = String(audio.mimeType || '').split(';')[0].trim().toLowerCase();
    var hasRiffHeader = rawAudio.length >= 12 &&
      rawAudio.toString('ascii', 0, 4) === 'RIFF' &&
      rawAudio.toString('ascii', 8, 12) === 'WAVE';

    var outAudio;
    var outContentType;
    if (hasRiffHeader || cleanMime === 'audio/wav' || cleanMime === 'audio/x-wav' || cleanMime === 'audio/wave') {
      outAudio = hasRiffHeader ? rawAudio : pcmToWav(rawAudio, getSampleRate(audio.mimeType));
      outContentType = 'audio/wav';
    } else if (cleanMime === 'audio/mpeg' || cleanMime === 'audio/mp3' || cleanMime === 'audio/ogg' || cleanMime === 'audio/mp4' || cleanMime === 'audio/webm') {
      outAudio = rawAudio;
      outContentType = cleanMime;
    } else {
      outAudio = pcmToWav(rawAudio, getSampleRate(audio.mimeType));
      outContentType = 'audio/wav';
    }

    if (outContentType === 'audio/wav') outAudio = trimQuiet(outAudio);
    if (savedName && outContentType === 'audio/wav') await saveClip(savedName, outAudio);

    res.setHeader('X-Hoot-Voice', 'gemini');
    res.setHeader('Content-Type', outContentType);
    res.setHeader('Cache-Control', 'private, max-age=1800');
    return res.status(200).send(outAudio);
  } catch (error) {
    console.error('[voice] Unexpected error:', error && error.message ? error.message : error);
    return res.status(500).json({ ok: false, error: 'Hoot\'s voice needs a quick rest. Please try again!' });
  }
};

// Exported for tests
module.exports.pcmToWav = pcmToWav;
module.exports.trimQuiet = trimQuiet;
module.exports.getSampleRate = getSampleRate;
module.exports.extractAudio = extractAudio;
module.exports.explainGeminiError = explainGeminiError;
