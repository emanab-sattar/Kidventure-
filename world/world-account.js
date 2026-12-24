// Keeps Kidventure World in the child's own profile (Supabase), so coins and stars follow them to every device.
// Needs one extra column, added once in the Supabase SQL editor:  alter table public.profiles add column if not exists world jsonb;
// worldAccount(user) goes into startWorld(box, ...). user comes from loadAuthContext() in shared.js. No photos, names or voices are in it.
function worldAccount(user) {
  if (!supabaseClient || !user || !user.profileId) return null;
  var id = user.profileId;
  function check(result) { if (result.error) throw result.error; return result.data; }
  return {
    child: id,
    load: async function () { return check(await supabaseClient.from('profiles').select('world').eq('id', id).single()).world; },
    save: async function (packet) { check(await supabaseClient.from('profiles').update({ world: packet }).eq('id', id).select('id').single()); }
  };
}
