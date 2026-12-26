// Session key storing ONLY the active profile id (no user details, passwords, or tokens in localStorage)
var ACTIVE_PROFILE_KEY = 'kv_active_profile_id';
var SAVED_ACTIVITY_KEY = 'kv_pending_feature';

// List of the 3 activity pages and their fixed labels, domains, and file names
var ACTIVITY_NAMES = ['game-inventor', 'creative-mission', 'career-explorer'];

var ACTIVITY_TITLES = {
  'game-inventor': 'AI Game Inventor',
  'creative-mission': 'AI Young Inventors Lab',
  'career-explorer': 'AI Career Quest'
};

var ACTIVITY_DOMAINS = {
  'game-inventor': 'Move',
  'creative-mission': 'Create',
  'career-explorer': 'Think'
};

var ACTIVITY_FILES = {
  'game-inventor': './game-inventor.html',
  'creative-mission': './young-inventors.html',
  'career-explorer': './career-quest.html'
};

// Friendly messages shown when a child clicks Hoot the Owl
var OWL_MESSAGES = [
  "Whooo's ready for an adventure?",
  "Pick up something nearby, like cups, socks, or a box, and let's invent a game!",
  "Remember: no photos or voices are ever saved here.",
  "Learn it here, then try it in real life!"
];

// List of small button and menu icon file names
var SMALL_ICON_NAMES = [
  'chevron-down', 'arrow-left', 'arrow-right', 'camera', 'check', 'chevron-left',
  'circle-alert', 'circle-check', 'circle-question-mark', 'compass',
  'eye-off', 'eye', 'facebook', 'instagram', 'lightbulb', 'lock',
  'log-in', 'log-out', 'mail', 'menu', 'mic', 'pencil', 'phone',
  'refresh-cw', 'rotate-ccw', 'shield-alert', 'shield-check',
  'sparkles', 'square', 'star', 'trash-2', 'twitter', 'upload',
  'user', 'user-check', 'volume-2', 'x'
];

// In-memory cache so pages do not redundantly re-read session, role, or profiles
var authStateCache = {
  loaded: false,
  promise: null,
  session: null,
  role: null,
  profiles: [],
  activeProfile: null
};

// Makes text safe to put inside HTML so special symbols do not break the page
function makeTextSafe(text) {
  if (text === null || text === undefined) {
    return '';
  }
  return String(text)
    .split('&').join('&amp;')
    .split('<').join('&lt;')
    .split('>').join('&gt;')
    .split('"').join('&quot;')
    .split("'").join('&#39;');
}

// Shows a small icon image by its name
function drawSmallIcon(iconName, sizeClass) {
  var safeName = SMALL_ICON_NAMES.indexOf(iconName) !== -1 ? iconName : 'star';
  var iconClass = sizeClass || 'small-icon';
  return '<img src="./images/icon-' + makeTextSafe(safeName) + '.svg" alt="" class="' + makeTextSafe(iconClass) + '" />';
}

// Reads the chosen activity name from the page web address (after ?feature=)
function getFeatureFromAddress() {
  var query = window.location.search;
  if (!query || query.indexOf('?') === -1) {
    return '';
  }
  var parts = query.slice(1).split('&');
  for (var i = 0; i < parts.length; i++) {
    var pair = parts[i].split('=');
    if (pair[0] === 'feature' && pair[1]) {
      return decodeURIComponent(pair[1]);
    }
  }
  return '';
}

// Derives the fixed display title for an activity feature code
function getActivityName(feature) {
  return ACTIVITY_TITLES[feature] || 'Completed Activity';
}

// Derives the fixed skill domain for an activity feature code
function getActivityDomain(feature) {
  return ACTIVITY_DOMAINS[feature] || 'Think';
}

// Reads the active profile id from sessionStorage
function getActiveProfileId() {
  try {
    return sessionStorage.getItem(ACTIVE_PROFILE_KEY) || '';
  } catch (error) {
    return '';
  }
}

// Stores ONLY the active profile id in sessionStorage
function setActiveProfileId(profileId) {
  try {
    if (profileId) {
      sessionStorage.setItem(ACTIVE_PROFILE_KEY, String(profileId));
    } else {
      sessionStorage.removeItem(ACTIVE_PROFILE_KEY);
    }
  } catch (error) {}

  if (authStateCache.profiles && authStateCache.profiles.length > 0) {
    var match = null;
    for (var i = 0; i < authStateCache.profiles.length; i++) {
      if (authStateCache.profiles[i].id === profileId) {
        match = authStateCache.profiles[i];
        break;
      }
    }
    authStateCache.activeProfile = match;
    keepOfflineChild();
  } else {
    authStateCache.activeProfile = null;
  }
}

// Clears the in-memory auth cache and active profile id
function clearAuthCache() {
  authStateCache.loaded = false;
  authStateCache.promise = null;
  authStateCache.session = null;
  authStateCache.role = null;
  authStateCache.profiles = [];
  authStateCache.activeProfile = null;
  try {
    sessionStorage.removeItem(ACTIVE_PROFILE_KEY);
  } catch (error) {}
}

// Builds the normalized user object used across Kidventure pages from cached auth + active profile
function buildCurrentUserObject() {
  if (!authStateCache.session || !authStateCache.session.user || !authStateCache.activeProfile) {
    return null;
  }
  var authUser = authStateCache.session.user;
  var profile = authStateCache.activeProfile;
  var role = authStateCache.role || (profile.profile_type === 'classroom' ? 'educator' : 'parent');
  return {
    id: authUser.id,
    email: authUser.email || '',
    role: role,
    accountType: role,
    profileId: profile.id,
    profileType: profile.profile_type,
    nickname: profile.name,
    ageGroup: profile.age_group,
    avatar: profile.profile_type === 'child' ? (profile.avatar || 'owl') : null
  };
}

// Returns the cached signed-in user + active profile (call loadAuthContext first for fresh state)
function getCurrentUser() {
  return buildCurrentUserObject();
}

// Returns the cached Supabase auth session user even if no active profile is picked yet
function getAuthSession() {
  return authStateCache.session;
}

// Returns the cached adult account role ('parent' or 'educator')
function getAccountRole() {
  return authStateCache.role;
}

// Returns all cached profiles belonging to the logged-in adult account
function getCachedProfiles() {
  return authStateCache.profiles || [];
}

// Returns a fresh Supabase access token for protected Vercel API calls
async function getAccessToken() {
  if (!supabaseClient) {
    return '';
  }
  try {
    var result = await supabaseClient.auth.getSession();
    if (result && result.data && result.data.session && result.data.session.access_token) {
      authStateCache.session = result.data.session;
      return result.data.session.access_token;
    }
  } catch (error) {}
  return '';
}

