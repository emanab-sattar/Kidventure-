// Kidventure as an app on phones and tablets.
// Every page loads this file. On the normal website it does almost nothing.
// When Kidventure was installed and is opened from its own icon, it gets the look and behaviour of an app.
(function () {
  var page = document.documentElement;
  var isApp = window.navigator.standalone === true ||
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches;

  // ----- installing (used by install-app.html and by the card on the home page) -----
  var installQuestion = null;
  window.kidventureApp = {
    isApp: isApp,
    canInstall: function () { return !!installQuestion; },
    install: async function () {
      if (!installQuestion) return false;
      var question = installQuestion;
      installQuestion = null; // the browser lets us ask only once
      question.prompt();
      var answer = await question.userChoice;
      return answer.outcome === 'accepted';
    }
  };
  window.addEventListener('beforeinstallprompt', function (event) {
    installQuestion = event;
    document.dispatchEvent(new Event('kidventure-can-install'));
  });
  window.addEventListener('appinstalled', function () {
    installQuestion = null;
    document.dispatchEvent(new Event('kidventure-installed'));
  });

  if (!isApp) {
    whenReady(addInstallCard);
    return;
  }

  // ----- from here on: only inside the installed app -----
  page.classList.add('is-app');
  var viewport = document.querySelector('meta[name="viewport"]');
  if (viewport) viewport.content += ', viewport-fit=cover, interactive-widget=resizes-content';
  quietInBackground();
  phoneGamesLyingDown();
  keepListsOnTheScreen();
  whenReady(function () {
    var header = document.getElementById('site-header');
    if (!header) return;
    // shared.js draws the header again after a login, a logout or a new profile: then the app parts change too
    new MutationObserver(drawAppParts).observe(header, { childList: true });
    drawAppParts();
  });

  function whenReady(job) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', job);
    else job();
  }

  function addInstallCard() {
    var home = document.getElementById('features');
    if (!home) return;
    home.insertAdjacentHTML('afterend',
      '<section class="home-section install-card-section"><div class="page-container"><div class="install-card">' +
        '<img src="./mobile-app/icon-192.png" alt="" width="84" height="84" />' +
        '<div><h2>Kidventure on your phone or tablet</h2><p>Install it once, then open it like any other app.</p></div>' +
        '<a href="./install-app.html" class="button button-yellow">Get the app</a>' +
      '</div></div></section>');
  }

  var ICONS = {
    home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5.5h4V20"/>',
    world: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.2 3 3.2 15 0 18M12 3c-3.2 3-3.2 15 0 18"/>',
    progress: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8Z"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.6-4 3.7-6 7.5-6s6.9 2 7.5 6"/>'
  };

  function drawAppParts() {
    if (typeof activePageName === 'undefined') return;
    var user = getCurrentUser();
    page.classList.toggle('is-signed-in', !!user);
    page.classList.toggle('is-playing', activePageName === 'adventures' || activePageName === 'world');
    if (page.classList.contains('is-playing')) askBeforeLeaving();
    else drawTabs(user);
    if (activePageName === 'home') drawHello(user);
    // the World can open without internet: keep its files on the device
    if (user && 'serviceWorker' in navigator) navigator.serviceWorker.register('./sw.js').catch(function () {});
  }

  // The bar at the bottom of the screen
  function drawTabs(user) {
    var bar = document.getElementById('app-tabs');
    if (!bar) {
      bar = document.createElement('nav');
      bar.id = 'app-tabs';
      bar.setAttribute('aria-label', 'App');
      document.body.appendChild(bar);
    }
    var tabs = [
      ['home', './index.html', 'Home', 'home'],
      ['world', './kidventure-world.html', 'World', 'world'],
      ['progress', './progress.html', 'My Progress', 'progress'],
      user ? ['profile', './profile.html', 'Profile', 'person'] : ['login', './login.html', getAuthSession() ? 'Pick a child' : 'Log in', 'person']
    ];
    bar.innerHTML = tabs.map(function (tab) {
      var here = tab[0] === activePageName;
      return '<a href="' + tab[1] + '"' + (here ? ' class="is-here" aria-current="page"' : '') + '>' +
        '<span><svg viewBox="0 0 24 24" aria-hidden="true">' + ICONS[tab[3]] + '</svg></span>' + tab[2] + '</a>';
    }).join('');
  }

  // Home page: the app greets the child, the website keeps its welcome text
  function drawHello(user) {
    var banner = document.querySelector('.welcome-banner .page-container');
    if (!banner) return;
    var hello = document.getElementById('app-hello');
    if (!user) { if (hello) hello.remove(); return; }
    if (!hello) {
      hello = document.createElement('div');
      hello.id = 'app-hello';
      banner.appendChild(hello);
    }
    hello.innerHTML = (/^[a-z]+$/.test(user.avatar || '') ? '<img src="./images/avatar-' + user.avatar + '.svg" alt="" width="92" height="92" />' : '') +
      '<div><h1>Hi, ' + makeTextSafe(user.nickname) + '!</h1><p>What do you want to play today?</p></div>';
  }

  // The back button of a phone would throw a child out of a game. In a game the app asks first.
  var asking = false;
  function askBeforeLeaving() {
    if (asking) return;
    asking = true;
    // a browser only counts an extra step after a real tap
    document.addEventListener('click', addStep, { capture: true });
    function addStep(event) {
      if (event.target.closest && event.target.closest('a[href]')) return; // this tap opens another page
      document.removeEventListener('click', addStep, { capture: true });
      history.pushState({ kidventureGame: true }, '');
    }
    window.addEventListener('popstate', function () {
      if (history.state && history.state.kidventureGame) return;
      if (location.hash) return;
      var box = document.createElement('dialog');
      box.className = 'app-leave';
      box.innerHTML = '<h2>Leave this game?</h2><p>What you did in this game may be gone.</p>' +
        '<div><button type="button" class="button button-white" data-leave>Leave</button>' +
        '<button type="button" class="button button-yellow" data-stay autofocus>Keep playing</button></div>';
      document.body.appendChild(box);
      box.addEventListener('close', function () {
        box.remove();
        document.addEventListener('click', addStep, { capture: true });
      });
      box.querySelector('[data-stay]').onclick = function () { box.close(); };
      box.querySelector('[data-leave]').onclick = function () { location.href = './index.html'; };
      box.showModal();
    });
  }

  // Game Inventor: the list of animals opens under its player. For a player at the side it moves back onto the screen
  function keepListsOnTheScreen() {
    if (!/game-inventor/.test(location.pathname)) return;
    document.addEventListener('click', function () {
      requestAnimationFrame(function () {
        var list = document.querySelector('.animal-menu');
        if (!list || list.style.marginLeft) return;
        var place = list.getBoundingClientRect(), wide = document.documentElement.clientWidth;
        var move = place.right > wide - 8 ? wide - 8 - place.right : place.left < 8 ? 8 - place.left : 0;
        if (move) list.style.marginLeft = Math.round(move) + 'px';
      });
    });
  }

  // The jobs of Kidventure World have a layout for upright phones (up to 620 wide): picture on top, work under it.
  // A phone lying down shows the same two parts next to each other (see app.css), so it needs that layout too.
  function phoneGamesLyingDown() {
    var LYING = '(orientation: landscape) and (max-height: 500px)';
    var GAMES = /world\/(jobkit|desk|bakery|florist|teacher|doctor|fashion|architect|robot|music|lab|space)\.css/;
    if (!/kidventure-world/.test(location.pathname)) return;
    var ask = window.matchMedia;
    window.matchMedia = function (question) {
      return ask.call(window, /^\(max-width: ?620px\)$/.test(question) ? question + ', ' + LYING : question);
    };
    whenReady(function () {
      Array.from(document.styleSheets).forEach(function (sheet) {
        if (!GAMES.test(sheet.href || '')) return;
        Array.from(sheet.cssRules).forEach(function (rule) {
          if (!rule.media) return;
          var text = rule.media.mediaText;
          if (text === '(max-width: 620px)') rule.media.mediaText = text + ', ' + LYING;
          else if (/min-width: 621px/.test(text)) rule.media.mediaText = text + ' and (min-height: 501px)';
        });
      });
      var root = document.getElementById('world-root');
      if (!root) return;
      new MutationObserver(fitWork).observe(root, { childList: true, subtree: true });
      window.addEventListener('resize', fitWork);
    });
    var lying = ask.call(window, LYING);
    // the work place of a job never needs scrolling on a phone lying down: it gets a little smaller until it fits
    function fitWork() {
      document.querySelectorAll('.jg-work, .bk-work, .fl-work, .ip').forEach(function (work) {
        var size = 1;
        work.style.zoom = '';
        while (lying.matches && size > 0.56 && work.scrollHeight > work.clientHeight + 1) {
          size -= 0.03;
          work.style.zoom = size;
        }
        // the hand that shows where to press moves along with its button
        var hand = work.querySelector('.sp-hand'), button = hand && work.querySelector('[data-push], [data-turn]');
        if (button && size < 1) {
          var place = button.getBoundingClientRect(), desk = work.firstElementChild.getBoundingClientRect();
          hand.style.left = (place.left - desk.left + place.width / 2) / size + 'px';
          hand.style.top = (place.top - desk.top + place.height * 0.62) / size + 'px';
        }
      });
    }
  }

  // Music and voices stop when the app is not on the screen, and go on when the child comes back
  function quietInBackground() {
    var mixers = [], players = new Set(), paused = [];
    ['AudioContext', 'webkitAudioContext'].forEach(function (name) {
      var Original = window[name];
      if (!Original || Original.isKept) return;
      var Kept = class extends Original { constructor(options) { super(options); mixers.push(this); } };
      Kept.isKept = true;
      window[name] = Kept;
    });
    var play = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () { players.add(this); return play.call(this); };
    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        mixers.forEach(function (mixer) { if (mixer.state === 'running') { mixer.suspend(); paused.push(function () { mixer.resume(); }); } });
        players.forEach(function (player) {
          if (player.paused || player.ended || player.srcObject) return; // the camera picture is not a sound
          player.pause();
          paused.push(function () { play.call(player).catch(function () {}); });
        });
        if (window.speechSynthesis) speechSynthesis.pause();
      } else {
        paused.splice(0).forEach(function (goOn) { goOn(); });
        if (window.speechSynthesis) speechSynthesis.resume();
      }
    });
  }
})();
