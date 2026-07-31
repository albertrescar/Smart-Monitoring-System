// ======================================
// IMPORT FIREBASE
// ======================================

import { db, ref, onValue } from "./firebase.js";


// ======================================
// HTML ELEMENTS
// ======================================

// Bin Levels
const bioLevel = document.getElementById("bioLevel");
const nonBioLevel = document.getElementById("nonBioLevel");
const metalLevel = document.getElementById("metalLevel");

// Progress Bars
const bioBar = document.getElementById("bioBar");
const nonBioBar = document.getElementById("nonBioBar");
const metalBar = document.getElementById("metalBar");

// Sensors
const wasteType = document.getElementById("wasteType");
const weight = document.getElementById("weight");
const moisture = document.getElementById("moisture");
const metalDetected = document.getElementById("metalDetected");

// Device
const battery = document.getElementById("battery");
const cameraStatus = document.getElementById("cameraStatus");

// Last Update
const lastUpdate = document.getElementById("lastUpdate");
 
const notification =
document.getElementById("notification");

const notificationText =
document.getElementById("notificationText");
// ======================================
// COLOR OF PROGRESS BAR
// ======================================

function getColor(level){

    if(level < 50)
        return "#22c55e"; // Green

    if(level < 80)
        return "#facc15"; // Yellow

    return "#ef4444"; // Red
}


// ======================================
// UPDATE PROGRESS BAR
// ======================================

function updateProgress(bar, label, value){

    bar.style.width = value + "%";

    bar.style.background = getColor(value);

    label.innerHTML = value + "%";

}
 function showNotification(message){

    notificationText.innerHTML=message;

    notification.classList.add("show");

    setTimeout(()=>{

        notification.classList.remove("show");

    },4000);

}

// ======================================
// REALTIME LISTENER
// ======================================

const rootRef = ref(db, "/");

onValue(rootRef, (snapshot)=>{

    if(!snapshot.exists()){

        console.log("No Data");

        return;
document.querySelectorAll(".card").forEach(card=>{

    card.animate([

        {

            transform:"scale(1)"

        },

        {

            transform:"scale(1.02)"

        },

        {

            transform:"scale(1)"

        }

    ],{

        duration:500

    });

});
    }

    const data = snapshot.val();


    // ===================================
    // BIN LEVEL
    // ===================================

    const bio = data.TrashBin?.Biodegradable ?? 0;

    const nonbio = data.TrashBin?.NonBiodegradable ?? 0;

    const metal = data.TrashBin?.Metal ?? 0;


    updateProgress(bioBar,bioLevel,bio);

    updateProgress(nonBioBar,nonBioLevel,nonbio);

    updateProgress(metalBar,metalLevel,metal);
   
    if(bio>=90){

    bioLevel.className="full";

    showNotification("Biodegradable Bin is FULL");

}
else{

    bioLevel.className="normal";

}

if(nonbio>=90){

    nonBioLevel.className="full";

    showNotification("Non-Biodegradable Bin is FULL");

}
else{

    nonBioLevel.className="normal";

}

if(metal>=90){

    metalLevel.className="full";

    showNotification("Metal Bin is FULL");

}
else{

    metalLevel.className="normal";

}
    // ===================================
    // SENSOR DATA
    // ===================================

    wasteType.innerHTML =
data.Sensors?.WasteType ?? "NONE";

weight.innerHTML =
(data.Sensors?.Weight ?? 0) + " g";

switch(wasteType.innerHTML){

    case "BIODEGRADABLE":
        wasteType.style.color="#22c55e";
        break;

    case "NON-BIODEGRADABLE":
        wasteType.style.color="#facc15";
        break;

    case "METAL":
        wasteType.style.color="#38bdf8";
        break;

    default:
        wasteType.style.color="white";
}


        (data.Sensors?.Weight ?? 0) + " g";

    moisture.innerHTML =
        data.Sensors?.Moisture ?? 0;

    metalDetected.innerHTML =
        (data.Sensors?.MetalDetected)
        ? "YES"
        : "NO";


    // ===================================
    // DEVICE
    // ===================================

    battery.innerHTML =
        (data.Device?.Battery ?? 0) + "%";
 if(bat<=20){

    battery.classList.add("flash");

    showNotification("Battery is LOW");

}
else{

    battery.classList.remove("flash");

}
    cameraStatus.innerHTML =
        data.Camera?.Status ?? "OFFLINE";
if(cameraStatus.innerHTML!="ONLINE"){

    showNotification("Camera Offline");

}

    // ===================================
    // LAST UPDATE
    // ===================================

    lastUpdate.innerHTML =
        new Date().toLocaleString();


    // ===================================
    // STATUS COLORS
    // ===================================

    if(cameraStatus.innerHTML==="ONLINE"){

        cameraStatus.style.color="#22c55e";

    }else{

        cameraStatus.style.color="#ef4444";

    }


    let bat =
        data.Device?.Battery ?? 0;

    if(bat>=70){

        battery.style.color="#22c55e";

    }
    else if(bat>=30){

        battery.style.color="#facc15";

    }
    else{

        battery.style.color="#ef4444";

    }


    // ===================================
    // LOG
    // ===================================

    console.log(data);

});