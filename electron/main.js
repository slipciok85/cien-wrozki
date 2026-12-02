// Heist Fever (c) 2026 slipciok85. All rights reserved. Unauthorized copying, modification or redistribution is prohibited.
// Heist Fever — desktop build (Electron): Windows (.exe) and Linux (AppImage, e.g. Bazzite/SteamOS)
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

// Steam Game Mode (Bazzite, SteamOS, Steam Deck) or the --fullscreen flag: start fullscreen
const env = process.env;
const steamGameMode = env.SteamDeck === '1' || env.SteamGamepadUI === '1' || env.SteamTenfoot === '1' || env.SteamOS === '1' || (env.XDG_CURRENT_DESKTOP || '').toLowerCase() === 'gamescope';
const startFullscreen = steamGameMode || process.argv.includes('--fullscreen');

// Keep saves in one place no matter how the package is named ("Heist Fever" folder)
app.setName('Heist Fever');
app.setPath('userData', path.join(app.getPath('appData'), 'Heist Fever'));

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
// Wayland (default on Bazzite/KDE): native window when available
if (process.platform === 'linux') app.commandLine.appendSwitch('ozone-platform-hint', 'auto');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 800, minHeight: 450,
    fullscreen: startFullscreen,
    backgroundColor: '#000000', title: 'Heist Fever', autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, backgroundThrottling: false }
  });
  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, 'index.html'));
  win.webContents.on('before-input-event', (e, input) => {
    if (input.type === 'keyDown' && input.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