// Kidventure World also opens without internet. For that, this device remembers which child played last:
// only ids, the age group and the avatar. No name, email or password. It is removed when the adult logs out.
var OFFLINE_CHILD_KEY = 'kidventure_offline_child';

function keepOfflineChild() {
  var user = authStateCache.session && authStateCache.session.user;
  var profile = authStateCache.activeProfile;
  if (!user || !profile) return;
  try {
    localStorage.setItem(OFFLINE_CHILD_KEY, JSON.stringify({
      account: user.id,
      role: authStateCache.role,
      profile: { id: profile.id, profile_type: profile.profile_type, age_group: profile.age_group, avatar: profile.avatar }
    }));
  } catch (error) {}
}

// Without internet: uses the child who played last, but only while the adult is still signed in on this device
function useOfflineChild() {
  try {
    if (!/(\/|\/index(\.html)?|\/kidventure-world(\.html)?)$/.test(window.location.pathname)) return null; // only the World and the home page
    var kept = JSON.parse(localStorage.getItem(OFFLINE_CHILD_KEY));
    var signedIn = JSON.parse(localStorage.getItem('sb-' + new URL(SUPABASE_URL).hostname.split('.')[0] + '-auth-token'));
    if (!kept || !signedIn || !signedIn.user || signedIn.user.id !== kept.account) return null;
    var chosen = getActiveProfileId();
    if (chosen && chosen !== kept.profile.id) return null; // another child was chosen: never mix up their coins
    sessionStorage.setItem(ACTIVE_PROFILE_KEY, kept.profile.id);
    kept.profile.name = 'Explorer';
    authStateCache.session = { user: { id: kept.account } };
    authStateCache.role = kept.role;
    authStateCache.profiles = [kept.profile];
    authStateCache.activeProfile = kept.profile;
    authStateCache.loaded = true;
    authStateCache.promise = null;
    return buildCurrentUserObject();
  } catch (error) {
    return null;
  }
}

// Loads Supabase session, account role, and profiles once per page (or refreshes when forced)
async function loadAuthContext(forceRefresh) {
  if (!supabaseClient) {
    authStateCache.loaded = true;
    return null;
  }
  if (authStateCache.loaded && !forceRefresh) {
    return buildCurrentUserObject();
  }
  if (authStateCache.promise && !forceRefresh) {
    return authStateCache.promise;
  }

  if (navigator.onLine === false) {
    var offlineUser = useOfflineChild();
    if (offlineUser) return offlineUser;
  }

  authStateCache.promise = (async function () {
    try {
      var sessionRes = await supabaseClient.auth.getSession();
      var session = sessionRes && sessionRes.data ? sessionRes.data.session : null;
      // the sign-in could not be checked because the internet does not answer
      if (!session && sessionRes && sessionRes.error) {
        var waitingUser = useOfflineChild();
        if (waitingUser) return waitingUser;
      }
      authStateCache.session = session;

      if (!session || !session.user) {
        authStateCache.role = null;
        authStateCache.profiles = [];
        authStateCache.activeProfile = null;
        authStateCache.loaded = true;
        authStateCache.promise = null;
        try {
          sessionStorage.removeItem(ACTIVE_PROFILE_KEY);
        } catch (e) {}
        return null;
      }

      var roleRes = await supabaseClient
        .from('account_settings')
        .select('role')
        .eq('user_id', session.user.id)
        .maybeSingle();

      // status 0: the internet does not answer
      if (roleRes && roleRes.error && !roleRes.status) {
        var keptUser = useOfflineChild();
        if (keptUser) return keptUser;
      }

      authStateCache.role = roleRes && roleRes.data ? roleRes.data.role : null;

      var profilesRes = await supabaseClient
        .from('profiles')
        .select('id, created_at, profile_type, name, age_group, avatar')
        .order('created_at', { ascending: true });

      // status 0: the internet does not answer
      if (profilesRes && profilesRes.error && !profilesRes.status) {
        var lastUser = useOfflineChild();
        if (lastUser) return lastUser;
      }

      var profiles = profilesRes && profilesRes.data ? profilesRes.data : [];
      authStateCache.profiles = profiles;

      var savedId = getActiveProfileId();
      var active = null;
      if (savedId) {
        for (var i = 0; i < profiles.length; i++) {
          if (profiles[i].id === savedId) {
            active = profiles[i];
            break;
          }
        }
      }
      if (!active && profiles.length === 1) {
        active = profiles[0];
        setActiveProfileId(active.id);
      } else if (!active && profiles.length > 0 && savedId) {
        try {
          sessionStorage.removeItem(ACTIVE_PROFILE_KEY);
        } catch (e) {}
      }

      authStateCache.activeProfile = active;
      keepOfflineChild();
      authStateCache.loaded = true;
      authStateCache.promise = null;
      return buildCurrentUserObject();
    } catch (error) {
      authStateCache.loaded = true;
      authStateCache.promise = null;
      return buildCurrentUserObject();
    }
  })();

  // Very slow internet: after 5 seconds the child who played last can start. The sign-in goes on in the background
  var signingIn = authStateCache.promise;
  return Promise.race([signingIn, new Promise(function (done) {
    setTimeout(function () {
      if (authStateCache.promise !== signingIn) return;
      var early = useOfflineChild();
      if (!early) return;
      signingIn.then(function (found) { if (found && document.getElementById('site-header')) drawHeader(); });
      done(early);
    }, 5000);
  })]);
}

// Signs out cleanly from Supabase and clears sessionStorage active profile id
async function signOutCurrentUser() {
  var accountId = 'guest';
  try {
    if (authStateCache && authStateCache.session && authStateCache.session.user && authStateCache.session.user.id) {
      accountId = authStateCache.session.user.id;
    }
  } catch (e) {}
  try {
    if (window.KIDVENTURE_PERSISTENCE && typeof window.KIDVENTURE_PERSISTENCE.clearAccountProgress === 'function') {
      window.KIDVENTURE_PERSISTENCE.clearAccountProgress(accountId);
    }
  } catch (e) {}
  if (supabaseClient) {
    try {
      await supabaseClient.auth.signOut();
    } catch (error) {}
  }
  try {
    sessionStorage.removeItem('kidventure_password_recovery');
    localStorage.removeItem(OFFLINE_CHILD_KEY);
  } catch (e) {}
  clearAuthCache();
  clearActivityChoice();
}

