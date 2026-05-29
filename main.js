const {
    app,
    BrowserWindow,
    ipcMain,
    dialog
} = require("electron");

const path = require("path");

function createWindow() {

    const win = new BrowserWindow({
        width: 900,
        height: 600,

        webPreferences: {
            preload: path.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: false
}
    });

    win.loadFile(
        "renderer/index.html"
    );
}

app.whenReady().then(createWindow);

ipcMain.handle(
    "select-file",
    async () => {

        const result =
            await dialog.showOpenDialog({

                properties:["openFile"]

            });

        if(result.canceled) return null;

        return result.filePaths[0];
    }
);