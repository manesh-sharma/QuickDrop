const devices = document.getElementById("devices");

window.api.discover((nearby)=>{

    devices.innerHTML="";

    nearby.forEach(device=>{

        const li=document.createElement("li");

        li.textContent=
            `${device.name} (${device.ip})`;

        devices.appendChild(li);

    });

});