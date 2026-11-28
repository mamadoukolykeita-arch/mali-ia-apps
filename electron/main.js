const { app, BrowserWindow, shell, ipcMain, Menu } = require("electron");
const path = require("path");

const ICON = path.join(__dirname, "..", "assets", "icon-512.png");

function createWindow() {
  const win = new BrowserWindow({
    width: 1320,
    height: 860,
    minWidth: 860,
    minHeight: 620,
    title: "Mali IA Suite",
    icon: ICON,
    backgroundColor: "#0c1520",
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: false,
      spellcheck: false,
    },
  });

  win.loadFile(path.join(__dirname, "..", "web", "index.html"));
  win.once("ready-to-show", () => win.show());
}

ipcMain.handle("open-external", (_event, url) => {
  if (/^https:\/\//.test(url)) return shell.openExternal(url);
  return false;
});

ipcMain.on("get-app-info", (event) => {
  event.returnValue = {
    version: app.getVersion(),
    platform: process.platform,
    arch: process.arch,
  };
});

app.whenReady().then(() => {
  Menu.setApplicationMenu(null);
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
