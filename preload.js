const { contextBridge } = require("electron");

const startDiscovery = require("./discovery");

contextBridge.exposeInMainWorld(
    "api",
    {
        discover:(callback)=>{
            startDiscovery(callback);
        }
    }
);