const apkUrl =
    "https://github.com/hamma315510-collab/switch/releases/download/v1.0.0/app-release.apk";

const apiUrl =
    "https://api.github.com/repos/hamma315510-collab/switch/releases/tags/v1.0.0";

const btn = document.getElementById("downloadBtn");
const status = document.getElementById("downloadStatus");

document.getElementById("year").textContent =
    new Date().getFullYear();

btn.disabled = false;
btn.textContent = "Download SWITCH 1.0 - Beta";

status.textContent =
    "Public Beta. Play Protect review pending. Keep Play Protect enabled.";

btn.addEventListener("click", () => {
    window.location.href = apkUrl;
});

const counter = document.createElement("p");

counter.style.color = "#22c55e";
counter.style.fontWeight = "bold";
counter.style.marginTop = "20px";
counter.textContent = "Loading statistics...";

status.after(counter);

async function loadDownloads() {
    try {
        const response = await fetch(apiUrl);

        if (!response.ok) {
            throw new Error("API unavailable");
        }

        const data = await response.json();

        const apk = data.assets.find(
            asset => asset.name === "app-release.apk"
        );

        if (!apk) {
            throw new Error("APK unavailable");
        }

        counter.textContent =
            apk.download_count.toLocaleString() + " downloads";

    } catch (error) {
        counter.textContent =
            "Statistics temporarily unavailable";
    }
}

loadDownloads();