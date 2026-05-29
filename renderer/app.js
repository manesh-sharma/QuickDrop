const devices = document.getElementById("devices");

const status = document.getElementById("status");

const pickFile = document.getElementById("pickFile");

let selectedFile = null;

pickFile.onclick = async ()=>{

    console.log("Button clicked");

    selectedFile =
        await window.api.chooseFile();

    if(selectedFile){

        status.textContent =
            `Selected:
             ${selectedFile}`;
    }
};

window.api.startServer(
    (message)=>{

        if(
            message.type==="receiving"
        ){

            status.textContent =
                `Receiving:
                 ${message.fileName}`;
        }

        if(
            message.type==="completed"
        ){

            status.textContent =
                `Saved:
                 ${message.fileName}`;
        }

    }
);

window.api.discover((nearby)=>{

    devices.innerHTML="";

    nearby.forEach(device=>{

        const li =
            document.createElement("li");

        li.textContent =
            `${device.name}
             (${device.ip})`;

        li.style.cursor =
            "pointer";

        li.onclick = ()=>{

            if(!selectedFile){

                status.textContent =
                    "Select a file first";

                return;
            }

            status.textContent =
                `Sending to
                 ${device.name}`;

            window.api.connect(
                device.ip,
                selectedFile
            );
        };

        devices.appendChild(li);

    });

});