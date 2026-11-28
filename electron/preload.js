const { contextBridge, ipcRenderer } = require("electron");

const info = ipcRenderer.sendSync("get-app-info");

contextBridge.exposeInMainWorld("desktop", {
  openExternal: (url) => ipcRenderer.invoke("open-external", url),
  platform: info.platform,
  arch: info.arch,
  version: info.version,
});
