const confirmE = document.getElementById("confirm");
const clock = document.getElementById("clock");
const timer = document.getElementById("timer");
const choir = new Audio("assets/ambatakum-choir.mp3");

const tDate = new Date();
let animPlaying = false;
let animPlayed = false;

tDate.setHours(21, 30, 0);

function confirmClick() {
    confirmE.remove();

    updateTime();
    setTimeout(() => {
        setInterval(updateTime, 1000)
    }, 1000 - new Date().getMilliseconds())
}

function ninethirty() {
    animPlaying = true

    choir.pause();
    choir.currentTime = 0;
    clock.style.animation = document.body.style.animation = 'none';
    clock.offsetHeight; /* trigger reflow */
    clock.style.animation = document.body.style.animation = null; 

    clock.style.animation = "ninethirty-clock 15s ease .9s";
    document.body.style.animation = "ninethirty-body 15s ease .9s";
    choir.play();

    setTimeout(() => {
        timer.textContent = "Miggy will now sleep."
    }, 900)
    setTimeout(() => {
        animPlaying = false;
    }, 15000)
}

function updateTime() {
    const now = new Date();
    clock.textContent = now
        .toLocaleString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
        .replace(/AM|PM/, '');

    let s = tDate.getTime() - now.getTime();
    if ((s <= 0) && (s > -60000) && (!animPlayed)) {
        ninethirty();
        animPlayed = true;
    }
    if (s < -60000) {
        animPlayed = false
        s += 24 * 60 * 60 * 1000; // Add 24 hours in milliseconds
    }

    if (!animPlaying) timer.textContent = `${Math.floor(s / 1000)} seconds left till it hits.`;
}