// Strips any child-typed private free text from activity details before saving (NFR-14)
function sanitizeActivityDetails(feature, rawDetails) {
  if (!rawDetails || typeof rawDetails !== 'object') {
    return null;
  }

  if (feature === 'game-inventor') {
    return {
      objective: rawDetails.objective || '',
      difficulty: rawDetails.difficulty || '',
      materials: Array.isArray(rawDetails.materials) ? rawDetails.materials : [],
      instructions: Array.isArray(rawDetails.instructions) ? rawDetails.instructions : [],
      appliedModification: rawDetails.appliedModification || ''
    };
  }

  if (feature === 'creative-mission') {
    var safeReplies = [];
    if (Array.isArray(rawDetails.replies)) {
      for (var i = 0; i < rawDetails.replies.length; i++) {
        var r = rawDetails.replies[i];
        if (r && r.feedback) {
          safeReplies.push({ feedback: r.feedback });
        }
      }
    }
    return {
      story: rawDetails.story || '',
      goal: rawDetails.goal || '',
      suggestedMaterials: Array.isArray(rawDetails.suggestedMaterials) ? rawDetails.suggestedMaterials : [],
      safetyReminder: rawDetails.safetyReminder || '',
      feedback: rawDetails.feedback || null,
      replies: safeReplies
    };
  }

  if (feature === 'career-explorer') {
    return {
      profession: rawDetails.profession || '',
      choicesHistory: Array.isArray(rawDetails.choicesHistory) ? rawDetails.choicesHistory : [],
      outcomeMessage: rawDetails.outcomeMessage || ''
    };
  }

  return null;
}

// Formats an ISO timestamp from Postgres into readable local date and time text
function formatTimestamp(isoString) {
  var date = isoString ? new Date(isoString) : new Date();
  if (isNaN(date.getTime())) {
    date = new Date();
  }
  var monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var month = monthNames[date.getMonth()];
  var day = date.getDate();
  var year = date.getFullYear();
  var hours = date.getHours();
  var minutes = date.getMinutes();
  var amOrPm = hours >= 12 ? 'PM' : 'AM';
  if (hours === 0) {
    hours = 12;
  } else if (hours > 12) {
    hours = hours - 12;
  }
  var minuteText = minutes < 10 ? '0' + String(minutes) : String(minutes);
  return month + ' ' + day + ', ' + year + ' at ' + hours + ':' + minuteText + ' ' + amOrPm;
}

// Formats the current date and time in simple words
function getCurrentTimeText() {
  return formatTimestamp(new Date().toISOString());
}

// Maps a lightweight Supabase history row into the display shape used by progress.html
function mapHistoryRow(row) {
  return {
    id: row.id,
    feature: row.feature,
    activityName: getActivityName(row.feature),
    title: row.title,
    domain: getActivityDomain(row.feature),
    createdAt: row.created_at,
    completedAt: formatTimestamp(row.created_at),
    details: row.details !== undefined ? row.details : undefined
  };
}

// Loads a paged list of finished adventures (ONLY id, created_at, feature, title)
async function getSavedAdventures(limit, offset) {
  var user = getCurrentUser();
  if (!supabaseClient || !user || !user.profileId) {
    return { items: [], hasMore: false, error: '' };
  }

  var pageSize = limit || 20;
  var start = offset || 0;
  var end = start + pageSize; // fetch 1 extra row to know if there are more pages

  try {
    var result = await supabaseClient
      .from('activity_history')
      .select('id, created_at, feature, title')
      .eq('profile_id', user.profileId)
      .order('created_at', { ascending: false })
      .range(start, end);

    if (result.error) {
      return { items: [], hasMore: false, error: 'Could not load your adventure trail right now.' };
    }

    var rows = result.data || [];
    var hasMore = rows.length > pageSize;
    if (hasMore) {
      rows = rows.slice(0, pageSize);
    }

    var mapped = [];
    for (var i = 0; i < rows.length; i++) {
      mapped.push(mapHistoryRow(rows[i]));
    }
    return { items: mapped, hasMore: hasMore, error: '' };
  } catch (error) {
    return { items: [], hasMore: false, error: 'Could not reach the server. Please try again.' };
  }
}

// Loads full details for one clicked history entry on demand
async function getAdventureDetails(entryId) {
  var user = getCurrentUser();
  if (!supabaseClient || !user || !user.profileId || !entryId) {
    return { item: null, error: 'Could not open this adventure.' };
  }

  try {
    var result = await supabaseClient
      .from('activity_history')
      .select('id, created_at, feature, title, details')
      .eq('id', entryId)
      .eq('profile_id', user.profileId)
      .single();

    if (result.error || !result.data) {
      return { item: null, error: 'Could not load adventure details right now.' };
    }

    return { item: mapHistoryRow(result.data), error: '' };
  } catch (error) {
    return { item: null, error: 'Could not reach the server. Please try again.' };
  }
}

// Loads lightweight skill totals across all completed adventures for the active profile
async function getAdventureCounts() {
  var counts = { total: 0, Think: 0, Create: 0, Move: 0, 'Team Up': 0, 'Feel & Grow': 0 };
  var user = getCurrentUser();
  if (!supabaseClient || !user || !user.profileId) {
    return counts;
  }

  try {
    var result = await supabaseClient
      .from('activity_history')
      .select('feature')
      .eq('profile_id', user.profileId);

    if (result.error || !result.data) {
      return counts;
    }

    var rows = result.data;
    counts.total = rows.length;
    for (var i = 0; i < rows.length; i++) {
      var domain = getActivityDomain(rows[i].feature);
      if (counts[domain] !== undefined) {
        counts[domain] += 1;
      }
    }
    return counts;
  } catch (error) {
    return counts;
  }
}

// Saves a newly finished adventure to Supabase (lets DB fill id, created_at, and owner_id)
async function saveNewAdventure(adventureItem) {
  var user = getCurrentUser();
  if (!supabaseClient || !user || !user.profileId || !adventureItem) {
    return { ok: false, error: 'Please log in before saving your adventure.' };
  }

  var safeDetails = sanitizeActivityDetails(adventureItem.feature, adventureItem.details);

  try {
    var result = await supabaseClient
      .from('activity_history')
      .insert({
        profile_id: user.profileId,
        feature: adventureItem.feature,
        title: String(adventureItem.title || 'Completed Adventure').trim(),
        details: safeDetails
      })
      .select('id')
      .single();

    if (result.error) {
      return { ok: false, error: 'Could not save your adventure right now. Please try again.' };
    }

    recordDailyCheckIn(user.profileId);
    if (typeof drawHeader === 'function') drawHeader();

    return { ok: true, id: result.data ? result.data.id : '' };
  } catch (error) {
    return { ok: false, error: 'Could not reach the server to save your adventure. Please try again.' };
  }
}

// ===== Daily Check-In Streak (stored locally per profile; no personal details saved) =====
var STREAK_STORAGE_PREFIX = 'kv_daily_streak_';

function getStreakStorageKey(profileId) {
  return STREAK_STORAGE_PREFIX + (profileId ? String(profileId) : 'guest');
}

