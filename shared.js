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
  "Step away from the screen and build something amazing!"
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

  authStateCache.promise = (async function () {
    try {
      var sessionRes = await supabaseClient.auth.getSession();
      var session = sessionRes && sessionRes.data ? sessionRes.data.session : null;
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

      authStateCache.role = roleRes && roleRes.data ? roleRes.data.role : null;

      var profilesRes = await supabaseClient
        .from('profiles')
        .select('id, created_at, profile_type, name, age_group, avatar')
        .order('created_at', { ascending: true });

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
      authStateCache.loaded = true;
      authStateCache.promise = null;
      return buildCurrentUserObject();
    } catch (error) {
      authStateCache.loaded = true;
      authStateCache.promise = null;
      return buildCurrentUserObject();
    }
  })();

  return authStateCache.promise;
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

    return { ok: true, id: result.data ? result.data.id : '' };
  } catch (error) {
    return { ok: false, error: 'Could not reach the server to save your adventure. Please try again.' };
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

  var accountButtonsHtml = '';
  if (user) {
    var badgeIcon = (user.profileType === 'child' && window.buildAvatarSvg)
      ? window.buildAvatarSvg(user.avatar || 'owl', 24, false)
      : drawSmallIcon('user-check', 'small-icon');

    accountButtonsHtml =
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
      '<a href="./login.html" class="top-link">' + drawSmallIcon('user', 'small-icon') + '<span>Switch Profile</span></a>' +
      '<button type="button" id="header-logout-btn" class="logout-button">' +
        drawSmallIcon('log-out', 'small-icon') +
        '<span>Log out</span>' +
      '</button>';
  } else {
    accountButtonsHtml =
      '<a href="./login.html" class="top-link">' + drawSmallIcon('log-in', 'small-icon') + '<span>Log in</span></a>' +
      '<a href="./register.html" class="button button-yellow button-small">Sign up</a>';
  }

  var mobileAuthHtml = user
    ? '<a href="./profile.html" class="button button-white button-wide">My Profile (' + makeTextSafe(user.nickname) + ')</a>' +
      '<button type="button" id="mobile-logout-btn" class="button button-white button-wide">Log out</button>'
    : (session
      ? '<a href="./login.html" class="button button-white button-wide">Choose Profile</a>' +
        '<button type="button" id="mobile-logout-btn" class="button button-white button-wide">Log out</button>'
      : '<a href="./login.html" class="button button-white">Log in</a>' +
        '<a href="./register.html" class="button button-yellow">Sign up</a>');

  var mobilePanelHtml = mobileMenuOpen
    ? '<div class="mobile-menu-panel">' +
        '<nav class="mobile-menu-links">' +
          '<a href="./index.html" class="' + homeClass + '">Home</a>' +
          '<a href="./index.html#features" class="top-link">Adventures</a>' +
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
          '<p>Hoot\'s promise: What happens in your home stays in your home.</p>' +
        '</div>' +
        '<div class="privacy-info-card"><h3>No Photos Saved</h3><p>When you show objects to invent a game, photos are never stored or shared. Sketches in the Inventors Lab are only used once to draw a model, then forgotten.</p></div>' +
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
