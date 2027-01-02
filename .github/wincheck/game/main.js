const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');
const { serveGame, startUpdater } = require('./updater');
app.setName('Emotimart'); // internal name only: keeps the saves folder where earlier builds put it
function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 420, minHeight: 600,
    backgroundColor: '#101827', title: 'Pathos', autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false, autoplayPolicy: 'no-user-gesture-required' }
  });
  Menu.setApplicationMenu(null);
  win.loadURL('app://game/index.html');
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('will-navigate', (e, url) => { if (!url.startsWith('app://')) e.preventDefault(); });
  startUpdater(win);
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') win.setFullScreen(!win.isFullScreen());
    if (i.type === 'keyDown' && i.key === 'Escape' && win.isFullScreen()) win.setFullScreen(false);
  });
}
app.whenReady().then(() => { serveGame(); createWindow(); app.on('activate', () => BrowserWindow.getAllWindows().length || createWindow()); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
