// Six friendly animal characters parents can pick for their child
var AVATAR_LIST = [
  { id: 'owl', label: 'Owl', bgClass: 'avatar-bg-owl' },
  { id: 'bunny', label: 'Bunny', bgClass: 'avatar-bg-bunny' },
  { id: 'fox', label: 'Fox', bgClass: 'avatar-bg-fox' },
  { id: 'bear', label: 'Bear', bgClass: 'avatar-bg-bear' },
  { id: 'cat', label: 'Cat', bgClass: 'avatar-bg-cat' },
  { id: 'panda', label: 'Panda', bgClass: 'avatar-bg-panda' }
];

// Helper: checks if one letter is inside an allowed text list
function isLetterInList(letter, allowedList) {
  return allowedList.indexOf(letter) !== -1;
}

// Checks that an adult email address looks valid
function checkEmailError(rawEmail) {
  var email = String(rawEmail || '').trim();
  if (!email) {
    return 'Please enter your email address.';
  }
  if (email.length > 254) {
    return 'That email address looks too long. Please check it.';
  }
  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(email)) {
    return 'Please enter a valid email address (for example: name@example.com).';
  }
  return '';
}

// Checks that the password matches Supabase rules: 8+ chars, lowercase, uppercase, digit, and symbol
function checkPasswordError(rawPassword) {
  var password = String(rawPassword || '');
  var lowerLetters = 'abcdefghijklmnopqrstuvwxyz';
  var upperLetters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  var numbers = '0123456789';
  var lettersNumbersAndSpaces = lowerLetters + upperLetters + numbers + ' \t\n';

  var hasLower = false;
  var hasUpper = false;
  var hasNumber = false;
  var hasSymbol = false;

  for (var i = 0; i < password.length; i++) {
    var ch = password[i];
    if (isLetterInList(ch, lowerLetters)) {
      hasLower = true;
    } else if (isLetterInList(ch, upperLetters)) {
      hasUpper = true;
    } else if (isLetterInList(ch, numbers)) {
      hasNumber = true;
    } else if (!isLetterInList(ch, lettersNumbersAndSpaces)) {
      hasSymbol = true;
    }
  }

  if (password.length < 8 || !hasLower || !hasUpper || !hasNumber || !hasSymbol) {
    return 'Password must be at least 8 characters and include a lowercase letter, an uppercase letter, a number, and a special character.';
  }
  return '';
}

// Checks that a child's nickname or classroom name is 2 to 20 safe characters
function checkNicknameError(rawNickname) {
  var nickname = String(rawNickname || '').trim();
  if (nickname.length < 2) {
    return 'Please enter a name with at least 2 characters.';
  }
  if (nickname.length > 20) {
    return 'Please keep the name under 20 characters.';
  }

  var allowedChars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 _-';
  for (var i = 0; i < nickname.length; i++) {
    if (!isLetterInList(nickname[i], allowedChars)) {
      return 'Use only letters, numbers, spaces, hyphens, or underscores for the name.';
    }
  }
  return '';
}

// Converts Supabase auth errors into friendly messages without exposing raw internals
function getFriendlyAuthError(error, fallbackMessage) {
  var raw = error && error.message ? String(error.message).toLowerCase() : '';
  if (error && error.status === 0) {
    return 'Could not reach the server. Please check your internet and try again.';
  }
  if (raw.indexOf('different from the old password') !== -1) {
    return 'Please choose a new password that is different from your old password.';
  }
  if (raw.indexOf('email rate limit') !== -1) {
    return 'We could not send the email right now. Please try again later.';
  }
  if (raw.indexOf('only request this after') !== -1) {
    return 'We just sent you an email. Please check your inbox and spam folder, or wait a minute and try again.';
  }
  if (raw.indexOf('not authorized') !== -1 || raw.indexOf('error sending') !== -1) {
    return 'We could not send the email right now. Please try again later.';
  }
  if (raw.indexOf('email not confirmed') !== -1) {
    return 'Please confirm your email address first using the link we sent to your inbox.';
  }
  if (raw.indexOf('invalid login credentials') !== -1) {
    return 'Incorrect email or password. Please check your details and try again.';
  }
  if (raw.indexOf('user already registered') !== -1 || raw.indexOf('already exists') !== -1) {
    return 'This email already has an account. Please log in.';
  }
  if (raw.indexOf('password') !== -1 && (raw.indexOf('weak') !== -1 || raw.indexOf('should contain') !== -1 || raw.indexOf('at least') !== -1)) {
    return 'Password must be at least 8 characters and include a lowercase letter, an uppercase letter, a number, and a special character.';
  }
  if (raw.indexOf('current password') !== -1 || raw.indexOf('incorrect') !== -1) {
    return 'Your current password is incorrect. Please check and try again.';
  }
  if (raw.indexOf('rate limit') !== -1 || raw.indexOf('too many') !== -1) {
    return 'Too many attempts right now. Please wait a minute and try again.';
  }
  return fallbackMessage || 'Something went wrong. Please check your details and try again.';
}

// Asks our server if an email has an account: 'none', 'unconfirmed', 'confirmed', or '' if the check fails
async function checkAccountStatus(email) {
  try {
    var response = await fetch(KIDVENTURE_API_BASE + '/api/check-account', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email })
    });
    var data = await response.json();
    return data && data.ok ? data.status : '';
  } catch (error) {
    return '';
  }
}

