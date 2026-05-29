const { contextBridge } = require("electron");

const startDiscovery =
    require("./discovery");

const {
    startServer,
    connectToDevice
} = require("./connection");

contextBridge.exposeInMainWorld(
    "api",
    {

        discover:(callback)=>{
            startDiscovery(callback);
        },

        startServer:(callback)=>{
            startServer(callback);
        },

        connect:(ip)=>{

            connectToDevice(
                ip,
                (socket)=>{

                    const message = {
                        type:"connection-request",
                        text:"Hello from QuickDrop"
                    };

                    socket.write(
                        JSON.stringify(message)
                    );

                }
            );

        }

    }
);