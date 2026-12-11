const btn = document.getElementById("downloadBtn");
const status = document.getElementById("downloadStatus");

btn.disabled = false;
btn.textContent = "Download SWITCH 1.0 - Beta";

status.textContent =
    "Public Beta. Play Protect review pending. Keep Play Protect enabled.";

btn.onclick = function () {
    window.location.href =
        "https://github.com/hamma315510-collab/switch/releases/download/v1.0.0/app-release.apk";
};

document.getElementById("year").textContent =
    new Date().getFullYear();

const counter = document.createElement("p");
counter.style.color = "#22c55e";
status.after(counter);

fetch("https://api.github.com/repos/hamma315510-collab/switch/releases/tags/v1.0.0")
    .then(response => response.json())
    .then(data => {
        const apk = data.assets.find(
            a => a.name === "app-release.apk"
        );
        counter.textContent =
            apk.download_count + " downloads";
    })
    .catch(() => {
        counter.textContent = "Statistics unavailable";
    });
