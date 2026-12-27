let timer = null;
let studyMinutes = 50;
let minutes = studyMinutes;
let seconds = 0;

function showTime() {
    document.getElementById("timer").textContent = formatTime(minutes, seconds);
}

function formatTime(mins, secs) {
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function setButton(label) {
    document.getElementById("pause-btn").textContent = label;
}

function stopTimer() {
    clearInterval(timer);
    timer = null;
}

function updateTimer() {
    if (minutes === 0 && seconds === 0) {
        stopTimer();
        return;
    }

    if (seconds > 0) {
        seconds--;
    } else if (minutes > 0) {
        seconds = 59;
        minutes--;
    }

    showTime();

    if (minutes === 0 && seconds === 0) {
        stopTimer();
        setButton("Start");
        alert("Times up! Good Job <3");
    }
}

function togglePauseResume() {
    if (minutes === 0 && seconds === 0) return; // finished: use Restart
    if (timer === null) {
        timer = setInterval(updateTimer, 1000);
        setButton("Pause");
    } else {
        stopTimer();
        setButton("Resume");
    }
}

function restartTimer() {
    stopTimer();
    minutes = studyMinutes;
    seconds = 0;
    setButton("Start");
    showTime();
}

function chooseTime() {
    const newTime = prompt("New study cycle [mins]:");
    if (newTime === null) return; // Cancel was pressed
    const value = Number(newTime.trim());
    if (Number.isInteger(value) && value > 0) {
        studyMinutes = value;
        restartTimer();
    } else {
        alert("Please enter a whole number greater than 0.");
    }
}

showTime();
