p = 'sw.js'
s = open(p, encoding='utf-8').read()

s = s.replace("const VERSION = 'pss-v1.0.7';", "const VERSION = 'pss-v1.1.0';\nconst OFFLINE = 'pss-offline-v1'; // the user's full offline copy: never deleted by an update")

old_activate = """    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k)));
    await self.clients.claim();"""
new_activate = """    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k !== VERSION && k !== OFFLINE).map((k) => caches.delete(k)));
    // If the learner downloaded the whole site, refresh its core files with this
    // version so an update never drops them back to needing the network.
    try {
      if (await caches.has(OFFLINE)) {
        const off = await caches.open(OFFLINE);
        await Promise.all(CORE.map(async (url) => {
          try {
            const res = await fetch(url, { cache: 'reload' });
            if (res && res.ok) await off.put(url, res);
          } catch (e) {}
        }));
      }
    } catch (e) {}
    await self.clients.claim();"""
assert old_activate in s
s = s.replace(old_activate, new_activate)

old_fetch_asset = """  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const hit = await cache.match(req);
    if (hit) {"""
new_fetch_asset = """  e.respondWith((async () => {
    const cache = await caches.open(VERSION);
    let hit = await cache.match(req);
    if (!hit) {
      try {
        const off = await caches.open(OFFLINE);
        hit = await off.match(req);
      } catch (err) {}
    }
    if (hit) {"""
assert old_fetch_asset in s
s = s.replace(old_fetch_asset, new_fetch_asset)

old_nav = """      } catch (err) {
        const cache = await caches.open(VERSION);
        return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error();
      }"""
new_nav = """      } catch (err) {
        const cache = await caches.open(VERSION);
        const shell = (await cache.match('./index.html')) || (await cache.match('./'));
        if (shell) return shell;
        try {
          const off = await caches.open(OFFLINE);
          const offShell = (await off.match('./index.html')) || (await off.match('./'));
          if (offShell) return offShell;
        } catch (e2) {}
        return Response.error();
      }"""
assert old_nav in s
s = s.replace(old_nav, new_nav)

open(p, 'w', encoding='utf-8').write(s)
print('sw.js: offline cache preserved and used')
