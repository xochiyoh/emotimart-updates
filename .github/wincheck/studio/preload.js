// The only door between the studio's pages and the computer.
const { contextBridge, ipcRenderer } = require('electron');
const call = async (n, ...a) => { const r = await ipcRenderer.invoke('api', n, a); if (r.error) throw new Error(r.error); return r.v; };
const steps = new Set(); const subs = new Map(); ipcRenderer.on('ev', (e, n, v) => { if (n === 'step') steps.forEach(f => f(v)); else if (n === 'flush') Promise.all((subs.get('flush') || []).map(f => f())).finally(() => ipcRenderer.send('flushed')); else (subs.get(n) || []).forEach(f => f(v)); });
const withSteps = (n, k) => async (...a) => { const on = a[k]; if (on) steps.add(on); try { return await call(n, ...a.slice(0, k)); } finally { steps.delete(on); } };
const api = { version: (process.argv.find(a => a.startsWith('--studio=')) || '--studio=').slice(9) }; for (const n of ['projects', 'save', 'remove', 'snaps', 'snap', 'dropSnap', 'get', 'set', 'base', 'setBase', 'pack', 'play', 'saveFile', 'open', 'target', 'pushHere', 'undoHere', 'feed', 'key', 'setKey', 'exportZip', 'launch', 'tool', 'newBase', 'getBase', 'toolFile', 'file']) api[n] = (...a) => call(n, ...a);
api.pushAll = withSteps('pushAll', 2); api.undoAll = withSteps('undoAll', 1); api.on = (n, f) => { (subs.get(n) || subs.set(n, []).get(n)).push(f); };
contextBridge.exposeInMainWorld('pathosStudio', api);
