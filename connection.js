const net = require("net");
const fs = require("fs");
const path = require("path");
const os = require("os");

const PORT = 5000;

function startServer(onMessage) {

    const server =
        net.createServer((socket)=>{

            let fileStream = null;
            let fileName = null;

            socket.on("data",(data)=>{

                // detect metadata packet
                const text =
                    data.toString();

                if(
                    text.startsWith("{") &&
                    text.includes("file-meta")
                ){

                    const meta =
                        JSON.parse(
                            text.trim()
                        );

                    fileName =
                        meta.fileName;

                    const savePath =
                        path.join(
                            os.homedir(),
                            "Downloads",
                            fileName
                        );

                    fileStream =
                        fs.createWriteStream(
                            savePath
                        );

                    console.log(
                        "Receiving file:",
                        fileName
                    );

                    onMessage({
                        type:"receiving",
                        fileName
                    });

                } else {

                    // actual file data
                    if(fileStream){

                        fileStream.write(data);

                    }

                }

            });

            socket.on("end",()=>{

                if(fileStream){

                    fileStream.end();

                    console.log(
                        "File saved successfully"
                    );

                    onMessage({
                        type:"completed",
                        fileName
                    });
                }

            });

        });

    server.listen(PORT,()=>{

        console.log(
            `TCP server on ${PORT}`
        );

    });
}

function connectToDevice(ip,onConnect){

    const socket =
        net.createConnection(
            PORT,
            ip,
            ()=>{

                console.log(
                    "Connected to",
                    ip
                );

                onConnect(socket);

            }
        );

    socket.on("error",(err)=>{

        console.log(
            "Connection error:",
            err.message
        );

    });

    return socket;
}

module.exports = {
    startServer,
    connectToDevice
};