function getLocalDateKey(dateObj) {
  var d = dateObj || new Date();
  var y = d.getFullYear();
  var m = d.getMonth() + 1;
  var day = d.getDate();
  return y + '-' + (m < 10 ? '0' + m : m) + '-' + (day < 10 ? '0' + day : day);
}

function getOffsetDateKey(daysAgo) {
  var d = new Date();
  d.setHours(12, 0, 0, 0);
  d.setDate(d.getDate() - daysAgo);
  return getLocalDateKey(d);
}

function readRawStreakData(profileId) {
  try {
    var raw = localStorage.getItem(getStreakStorageKey(profileId));
    if (!raw) return { count: 0, best: 0, lastDate: '', history: [] };
    var parsed = JSON.parse(raw);
    return {
      count: Math.max(0, parseInt(parsed.count, 10) || 0),
      best: Math.max(0, parseInt(parsed.best, 10) || 0),
      lastDate: typeof parsed.lastDate === 'string' ? parsed.lastDate : '',
      history: Array.isArray(parsed.history) ? parsed.history.filter(function (v) { return typeof v === 'string'; }).slice(-30) : []
    };
  } catch (e) {
    return { count: 0, best: 0, lastDate: '', history: [] };
  }
}

function writeRawStreakData(profileId, data) {
  try {
    localStorage.setItem(getStreakStorageKey(profileId), JSON.stringify(data));
  } catch (e) {}
}

function getDailyStreak(profileId) {
  var todayKey = getLocalDateKey();
  var yesterdayKey = getOffsetDateKey(1);
  var raw = readRawStreakData(profileId);
  var checkedInToday = raw.lastDate === todayKey || raw.history.indexOf(todayKey) !== -1;
  var activeCount = 0;
  if (raw.lastDate === todayKey || raw.lastDate === yesterdayKey) {
    activeCount = raw.count;
  } else if (checkedInToday) {
    activeCount = Math.max(1, raw.count);
  }
  var dayLetters = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  var days = [];
  for (var i = 6; i >= 0; i--) {
    var d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() - i);
    var key = getLocalDateKey(d);
    days.push({
      key: key,
      label: dayLetters[d.getDay()],
      active: raw.history.indexOf(key) !== -1 || (i === 0 && checkedInToday),
      isToday: i === 0
    });
  }
  return {
    count: activeCount,
    best: Math.max(raw.best, activeCount),
    lastDate: raw.lastDate,
    checkedInToday: checkedInToday,
    days: days
  };
}

function recordDailyCheckIn(profileId) {
  var todayKey = getLocalDateKey();
  var yesterdayKey = getOffsetDateKey(1);
  var raw = readRawStreakData(profileId);
  if (raw.lastDate === todayKey) {
    return getDailyStreak(profileId);
  }
  var nextCount = raw.lastDate === yesterdayKey ? raw.count + 1 : 1;
  var history = raw.history.slice(-29);
  if (history.indexOf(todayKey) === -1) history.push(todayKey);
  var nextBest = Math.max(raw.best, nextCount);
  writeRawStreakData(profileId, {
    count: nextCount,
    best: nextBest,
    lastDate: todayKey,
    history: history
  });
  return getDailyStreak(profileId);
}

function buildStreakFlameSvg(isActive, size) {
  var px = size || 20;
  var outerFill = isActive ? '#FFB26B' : '#DFDAE8';
  var innerFill = isActive ? '#FFE58F' : '#F4F1F8';
  return '<svg class="streak-flame-svg" width="' + px + '" height="' + px + '" viewBox="0 0 28 28" aria-hidden="true">' +
    '<path d="M14.5 2.5c.8 4.4 5.5 6.8 6.8 11.4 1.3 4.8-1.6 10.6-7.3 11.4C8.3 26.1 4.8 21.6 5.6 16.4c.5-3.4 2.7-5.8 3.6-8 .4 1.7 1.4 2.7 2.2 2.9-.7-3.4.5-6.6 3.1-8.8z" fill="' + outerFill + '" stroke="#514168" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>' +
    '<path d="M14.2 12.2c.6 2.1 2.7 3.3 3.2 5.6.5 2.4-.9 5.1-3.5 5.4-2.5.3-4.3-1.6-3.9-4.1.3-1.9 1.6-3.1 2.2-4.4.4.8.9 1.1 1.3 1.2-.2-1.4.1-2.6.7-3.7z" fill="' + innerFill + '" stroke="#514168" stroke-width="1.6" stroke-linejoin="round"/>' +
    '</svg>';
}

function getActiveStreakProfileId() {
  var u = getCurrentUser();
  return u && u.profileId ? u.profileId : '';
}

function getStreakHeadline(streak) {
  if (!streak.checkedInToday && streak.count === 0) return 'Start your daily adventure streak!';
  if (!streak.checkedInToday) return 'Check in today to keep your ' + streak.count + '-day streak!';
  if (streak.count === 1) return 'Day 1 complete! Come back tomorrow!';
  if (streak.count < 5) return streak.count + ' days in a row! Way to go!';
  return streak.count + ' days in a row! Super explorer!';
}

function renderDailyStreakWidget(container, profileId, onChanged) {
  if (!container) return;
  var id = profileId || '';
  var streak = getDailyStreak(id);
  var dayLabel = streak.count === 1 ? 'day' : 'days';
  var dotsHtml = streak.days.map(function (day) {
    var cls = 'streak-day-dot' + (day.active ? ' is-active' : '') + (day.isToday ? ' is-today' : '');
    var inner = day.active ? drawSmallIcon('check', 'small-icon') : '<span>' + makeTextSafe(day.label) + '</span>';
    return '<div class="streak-day-item">' +
      '<span class="' + cls + '" aria-label="' + makeTextSafe(day.key + (day.active ? ' completed' : ' not yet')) + '">' + inner + '</span>' +
      '<span class="streak-day-label">' + makeTextSafe(day.isToday ? 'Today' : day.label) + '</span>' +
    '</div>';
  }).join('');

  var btnHtml = streak.checkedInToday
    ? '<span class="streak-done-tag">' + drawSmallIcon('circle-check', 'small-icon') + '<span>Checked in today!</span></span>'
    : '<button type="button" class="button button-yellow streak-checkin-btn" data-streak-checkin="1">' + buildStreakFlameSvg(true, 18) + '<span>Check In Today!</span></button>';

  container.innerHTML =
    '<section id="daily-streak" class="streak-card" aria-label="Daily adventure streak">' +
      '<div class="streak-card-top">' +
        '<div class="streak-badge-main">' +
          '<div class="streak-flame-circle' + (streak.checkedInToday || streak.count > 0 ? ' is-lit' : '') + '">' + buildStreakFlameSvg(streak.checkedInToday || streak.count > 0, 34) + '</div>' +
          '<div>' +
            '<p class="small-label">Daily Adventure Streak</p>' +
            '<h2 class="streak-count-title"><span class="streak-count-num">' + streak.count + '</span> ' + dayLabel + '</h2>' +
            '<p class="streak-status-text">' + makeTextSafe(getStreakHeadline(streak)) + '</p>' +
          '</div>' +
        '</div>' +
        '<div class="streak-side-actions">' +
          '<span class="streak-best-tag">' + drawSmallIcon('star', 'small-icon') + '<span>Best: ' + streak.best + ' ' + (streak.best === 1 ? 'day' : 'days') + '</span></span>' +
          btnHtml +
        '</div>' +
      '</div>' +
      '<div class="streak-week-row">' + dotsHtml + '</div>' +
    '</section>';

  var btn = container.querySelector('[data-streak-checkin]');
  if (btn) {
    btn.onclick = function () {
      recordDailyCheckIn(id);
      renderDailyStreakWidget(container, id, onChanged);
      var newCircle = container.querySelector('.streak-flame-circle');
      if (newCircle) newCircle.classList.add('is-popping');
      if (typeof drawHeader === 'function') drawHeader();
      if (typeof onChanged === 'function') onChanged(getDailyStreak(id));
    };
  }
}

