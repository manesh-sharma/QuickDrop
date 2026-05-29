const {
    contextBridge,
    ipcRenderer
} = require("electron");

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

        connect:(ip, filePath)=>{

            connectToDevice(
                ip,
                (socket)=>{

                    const fs =
                        require("fs");

                    const path =
                        require("path");

                    const stats =
                        fs.statSync(filePath);

                    // send metadata first
                    socket.write(
                        JSON.stringify({

                            type:"file-meta",

                            fileName:
                                path.basename(
                                    filePath
                                ),

                            fileSize:
                                stats.size

                        }) + "\n"
                    );

                    // small delay before streaming
                    setTimeout(()=>{

                        const stream =
                            fs.createReadStream(
                                filePath
                            );

                        stream.pipe(socket);

                    },500);

                }
            );

        },

        chooseFile:()=>{

            return ipcRenderer.invoke(
                "select-file"
            );

        }

    }
);