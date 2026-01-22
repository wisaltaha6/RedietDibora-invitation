const tapScreen = document.getElementById("tapScreen");
const invitation = document.getElementById("invitation");
const music = document.getElementById("weddingMusic");

music.loop = true;
music.volume = 1.0;

let audioUnlocked = false;

// Advanced unlock for iOS / Safari / in-app browsers
function unlockAudioContext() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    const ctx = new AudioContext();
    if (ctx.state === "suspended") {
        ctx.resume();
    }
}

// Try playing multiple times after first tap
function tryPlayWithRetries() {
    let attempts = 0;

    function attempt() {
        music.play()
            .then(() => {
                console.log("Music started");
            })
            .catch(() => {
                if (attempts < 5) {
                    attempts++;
                    setTimeout(attempt, 300); // retry silently
                }
            });
    }

    attempt();
}

// Main tap handler
function handleUserGesture() {
    if (audioUnlocked) return;
    audioUnlocked = true;

    unlockAudioContext();
    tryPlayWithRetries();

    tapScreen.classList.add("fade-out");

    setTimeout(() => {
        tapScreen.style.display = "none";
        invitation.classList.remove("hidden");
    }, 1000);

    tapScreen.removeEventListener("click", handleUserGesture);
    tapScreen.removeEventListener("touchstart", handleUserGesture);
}

// Maximum compatibility gestures
tapScreen.addEventListener("touchstart", handleUserGesture, { passive: true });
tapScreen.addEventListener("click", handleUserGesture);



// =======================
// COUNTDOWN
// =======================
const weddingTimestamp = new Date("2026-04-25T17:00:00-04:00").getTime();

setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingTimestamp - now;

    document.getElementById("days").innerText =
        Math.max(0, Math.floor(distance / (1000 * 60 * 60 * 24)));

    document.getElementById("hours").innerText =
        Math.max(0, Math.floor((distance / (1000 * 60 * 60)) % 24));

    document.getElementById("minutes").innerText =
        Math.max(0, Math.floor((distance / (1000 * 60)) % 60));
}, 1000);



// =======================
// SCROLL REVEAL
// =======================
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".fade-scroll").forEach(el => observer.observe(el));