// Clears all saved adventures for the active profile only
async function clearAdventures() {
  var user = getCurrentUser();
  if (!supabaseClient || !user || !user.profileId) {
    return { ok: false, error: 'No active profile selected.' };
  }

  try {
    var result = await supabaseClient
      .from('activity_history')
      .delete()
      .eq('profile_id', user.profileId);

    if (result.error) {
      return { ok: false, error: 'Could not clear your trail right now. Please try again.' };
    }

    return { ok: true };
  } catch (error) {
    return { ok: false, error: 'Could not reach the server. Please try again.' };
  }
}

// Checks if the visitor already picked an activity before signing in
function getSavedActivityChoice() {
  try {
    var fromAddress = getFeatureFromAddress();
    if (fromAddress && ACTIVITY_NAMES.indexOf(fromAddress) !== -1) {
      return fromAddress;
    }
    var fromTab = sessionStorage.getItem(SAVED_ACTIVITY_KEY);
    if (fromTab && ACTIVITY_NAMES.indexOf(fromTab) !== -1) {
      return fromTab;
    }
    return null;
  } catch (error) {
    return null;
  }
}

// Remembers which activity was clicked before signing in
function saveActivityChoice(activityName) {
  try {
    if (activityName && ACTIVITY_NAMES.indexOf(activityName) !== -1) {
      sessionStorage.setItem(SAVED_ACTIVITY_KEY, activityName);
    } else {
      sessionStorage.removeItem(SAVED_ACTIVITY_KEY);
    }
  } catch (error) {}
}

// Forgets the remembered activity choice
function clearActivityChoice() {
  try {
    sessionStorage.removeItem(SAVED_ACTIVITY_KEY);
  } catch (error) {}
}

// Opens an activity page if signed in with an active profile, or sends visitors to sign in / sign up
async function openActivity(activityName) {
  if (ACTIVITY_NAMES.indexOf(activityName) === -1) return;
  var user = await loadAuthContext(false);
  if (!user) {
    saveActivityChoice(activityName);
    if (authStateCache.session) {
      window.location.href = './login.html';
    } else {
      window.location.href = './register.html?feature=' + encodeURIComponent(activityName);
    }
    return;
  }
  window.location.href = ACTIVITY_FILES[activityName];
}

// Sends visitors to sign up or pick a profile if they open an activity page without signing in
async function requireSignedInUser(activityName) {
  var user = await loadAuthContext(false);
  if (!user) {
    if (activityName) {
      saveActivityChoice(activityName);
    }
    if (authStateCache.session) {
      window.location.href = './login.html';
    } else if (activityName) {
      window.location.href = './register.html?feature=' + encodeURIComponent(activityName);
    } else {
      window.location.href = './register.html';
    }
    return null;
  }
  return user;
}

// Shows Hoot the Owl (switches between open eyes and blinking picture)
function buildOwlSvg(isBlinking, isBouncing) {
  var imageFile = isBlinking ? './images/hoot-owl-blink.svg' : './images/hoot-owl.svg';
  var pictureClass = isBouncing ? 'owl-picture owl-bouncing' : 'owl-picture';
  return '<img src="' + imageFile + '" alt="Hoot the Owl" class="' + pictureClass + '" />';
}

// Places Hoot the Owl inside a page box and makes him blink and talk when clicked
function showOwl(box, settings) {
  if (!box) return;
  var config = settings || {};
  var sizeName = config.variant || 'hero';
  var clickable = config.interactive !== false;
  var messages = config.speechMessages || OWL_MESSAGES;
  var startMessage = config.initialMessage || messages[0];
  var showBubble = Boolean(config.showBubbleByDefault);

  var sizeClass = 'owl-size-' + sizeName;
  var isBlinking = false;
  var isBouncing = false;
  var messageIndex = 0;
  var alreadyClicked = false;

  function drawOwl() {
    var message = (messageIndex === 0 && !alreadyClicked) ? startMessage : messages[messageIndex];
    var picture = buildOwlSvg(isBlinking, isBouncing);

    if (!clickable) {
      box.innerHTML = '<div class="' + sizeClass + '">' + picture + '</div>';
      return;
    }

    var bubbleHtml = showBubble
      ? '<div class="owl-bubble">' + makeTextSafe(message) + '</div>'
      : '';

    box.innerHTML =
      '<div class="owl-box">' +
        bubbleHtml +
        '<button type="button" class="owl-button ' + sizeClass + '" title="Tap Hoot the Owl for a clue">' +
          picture +
        '</button>' +
      '</div>';

    var owlButton = box.querySelector('.owl-button');
    if (owlButton) {
      owlButton.onclick = function () {
        alreadyClicked = true;
        showBubble = true;
        isBouncing = true;
        isBlinking = true;
        messageIndex = (messageIndex + 1) % messages.length;
        drawOwl();

        setTimeout(function () {
          isBlinking = false;
          drawOwl();
        }, 150);

        setTimeout(function () {
          isBouncing = false;
          drawOwl();
        }, 450);
      };
    }
  }

  function blinkEveryFewSeconds() {
    setTimeout(function () {
      if (!document.body.contains(box)) return;
      isBlinking = true;
      drawOwl();
      setTimeout(function () {
        if (!document.body.contains(box)) return;
        isBlinking = false;
        drawOwl();
        blinkEveryFewSeconds();
      }, 150);
    }, 4500);
  }

  drawOwl();
  blinkEveryFewSeconds();
}

