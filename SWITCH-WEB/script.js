// SWITCH official website

const release = {
    available: false,
    version: "1.0",
    file: "SWITCH.apk"
};

const downloadBtn = document.getElementById("downloadBtn");
const downloadStatus = document.getElementById("downloadStatus");

document.getElementById("year").textContent =
    new Date().getFullYear();

if (release.available) {
    downloadBtn.textContent =
        "Download SWITCH " + release.version;

    downloadStatus.textContent =
        "Android APK — Official release";
}

downloadBtn.addEventListener("click", () => {

    if (!release.available) {

        downloadStatus.textContent =
            "SWITCH is currently undergoing final release checks.";

        return;
    }

    const link = document.createElement("a");

    link.href = release.file;
    link.download = "SWITCH.apk";

    document.body.appendChild(link);
    link.click();
    link.remove();

});

// FAQ

const questions = document.querySelectorAll("#faq details");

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