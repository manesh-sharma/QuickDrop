const net = require("net");
const fs = require("fs");
const path = require("path");

const PORT = 5000;

let clients = [];

function startServer(onMessage) {

    const server = net.createServer((socket) => {

        console.log(
            "New device connected:",
            socket.remoteAddress
        );

        clients.push(socket);

        socket.on("data", (data) => {

            try {

                const message =
                    JSON.parse(data.toString());

                onMessage(message, socket);

            } catch (err) {

                console.log(
                    "Invalid message received"
                );

            }

        });

        socket.on("close", () => {

            console.log("Connection closed");

            clients = clients.filter(
                client => client !== socket
            );

        });

    });

    server.listen(PORT, () => {

        console.log(
            `TCP server running on ${PORT}`
        );

    });
}

function connectToDevice(ip, onConnect) {

    const socket = net.createConnection(
        PORT,
        ip,
        () => {

            console.log(
                "Connected to",
                ip
            );

            onConnect(socket);

        }
    );

    socket.on("error", (err) => {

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