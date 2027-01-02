// Live updates for the installed app.
// The game is served through app://game/ instead of file://. Every file is looked up first in the
// downloaded-updates folder (userData/live) and then in the copy that shipped with the app, so an
// update only has to contain the files that changed.
// On launch (and every 2 hours) the app reads update.json from UPDATE_FEED. If the version there is
// newer, it downloads the listed files, checks each one's SHA-256, swaps them in, and offers to reload.
const { app, dialog, protocol, net } = require('electron');
const fs = require('fs'), path = require('path'), crypto = require('crypto'), { pathToFileURL } = require('url');
const CFG = (() => { try { return require('./update-config.json'); } catch (e) { return {}; } })();
const LIVE = () => path.join(app.getPath('userData'), 'live');
const STAGE = () => path.join(app.getPath('userData'), 'live-staging');
const BUNDLED = path.join(__dirname, 'game');
protocol.registerSchemesAsPrivileged([{ scheme: 'app', privileges: { standard: true, secure: true, supportFetchAPI: true, stream: true } }]);
const newer = (a, b) => { const x = String(a).split('.').map(Number), y = String(b).split('.').map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); } return false; };
function liveVersion() { try { return JSON.parse(fs.readFileSync(path.join(LIVE(), 'version.json'), 'utf8')).version; } catch (e) { return null; } }
function currentVersion() { const l = liveVersion(); const b = CFG.bundledVersion || app.getVersion(); return l && newer(l, b) ? l : b; }
function serveGame() {
  protocol.handle('app', req => {
    const u = new URL(req.url); let rel = decodeURIComponent(u.pathname).replace(/^\/+/, '') || 'index.html';
    if (rel.includes('..')) return new Response('no', { status: 403 });
    const useLive = liveVersion() && newer(liveVersion(), CFG.bundledVersion || app.getVersion()) || liveVersion() === (CFG.bundledVersion || app.getVersion());
    const live = path.join(LIVE(), rel), base = path.join(BUNDLED, rel);
    const file = useLive && fs.existsSync(live) ? live : base;
    return net.fetch(pathToFileURL(file).toString());
  });
}
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
async function download(url, dest) { const r = await net.fetch(url, { cache: 'no-store' }); if (!r.ok) throw new Error(url + ' ' + r.status); fs.mkdirSync(path.dirname(dest), { recursive: true }); fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer())); }
let busy = false, offered = null;
async function check(win) {
  if (busy || !CFG.feed) return; busy = true;
  try {
    const r = await net.fetch(CFG.feed + (CFG.feed.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache: 'no-store' }); if (!r.ok) return;
    const man = await r.json(); if (!man.version || !newer(man.version, currentVersion()) || offered === man.version) return;
    const base = man.base || CFG.feed.replace(/[^/]*$/, '');
    fs.rmSync(STAGE(), { recursive: true, force: true });
    for (const f of man.files || []) {
      if (f.path.includes('..')) throw new Error('bad path');
      const dest = path.join(STAGE(), f.path);
      const have = [path.join(LIVE(), f.path), path.join(BUNDLED, f.path)].find(p => fs.existsSync(p));
      if (have && f.sha256 && sha(have) === f.sha256) continue;   // already have this exact file
      await download(f.url || base + f.path, dest);
      if (f.sha256 && sha(dest) !== f.sha256) throw new Error('checksum mismatch: ' + f.path);
    }
    // keep files from the previous update that this one didn't touch
    if (fs.existsSync(LIVE())) fs.cpSync(LIVE(), STAGE(), { recursive: true, force: false, errorOnExist: false });
    fs.writeFileSync(path.join(STAGE(), 'version.json'), JSON.stringify({ version: man.version, notes: man.notes || '' }));
    fs.rmSync(LIVE(), { recursive: true, force: true }); fs.renameSync(STAGE(), LIVE());
    offered = man.version;
    const d = await dialog.showMessageBox(win, { type: 'info', buttons: ['Reload now', 'Later'], defaultId: 0, cancelId: 1, title: 'Pathos update',
      message: `Version ${man.version} is ready.`, detail: (man.notes ? man.notes + '\n\n' : '') + 'Reload to play it now, or it loads next time you open the game. Your saves are kept.' });
    if (d.response === 0 && !win.isDestroyed()) win.reload();
  } catch (e) { fs.rmSync(STAGE(), { recursive: true, force: true }); }
  finally { busy = false; }
}
function startUpdater(win) { setTimeout(() => check(win), 3000); setInterval(() => check(win), 2 * 60 * 60 * 1000); }
module.exports = { serveGame, startUpdater, currentVersion };
