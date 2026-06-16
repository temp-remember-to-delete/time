let totalRounds = 20;
let currentRoundNumber = 1;

let currentPhase = "shortPhase"
let currentIntervalSeconds = 0;

let countdownIntervalHandle = null;

let isPaused = false;

const extendedRestRounds = [4, 9, 15];
const normalRestDuration = 10;
const extendedRestDuration = 25;

function playWarningBeep() {
    const audioContext = new AudioContext();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 400;
    oscillator.start();

    gainNode.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.15
    );
}

function playBeepSound() {
    const audioContext = new AudioContext();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 1000;
    oscillator.start();

    gainNode.gain.exponentialRampToValueAtTime(
        0.0001,
        audioContext.currentTime + 0.25
    );
}

function startIntervalTimer() {
    currentRoundNumber = 1;
    currentPhase = "shortPhase";
    runNextPhase();
}

function pauseIntervalTimer() {
    if (countdownIntervalHandle !== null) {
        clearInterval(countdownIntervalHandle);
        countdownIntervalHandle = null;
        isPaused = true;
    }
}

function resumeIntervalTimer() {
    if (isPaused) {
        isPaused = false;
        runCountdownTick();
    }
}

function runNextPhase() {
    if (currentRoundNumber > totalRounds) {
        document.getElementById("display").innerHTML = "Done!";
        playBeepSound();
        return;
    }

    if (currentPhase === "shortPhase") {
        currentIntervalSeconds = 
            extendedRestRounds.includes(currentRoundNumber)
                ? extendedRestDuration
                : normalRestDuration;
    } else {
        currentIntervalSeconds = 50;
    }

    updateDisplay();
    runCountdownTick(); 
}

function runCountdownTick() {
    countdownIntervalHandle = setInterval(() => {
        if (isPaused) return;

        currentIntervalSeconds--;
        updateDisplay();

        if (currentIntervalSeconds === 3 || currentIntervalSeconds === 2 || currentIntervalSeconds === 1) {
            playWarningBeep();
        }

        if (currentIntervalSeconds <= 0) {
            clearInterval(countdownIntervalHandle);
            playBeepSound();

            if (currentPhase === "shortPhase") {
                currentPhase = "longPhase";
                runNextPhase();
            } else {
                currentPhase = "shortPhase";
                currentRoundNumber++;
                runNextPhase();
            }
        }
    }, 1000);
}

function updateDisplay() {
    const phaseLabel =
        currentPhase === "shortPhase"
            ? "10-second phase"
            : "50-second phase";

    document.getElementById("display").innerHTML = 
        `Round ${currentRoundNumber}/${totalRounds} - ${phaseLabel}: ${currentIntervalSeconds}s`;
}

function enterFullscreen() {
    const element = document.documentElement;

    if (element.requestFullscreen) {
        element.requestFullscreen();
    } else {
        element.webkitRequestFullscreen();
    }
}