// Idempotent first-login setup: creates account_settings and first profile row from user_metadata if missing
async function ensureFirstLoginSetup(sessionUser) {
  if (!supabaseClient || !sessionUser || !sessionUser.id) {
    return { ok: false, error: 'Not signed in.' };
  }

  var meta = sessionUser.user_metadata || {};
  var metaRole = meta.role === 'educator' ? 'educator' : 'parent';
  var metaAge = meta.age_group;
  var allowedAges = ['6-8', '9-10', '11-12', '6-12'];
  if (allowedAges.indexOf(metaAge) === -1) {
    metaAge = metaRole === 'educator' ? '6-12' : '6-8';
  }
  var metaProfileType = metaRole === 'educator' ? 'classroom' : 'child';
  var rawName = meta.profile_name || (metaRole === 'educator' ? 'My Classroom' : 'Explorer');
  var metaName = String(rawName).trim();
  if (metaName.length < 2) metaName = 'Explorer';
  if (metaName.length > 20) metaName = metaName.slice(0, 20);
  var allowedAvatars = ['owl', 'bunny', 'fox', 'bear', 'cat', 'panda'];
  var metaAvatar = null;
  if (metaProfileType === 'child') {
    metaAvatar = allowedAvatars.indexOf(meta.avatar) !== -1 ? meta.avatar : 'owl';
  }

  try {
    // 1. Create account_settings FIRST if it does not exist yet
    var settingsCheck = await supabaseClient
      .from('account_settings')
      .select('role')
      .eq('user_id', sessionUser.id)
      .maybeSingle();

    if (settingsCheck.error) {
      return { ok: false, error: 'Could not load your account settings. Please try again.' };
    }

    if (!settingsCheck.data) {
      var settingsInsert = await supabaseClient
        .from('account_settings')
        .insert({ role: metaRole });

      if (settingsInsert.error) {
        return { ok: false, error: 'Could not finish setting up your account. Please try again.' };
      }
    }

    // 2. Create the first profile row ONLY if the user has zero profiles
    var profilesCheck = await supabaseClient
      .from('profiles')
      .select('id')
      .limit(1);

    if (profilesCheck.error) {
      return { ok: false, error: 'Could not load your profiles. Please try again.' };
    }

    if (!profilesCheck.data || profilesCheck.data.length === 0) {
      var profileInsert = await supabaseClient
        .from('profiles')
        .insert({
          profile_type: metaProfileType,
          name: metaName,
          age_group: metaAge,
          avatar: metaAvatar
        });

      if (profileInsert.error) {
        return { ok: false, error: 'Could not create your first profile. Please try again.' };
      }
    }

    return { ok: true };
  } catch (error) {
    return { ok: false, error: 'Could not reach the server. Please try again.' };
  }
}

// Re-verifies the adult's password via Supabase before sensitive profile or account actions
async function verifyAdultPassword(email, typedPassword) {
  if (!supabaseClient || !email || !typedPassword) {
    return false;
  }
  try {
    var result = await supabaseClient.auth.signInWithPassword({
      email: String(email).trim(),
      password: String(typedPassword)
    });
    return Boolean(result && !result.error && result.data && result.data.session);
  } catch (error) {
    return false;
  }
}

// Shows the chosen animal character picture at the requested pixel size
function buildAvatarSvg(animalName, sizePixels, isBlinking) {
  var allowedAnimals = ['owl', 'bunny', 'fox', 'bear', 'cat', 'panda'];
  var safeAnimal = allowedAnimals.indexOf(animalName) !== -1 ? animalName : 'owl';
  var size = sizePixels || 64;
  var imageFile = isBlinking
    ? './images/avatar-' + safeAnimal + '-blink.svg'
    : './images/avatar-' + safeAnimal + '.svg';
  return '<img src="' + imageFile + '" alt="' + safeAnimal + ' avatar" width="' + size + '" height="' + size + '" class="avatar-picture" />';
}

// Places an animal character picture inside a box and makes it blink every few seconds
function showAvatar(box, animalName, sizePixels, shouldBlink) {
  if (!box) return;
  if (box._blinkTimer) {
    clearTimeout(box._blinkTimer);
    box._blinkTimer = null;
  }
  if (box._unblinkTimer) {
    clearTimeout(box._unblinkTimer);
    box._unblinkTimer = null;
  }

  var currentAnimal = animalName || 'owl';
  var size = sizePixels || 64;
  var blinkEnabled = shouldBlink !== false;
  var isBlinking = false;

  function drawAvatar() {
    box.innerHTML = buildAvatarSvg(currentAnimal, size, isBlinking);
  }

  function blinkEveryFewSeconds() {
    if (!blinkEnabled) return;
    box._blinkTimer = setTimeout(function () {
      if (!document.body.contains(box)) return;
      isBlinking = true;
      drawAvatar();
      box._unblinkTimer = setTimeout(function () {
        if (!document.body.contains(box)) return;
        isBlinking = false;
        drawAvatar();
        blinkEveryFewSeconds();
      }, 150);
    }, 4200);
  }

  drawAvatar();
  blinkEveryFewSeconds();
}
