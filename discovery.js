const dgram = require("dgram");
const os = require("os");

const socket = dgram.createSocket("udp4");

const PORT = 41234;

let devices = {};

function getPCName() {
    return os.hostname();
}


function startDiscovery(callback){

    socket.bind(PORT, () => {

        socket.setBroadcast(true);

        console.log("Discovery started...");
    });

    socket.on("message", (msg, remote) => {

        const data = JSON.parse(msg.toString());

        // Ignore yourself
        if(remote.address === getLocalIP()) return;

        devices[remote.address] = {
            name:data.name,
            ip:remote.address
        };

        callback(Object.values(devices));
    });

    setInterval(()=>{

        const data = JSON.stringify({
            name:getPCName()
        });

        socket.send(
            data,
            0,
            data.length,
            PORT,
            "255.255.255.255"
        );

    },2000);
}

function getLocalIP(){

    const nets = os.networkInterfaces();

    for(let name in nets){

        for(let net of nets[name]){

            if(
                net.family==="IPv4" &&
                !net.internal
            ){
                return net.address;
            }
        }
    }
}

module.exports = startDiscovery;