// Shows one of the three detailed owl pictures used inside the activity cards and banners
function buildActivityOwlSvg(activityName) {
  if (activityName === 'game-inventor') {
    return '<img src="./images/owl-game-inventor.svg" alt="Hoot inventing a cup and sock game" class="activity-owl-picture" />';
  }
  if (activityName === 'creative-mission') {
    return '<img src="./images/owl-young-inventors.svg" alt="Hoot inventing with a pencil and lightbulb" class="activity-owl-picture" />';
  }
  return '<img src="./images/owl-career-quest.svg" alt="Hoot dressed as an astronaut" class="activity-owl-picture" />';
}

// Draws the three adventure cards inside the given box
function drawActivityCards(box) {
  if (!box) return;

  var cards = [
    {
      activity: 'game-inventor',
      cardColor: 'card-sand',
      tag: '01 - Invent and Play',
      title: 'AI Game Inventor',
      description: 'Turn everyday objects into exciting games! Think, plan, and make your own rules.',
      buttonClass: 'button button-sand button-wide',
      buttonText: 'Create a Game'
    },
    {
      activity: 'creative-mission',
      cardColor: 'card-peach',
      tag: '02 - Imagine and Build',
      title: 'AI Young Inventors Lab',
      description: 'Turn simple materials into amazing inventions! Imagine, experiment, and bring ideas to life.',
      buttonClass: 'button button-peach button-wide',
      buttonText: 'Try It!'
    },
    {
      activity: 'career-explorer',
      cardColor: 'card-mint',
      tag: '03 - Role-Play and Discover',
      title: 'AI Career Quest',
      description: 'Step into your dream career! Try fun missions and discover what different jobs are like.',
      buttonClass: 'button button-mint button-wide',
      buttonText: 'Explore'
    }
  ];

  var html = '<div class="three-col-grid">';
  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    html +=
      '<article class="activity-card ' + card.cardColor + '">' +
        '<div class="activity-picture-box">' + buildActivityOwlSvg(card.activity) + '</div>' +
        '<p class="activity-card-tag">' + makeTextSafe(card.tag) + '</p>' +
        '<h3 class="activity-card-title">' + makeTextSafe(card.title) + '</h3>' +
        '<p class="activity-card-text">' + makeTextSafe(card.description) + '</p>' +
        '<div class="activity-card-footer">' +
          '<button type="button" class="' + card.buttonClass + '" data-activity="' + card.activity + '">' +
            makeTextSafe(card.buttonText) +
          '</button>' +
        '</div>' +
      '</article>';
  }
  html += '</div>';
  box.innerHTML = html;

  var buttons = box.querySelectorAll('[data-activity]');
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].onclick = function () {
      openActivity(this.getAttribute('data-activity'));
    };
  }
}

// Shows the picture icon for each of the five skills
function getSkillIconSvg(skillName) {
  var allowedSkills = ['cognitive', 'creative', 'physical', 'social', 'emotional'];
  var safeSkill = allowedSkills.indexOf(skillName) !== -1 ? skillName : 'emotional';
  return '<img src="./images/skill-' + safeSkill + '.svg" alt="" class="skill-picture" />';
}

// Tracks which page is open and whether the privacy panel or mobile menu is showing
var activePageName = 'home';
var privacyPanelOpen = false;
var mobileMenuOpen = false;

// Opens the slide-out privacy side panel
function openPrivacyPanel() {
  privacyPanelOpen = true;
  drawPrivacyPanel();
}

// Closes the slide-out privacy side panel
function closePrivacyPanel() {
  privacyPanelOpen = false;
  drawPrivacyPanel();
}

