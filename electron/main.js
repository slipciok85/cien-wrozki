// Cień Wróżki — uruchamianie jako program (Electron): Windows (.exe) i Linux (AppImage, np. Bazzite/SteamOS)
const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

// Tryb gry Steam (Bazzite, SteamOS, Steam Deck) lub flaga --fullscreen: od razu pełny ekran
const env = process.env;
const steamGameMode = env.SteamDeck === '1' || env.SteamGamepadUI === '1' || env.SteamTenfoot === '1' || env.SteamOS === '1' || (env.XDG_CURRENT_DESKTOP || '').toLowerCase() === 'gamescope';
const startFullscreen = steamGameMode || process.argv.includes('--fullscreen');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
// Wayland (domyślny w Bazzite/KDE): natywne okno, gdy jest dostępne
if (process.platform === 'linux') app.commandLine.appendSwitch('ozone-platform-hint', 'auto');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280, height: 800, minWidth: 800, minHeight: 450,
    fullscreen: startFullscreen,
    backgroundColor: '#000000', title: 'Cień Wróżki', autoHideMenuBar: true,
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
