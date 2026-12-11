const apkUrl =
    "https://github.com/hamma315510-collab/switch/releases/download/v1.0.1/app-release.apk";

const apiUrl =
    "https://api.github.com/repos/hamma315510-collab/switch/releases/tags/v1.0.1";

const btn = document.getElementById("downloadBtn");
const status = document.getElementById("downloadStatus");

document.getElementById("year").textContent =
    new Date().getFullYear();

btn.disabled = false;
btn.textContent = "Download SWITCH 1.0.1";

status.textContent =
    "Public Beta 1.0.1. Play Protect review pending. Keep Play Protect enabled.";

btn.onclick = function () {
    window.location.href = apkUrl;
};

const counter = document.createElement("p");

counter.style.color = "#22c55e";
counter.style.fontWeight = "bold";
counter.style.marginTop = "20px";
counter.textContent = "Loading statistics...";

status.after(counter);

fetch(apiUrl)
    .then(response => {
        if (!response.ok) {
            throw new Error("API unavailable");
        }
        return response.json();
    })
    .then(data => {
        const apk = data.assets.find(
            a => a.name === "app-release.apk"
        );

        counter.textContent =
            apk.download_count.toLocaleString() + " downloads";
    })
    .catch(() => {
        counter.textContent = "Statistics unavailable";
    });