// Draws the top menu bar and updates it when a user logs in or out
function drawHeader() {
  var headerElement = document.getElementById('site-header');
  if (!headerElement) return;

  var user = getCurrentUser();
  var session = getAuthSession();
  var homeClass = 'top-link' + (activePageName === 'home' ? ' active' : '');
  var activitiesClass = 'top-link' + (activePageName === 'adventures' ? ' active' : '');
  var progressClass = 'top-link' + (activePageName === 'progress' ? ' active' : '');
  var helpClass = 'top-link' + (activePageName === 'help' ? ' active' : '');
  var worldClass = 'top-link' + (activePageName === 'world' ? ' active' : '');

  var streakProfileId = user ? user.profileId : '';
  var headerStreak = getDailyStreak(streakProfileId);
  var showHeaderStreak = (activePageName === 'home' || !!user);
  var headerStreakTitle = headerStreak.checkedInToday
    ? 'Daily streak: ' + headerStreak.count + ' ' + (headerStreak.count === 1 ? 'day' : 'days') + ' (checked in today!)'
    : 'Daily streak: ' + headerStreak.count + ' ' + (headerStreak.count === 1 ? 'day' : 'days') + ' — click to check in!';
  var headerStreakHtml = '';
  if (showHeaderStreak) {
    var streakInner = buildStreakFlameSvg(headerStreak.checkedInToday || headerStreak.count > 0, 18) +
      '<span class="streak-header-num">' + headerStreak.count + '</span>' +
      '<span class="streak-header-label">' + (headerStreak.count === 1 ? 'day' : 'days') + '</span>';
    if (headerStreak.checkedInToday && user) {
      headerStreakHtml =
        '<a href="./profile.html#daily-streak" class="streak-header-badge is-checked" title="' + makeTextSafe(headerStreakTitle) + '" aria-label="' + makeTextSafe(headerStreakTitle) + '">' +
          streakInner +
        '</a>';
    } else {
      headerStreakHtml =
        '<button type="button" id="header-streak-btn" class="streak-header-badge' + (headerStreak.checkedInToday ? ' is-checked' : '') + '" title="' + makeTextSafe(headerStreakTitle) + '" aria-label="' + makeTextSafe(headerStreakTitle) + '">' +
          streakInner +
        '</button>';
    }
  }

  var accountButtonsHtml = '';
  if (user) {
    var badgeIcon = (user.profileType === 'child' && window.buildAvatarSvg)
      ? window.buildAvatarSvg(user.avatar || 'owl', 24, false)
      : drawSmallIcon('user-check', 'small-icon');

    accountButtonsHtml =
      headerStreakHtml +
      '<a href="./profile.html" class="profile-badge-link">' +
        badgeIcon +
        '<span>' + makeTextSafe(user.nickname) + '</span>' +
      '</a>' +
      '<button type="button" id="header-logout-btn" class="logout-button">' +
        drawSmallIcon('log-out', 'small-icon') +
        '<span>Log out</span>' +
      '</button>';
  } else if (session) {
    accountButtonsHtml =
      headerStreakHtml +
      '<a href="./login.html" class="top-link">' + drawSmallIcon('user', 'small-icon') + '<span>Switch Profile</span></a>' +
      '<button type="button" id="header-logout-btn" class="logout-button">' +
        drawSmallIcon('log-out', 'small-icon') +
        '<span>Log out</span>' +
      '</button>';
  } else {
    accountButtonsHtml =
      headerStreakHtml +
      '<a href="./login.html" class="top-link">' + drawSmallIcon('log-in', 'small-icon') + '<span>Log in</span></a>' +
      '<a href="./register.html" class="button button-yellow button-small">Sign up</a>';
  }

  var mobileStreakHtml = showHeaderStreak
    ? '<button type="button" id="mobile-streak-btn" class="streak-header-badge streak-header-mobile' + (headerStreak.checkedInToday ? ' is-checked' : '') + '">' +
        buildStreakFlameSvg(headerStreak.checkedInToday || headerStreak.count > 0, 18) +
        '<span>' + (headerStreak.checkedInToday ? headerStreak.count + '-day streak (Checked in!)' : 'Check in: ' + headerStreak.count + '-day streak') + '</span>' +
      '</button>'
    : '';

  var mobileAuthHtml = user
    ? mobileStreakHtml +
      '<a href="./profile.html" class="button button-white button-wide">My Profile (' + makeTextSafe(user.nickname) + ')</a>' +
      '<button type="button" id="mobile-logout-btn" class="button button-white button-wide">Log out</button>'
    : (session
      ? mobileStreakHtml +
        '<a href="./login.html" class="button button-white button-wide">Choose Profile</a>' +
        '<button type="button" id="mobile-logout-btn" class="button button-white button-wide">Log out</button>'
      : mobileStreakHtml +
        '<a href="./login.html" class="button button-white">Log in</a>' +
        '<a href="./register.html" class="button button-yellow">Sign up</a>');

  var mobilePanelHtml = mobileMenuOpen
    ? '<div class="mobile-menu-panel">' +
        '<nav class="mobile-menu-links">' +
          '<a href="./index.html" class="' + homeClass + '">Home</a>' +
          '<a href="./index.html#features" class="top-link">Adventures</a>' +
          '<a href="./kidventure-world.html" class="' + worldClass + '">Kidventure World</a>' +
          '<a href="./progress.html" class="' + progressClass + '">My Progress</a>' +
          (user ? '<a href="./profile.html" class="top-link">My Profile</a>' : '') +
          '<a href="./help.html" class="' + helpClass + '">Help</a>' +
          '<button type="button" id="mobile-privacy-btn" class="top-link">Privacy &amp; Safety</button>' +
        '</nav>' +
        '<div class="mobile-menu-auth">' + mobileAuthHtml + '</div>' +
      '</div>'
    : '';

  headerElement.className = 'site-header';
  headerElement.innerHTML =
    '<div class="header-inner">' +
      '<a href="./index.html" class="brand-logo">Kidventure</a>' +
      '<nav class="top-links">' +
        '<a href="./index.html" class="' + homeClass + '">Home</a>' +
        '<a href="./index.html#features" class="' + activitiesClass + '">Adventures</a>' +
        '<a href="./kidventure-world.html" class="' + worldClass + '">World</a>' +
        '<a href="./progress.html" class="' + progressClass + '">My Progress</a>' +
        '<a href="./help.html" class="' + helpClass + '">Help</a>' +
        '<a href="./index.html#adults" class="top-link">For Adults</a>' +
      '</nav>' +
      '<div class="header-account-area">' + accountButtonsHtml + '</div>' +
      '<button type="button" id="mobile-menu-toggle" class="mobile-menu-button" aria-label="Toggle menu">' +
        drawSmallIcon(mobileMenuOpen ? 'x' : 'menu', 'medium-icon') +
      '</button>' +
    '</div>' +
    mobilePanelHtml;

  var toggleButton = document.getElementById('mobile-menu-toggle');
  if (toggleButton) {
    toggleButton.onclick = function () {
      mobileMenuOpen = !mobileMenuOpen;
      drawHeader();
    };
  }

  async function signOutUser() {
    await signOutCurrentUser();
    mobileMenuOpen = false;
    if (activePageName === 'adventures' || activePageName === 'profile') {
      window.location.href = './index.html';
    } else {
      drawHeader();
      if (window.onUserLoggedOut) {
        window.onUserLoggedOut();
      }
    }
  }

  var desktopLogoutButton = document.getElementById('header-logout-btn');
  if (desktopLogoutButton) desktopLogoutButton.onclick = signOutUser;

  var mobileLogoutButton = document.getElementById('mobile-logout-btn');
  if (mobileLogoutButton) mobileLogoutButton.onclick = signOutUser;

  var mobilePrivacyButton = document.getElementById('mobile-privacy-btn');
  if (mobilePrivacyButton) {
    mobilePrivacyButton.onclick = function () {
      mobileMenuOpen = false;
      drawHeader();
      openPrivacyPanel();
    };
  }

  function handleHeaderStreakClick() {
    var currentStreak = getDailyStreak(streakProfileId);
    if (!currentStreak.checkedInToday) {
      recordDailyCheckIn(streakProfileId);
      drawHeader();
      var profileWidget = document.getElementById('daily-streak-root');
      if (profileWidget && typeof renderDailyStreakWidget === 'function') {
        renderDailyStreakWidget(profileWidget, streakProfileId);
      }
      var refreshedBadge = document.getElementById('header-streak-btn');
      if (refreshedBadge) refreshedBadge.classList.add('is-popping');
    } else if (user) {
      window.location.href = './profile.html#daily-streak';
    }
  }

  var headerStreakBtn = document.getElementById('header-streak-btn');
  if (headerStreakBtn) headerStreakBtn.onclick = handleHeaderStreakClick;

  var mobileStreakBtn = document.getElementById('mobile-streak-btn');
  if (mobileStreakBtn) mobileStreakBtn.onclick = handleHeaderStreakClick;
}

