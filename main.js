const { app, BrowserWindow, Menu, shell } = require("electron");

app.setAppUserModelId("com.yourname.gamedeals"); // needed for Windows notifications

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    backgroundColor: "#050505",
    title: "Game Deals",
    webPreferences: { contextIsolation: true, nodeIntegration: false }
  });

  Menu.setApplicationMenu(null); // removes the File/Edit menu bar
  win.loadFile("index.html");

  // "View deal" links open in your normal browser, not inside the app
  win.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: "deny" };
  });
}

app.whenReady().then(() => {
  createWindow();
  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});