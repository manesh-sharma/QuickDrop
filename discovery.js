const dgram = require("dgram");
const os = require("os");

const socket = dgram.createSocket("udp4");

const PORT = 41234;

let devices = {};
let started = false;

function getPCName() {
    return os.hostname();
}

function getLocalIP() {

    const nets = os.networkInterfaces();

    for (let name in nets) {

        for (let net of nets[name]) {

            if (
                net.family === "IPv4" &&
                !net.internal
            ) {
                return net.address;
            }
        }
    }
}

function removeInactiveDevices(callback) {

    const now = Date.now();

    for (let ip in devices) {

        const device = devices[ip];

        // remove devices inactive for 5 seconds
        if (now - device.lastSeen > 5000) {
            delete devices[ip];
        }
    }

    callback(Object.values(devices));
}

function startDiscovery(callback) {

    // prevent multiple initializations
    if (started) return;

    started = true;

    socket.bind(PORT, () => {

        socket.setBroadcast(true);

        console.log("Discovery started...");
    });

    socket.on("message", (msg, remote) => {

        try {

            const data = JSON.parse(msg.toString());

            // ignore your own broadcasts
            if (remote.address === getLocalIP()) return;

            devices[remote.address] = {
                name: data.name,
                ip: remote.address,
                lastSeen: Date.now()
            };

            callback(Object.values(devices));

        } catch (err) {

            console.log("Invalid discovery packet");

        }

    });

    // broadcast your presence every 2 sec
    setInterval(() => {

        const data = JSON.stringify({
            name: getPCName()
        });

        socket.send(
            data,
            0,
            data.length,
            PORT,
            "255.255.255.255"
        );

    }, 2000);

    // cleanup inactive devices
    setInterval(() => {

        removeInactiveDevices(callback);

    }, 3000);
}

module.exports = startDiscovery;