const targetDate = new Date("2026-08-04T19:00:00");

// Countdown aktualisieren
function updateCountdown() {

    const now = new Date();
    const diff = targetDate - now;

    if (diff <= 0) {
        document.querySelector(".card").innerHTML =
            "<h1>?? Der groﬂe Tag ist da! ??</h1>";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

    // Fortschrittsbalken
   // Startdatum = heute (29.07.2026)
const startDate = new Date("2026-07-29T00:00:00");

const total = targetDate.getTime() - startDate.getTime();
const passed = now.getTime() - startDate.getTime();

let percent = (passed / total) * 100;

// Auf 0ñ100 % begrenzen
percent = Math.min(Math.max(percent, 0), 100);

document.getElementById("progress-bar").style.width = percent + "%";
}

setInterval(updateCountdown, 1000);
updateCountdown();


// Musik
const player = document.getElementById("player");
const musicButton = document.getElementById("musicButton");

musicButton.onclick = function () {

    if (player.paused) {

        player.play();
        musicButton.innerHTML = "?? Musik pausieren";

    } else {

        player.pause();
        musicButton.innerHTML = "?? Musik starten";

    }

};


// Teilen
document.getElementById("shareButton").onclick = async () => {

    if (navigator.share) {

        await navigator.share({

            title: "Christian ?? Natalie",

            text: "Unser Countdown ??",

            url: window.location.href

        });

    } else {

        alert("Teilen wird von diesem Browser nicht unterst¸tzt.");

    }

};


// Schwebende Herzen

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="??";

    heart.style.left=Math.random()*100+"vw";

    heart.style.animationDuration=
        (5+Math.random()*5)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },10000);

}

setInterval(createHeart,800);

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("service-worker.js");
    });
}