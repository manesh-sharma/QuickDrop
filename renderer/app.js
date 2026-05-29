const devices = document.getElementById("devices");

const status = document.getElementById("status");

window.api.startServer(
    (message, socket) => {

        console.log(
            "Received:",
            message
        );

        if (
            message.type ===
            "connection-request"
        ) {

            status.textContent =
                "Incoming connection request";

            socket.write(
                JSON.stringify({
                    type:"accepted",
                    text:"Connection accepted"
                })
            );
        }

    }
);

window.api.discover((nearby)=>{

    devices.innerHTML="";

    nearby.forEach(device=>{

        const li =
            document.createElement("li");

        li.textContent =
            `${device.name} (${device.ip})`;

        li.style.cursor = "pointer";

        li.onclick = ()=>{

            status.textContent =
                `Connecting to ${device.name}...`;

            window.api.connect(
                device.ip
            );

        };

        devices.appendChild(li);

    });

});