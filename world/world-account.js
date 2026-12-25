// Keeps Kidventure World in the child's own profile (Supabase), so coins and stars follow them to every device.
// Needs one extra column, added once in the Supabase SQL editor:  alter table public.profiles add column if not exists world jsonb;
// worldAccount(user) goes into startWorld(box, ...). user comes from loadAuthContext() in shared.js. No photos, names or voices are in it.
function worldAccount(user) {
  if (!supabaseClient || !user || !user.profileId) return null;
  var id = user.profileId;
  function online() { if (navigator.onLine === false) throw new Error('No internet'); } // the World keeps it on this device and tries again
  function check(result) { if (result.error) throw result.error; return result.data; }
  return {
    child: id,
    load: async function () { online(); return check(await supabaseClient.from('profiles').select('world').eq('id', id).single()).world; },
    save: async function (packet) { online(); check(await supabaseClient.from('profiles').update({ world: packet }).eq('id', id).select('id').single()); }
  };
}

// The same purse on other pages: the town of the loading screen (game-inventor.html) spends the coins earned in Kidventure World.
// It works from what is saved on this device, and looks in the account for anything newer.
function startTownPurse(cloud) {
  if (!cloud) return;
  var PREFIX = 'kidventure-world-' + cloud.child + '-', AT = PREFIX + 'at', timer = 0, synced = false, busy = false, early = 0;
  function get(key) { try { return JSON.parse(localStorage.getItem(key)); } catch (err) { return null; } }
  function put(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (err) {} }
  function keys() { return Object.keys(localStorage).filter(function (k) { return k.indexOf(PREFIX) === 0 && k !== AT; }); }
  function take(n) { var purse = get(PREFIX + 'purse') || { coins: 0, done: [] }; purse.coins = Math.max(0, (Number(purse.coins) || 0) - n); put(PREFIX + 'purse', purse); put(AT, Date.now()); }
  function tell() { if (townPurse.changed) townPurse.changed(); }
  var began = Number(get(AT)) || 0;
  async function look() { // the account has something newer: use that, and take off what was spent while waiting
    var o = await cloud.load(), paid = early; synced = true; early = 0;
    if (!o || !o.parts || !(o.at > began)) return;
    keys().forEach(function (k) { localStorage.removeItem(k); });
    Object.keys(o.parts).forEach(function (k) { put(PREFIX + k, o.parts[k]); });
    put(AT, o.at); if (paid) take(paid); tell();
  }
  async function send() {
    clearTimeout(timer); timer = 0; if (busy) { timer = setTimeout(send, 800); return; } busy = true;
    try {
      if (!synced) await look();
      var o = { at: Number(get(AT)) || 0, parts: {} }; keys().forEach(function (k) { o.parts[k.slice(PREFIX.length)] = get(k); });
      await cloud.save(o);
    } catch (err) { timer = setTimeout(send, 15000); } // no internet: it stays on this device and tries again
    finally { busy = false; }
  }
  window.townPurse = {
    show: true, // the town shows the coins itself, because this page has no purse at the top
    coins: function () { var purse = get(PREFIX + 'purse'); return Math.max(0, (purse && Number(purse.coins)) || 0); },
    spend: function (n) { take(n); if (!synced) early += n; tell(); clearTimeout(timer); timer = setTimeout(send, 800); }
  };
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) { if (timer) send(); return; }
    if (!timer && !busy) { began = Number(get(AT)) || 0; tell(); look().catch(function () {}); }
  });
  look().catch(function () {});
}
