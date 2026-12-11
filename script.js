const release = {
    version: "1.0",
    api: "https://api.github.com/repos/hamma315510-collab/switch/releases/tags/v1.0.0"
};

const downloadBtn = document.getElementById("downloadBtn");
const downloadStatus = document.getElementById("downloadStatus");

let apkUrl = null;

document.getElementById("year").textContent =
    new Date().getFullYear();

const counter = document.createElement("p");

counter.style.marginTop = "20px";
counter.style.color = "#22c55e";
counter.style.fontWeight = "bold";
counter.style.fontSize = "18px";

counter.textContent = "Loading statistics...";

downloadStatus.after(counter);

async function loadRelease() {

    downloadBtn.disabled = true;

    try {

        const response = await fetch(release.api);

        if (!response.ok) {
            throw new Error("Release unavailable");
        }

        const data = await response.json();

        const apk = data.assets.find(
           asset => asset.name === "app-release.apk"
        );

        if (!apk) {
            throw new Error("APK unavailable");
        }

        apkUrl = apk.browser_download_url;

        downloadBtn.disabled = false;

        downloadBtn.textContent =
            "Download SWITCH 1.0 — Beta";

        downloadStatus.textContent =
            "Public Beta. Play Protect may display a security warning. Google review is pending. Keep Play Protect enabled.";

        counter.textContent =
            apk.download_count.toLocaleString() +
            " downloads";

    } catch (error) {

        downloadBtn.disabled = true;

        downloadBtn.textContent =
            "Download unavailable";

        downloadStatus.textContent =
            "Release temporarily unavailable.";

        counter.textContent =
            "Statistics unavailable";
    }
}

downloadBtn.addEventListener("click", () => {

    if (apkUrl) {
        window.location.href = apkUrl;
    }

});

loadRelease();

const questions =
    document.querySelectorAll("#faq details");

questions.forEach(question => {

    question.addEventListener("toggle", () => {

        if (question.open) {

            questions.forEach(other => {

                if (other !== question) {
                    other.open = false;
                }

            });

        }

    });

});