// Draws the bottom footer with student names, links, contact info, and social links
function drawFooter() {
  var footerElement = document.getElementById('site-footer');
  if (!footerElement) return;

  footerElement.className = 'site-footer';
  footerElement.innerHTML =
    '<div class="footer-inner">' +
      '<div class="footer-grid">' +
        '<div>' +
          '<div class="footer-brand-row">' +
            '<div id="footer-owl-box"></div>' +
            '<p class="footer-brand-name">Kidventure</p>' +
          '</div>' +
          '<p class="footer-text">Games, inventions and careers built from everyday things at home. For children aged 6 to 12.</p>' +
        '</div>' +
        '<div>' +
          '<h3 class="footer-heading">Legal</h3>' +
          '<ul class="footer-list">' +
            '<li><button type="button" id="footer-privacy-btn" class="footer-link">Privacy Summary</button></li>' +
          '</ul>' +
        '</div>' +
        '<div>' +
          '<h3 class="footer-heading">Students</h3>' +
          '<ul class="footer-list">' +
            '<li>Ommefarwa (1100761)</li>' +
            '<li>Islam El Rashid (1101604)</li>' +
            '<li>Eman Abdul Sattar (1088952)</li>' +
          '</ul>' +
        '</div>' +
        '<div>' +
          '<h3 class="footer-heading">Contact Us</h3>' +
          '<ul class="footer-list">' +
            '<li><a href="tel:+97125550148" class="footer-contact-link">' + drawSmallIcon('phone', 'small-icon') + '<span>+971 2 555 0148</span></a></li>' +
            '<li><a href="mailto:hello@kidventure.app" class="footer-contact-link">' + drawSmallIcon('mail', 'small-icon') + '<span>hello@kidventure.app</span></a></li>' +
          '</ul>' +
        '</div>' +
        '<div>' +
          '<h3 class="footer-heading">Follow Us</h3>' +
          '<div class="footer-social-links">' +
            '<a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" class="social-button" aria-label="Facebook">' + drawSmallIcon('facebook', 'small-icon') + '</a>' +
            '<a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" class="social-button" aria-label="Instagram">' + drawSmallIcon('instagram', 'small-icon') + '</a>' +
            '<a href="https://twitter.com" target="_blank" rel="noopener noreferrer" class="social-button" aria-label="Twitter">' + drawSmallIcon('twitter', 'small-icon') + '</a>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<p>&copy; 2026 Kidventure. All rights reserved.</p>' +
        '<p>SWE 401 - Student project, Abu Dhabi University</p>' +
      '</div>' +
    '</div>';

  showOwl(document.getElementById('footer-owl-box'), { variant: 'mini', interactive: false });

  var footerPrivacyButton = document.getElementById('footer-privacy-btn');
  if (footerPrivacyButton) {
    footerPrivacyButton.onclick = openPrivacyPanel;
  }
}

// Draws the slide-out privacy and child safety panel on the right side of the screen
function drawPrivacyPanel() {
  var panelBox = document.getElementById('privacy-panel');
  if (!panelBox) {
    panelBox = document.createElement('div');
    panelBox.id = 'privacy-panel';
    document.body.appendChild(panelBox);
  }

  if (!privacyPanelOpen) {
    panelBox.innerHTML =
      '<button type="button" id="open-privacy-tab-btn" class="privacy-side-button">' +
        drawSmallIcon('chevron-left', 'small-icon') +
        drawSmallIcon('shield-check', 'medium-icon') +
        '<span>Privacy</span>' +
      '</button>';
    document.getElementById('open-privacy-tab-btn').onclick = openPrivacyPanel;
    return;
  }

  panelBox.innerHTML =
    '<div id="privacy-background" class="privacy-background"></div>' +
    '<aside class="privacy-panel">' +
      '<div class="privacy-panel-header">' +
        '<div>' +
          '<h2 class="privacy-panel-title">Privacy &amp; Safety</h2>' +
          '<p class="privacy-panel-subtitle">Built for children, trusted by adults</p>' +
        '</div>' +
        '<button type="button" id="close-privacy-x-btn" class="close-circle-button" aria-label="Close">' +
          drawSmallIcon('x', 'medium-icon') +
        '</button>' +
      '</div>' +
      '<div class="privacy-panel-body">' +
        '<div class="privacy-promise-card">' +
          '<div id="privacy-owl-box"></div>' +
          '<p>Hoot\'s promise: We keep as little as we can, and we tell you what we use.</p>' +
        '</div>' +
        '<div class="privacy-info-card"><h3>No Photos Saved</h3><p>When you show objects to invent a game, we never save the photos. Sketches in the Inventors Lab are only used once to draw a model, and we do not save them.</p></div>' +
        '<div class="privacy-info-card"><h3>Our AI Helpers</h3><p>To make games and stories, what a child types, and any photo or sketch they choose to show, is sent to Google Gemini. Cloudflare or Groq checks that the words are safe for children. The microphone uses the speech tool in your browser. Please do not type names, addresses or phone numbers.</p></div>' +
        '<div class="privacy-info-card"><h3>No Voice Recordings or Child Notes Saved</h3><p>Voice prompts are never recorded, and personal notes typed by kids are never saved in activity history.</p></div>' +
        '<div class="privacy-info-card"><h3>Minimal Account Info</h3><p>Only an adult email (for sign-in and password reset), a playful nickname or class name, an age group, and completed adventure summaries are kept.</p></div>' +
        '<div class="privacy-info-card"><h3>Adult Control Anytime</h3><p>Parents or educators manage all profiles and can delete history or the full account at any time.</p></div>' +
      '</div>' +
      '<div class="privacy-panel-footer">' +
        '<button type="button" id="close-privacy-done-btn" class="button button-yellow button-wide">Got It!</button>' +
      '</div>' +
    '</aside>';

  showOwl(document.getElementById('privacy-owl-box'), { variant: 'mini', interactive: false });

  document.getElementById('privacy-background').onclick = closePrivacyPanel;
  document.getElementById('close-privacy-x-btn').onclick = closePrivacyPanel;
  document.getElementById('close-privacy-done-btn').onclick = closePrivacyPanel;
}

// Loads the top bar, bottom footer, skip link, and privacy panel when a page opens
function loadHeaderAndFooter(pageName) {
  activePageName = pageName || 'home';
  var skipLinkBox = document.getElementById('skip-link');
  if (skipLinkBox) {
    skipLinkBox.outerHTML = '<a href="#main-content" class="skip-link">Skip to main content</a>';
  }
  drawHeader();
  drawFooter();
  drawPrivacyPanel();

  // If a password reset link lands on the wrong page, send the user straight to reset-password.html
  if (supabaseClient) {
    var currentPath = String(window.location.pathname || '');
    var isResetPage = currentPath.indexOf('reset-password.html') !== -1;
    if (!isResetPage) {
      var currentHash = String(window.location.hash || '');
      if (currentHash.indexOf('type=recovery') !== -1) {
        window.location.replace('./reset-password.html' + currentHash);
        return;
      }
      if (supabaseClient.auth && typeof supabaseClient.auth.onAuthStateChange === 'function') {
        supabaseClient.auth.onAuthStateChange(function (eventName) {
          if (eventName === 'PASSWORD_RECOVERY') {
            try {
              sessionStorage.setItem('kidventure_password_recovery', 'yes');
            } catch (e) {}
            window.location.replace('./reset-password.html');
          }
        });
      }
    }
  }

  // Refresh the header automatically once the Supabase session & active profile finish loading
  if (supabaseClient) {
    loadAuthContext(false).then(function () {
      drawHeader();
    });
  }
}
