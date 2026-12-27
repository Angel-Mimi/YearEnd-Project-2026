let timer = null;
let studyMinutes = 50;
let minutes = studyMinutes;
let seconds = 0;


function showTime() {
    document.getElementById("timer").textContent = formatTime(minutes, seconds);
}


function formatTime(minutes, seconds) {
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function setButton(label) {
    document.getElementById("pause-btn").textContent = label;
}

function stopTimer() {
    clearInterval(timer);                  
    timer = null;   
}

function updateTimer() {
    if (seconds > 0) {
        seconds--;
    } else {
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
    if (minutes === 0 && seconds === 0) return;   // finished: use Restart
  if (timer === null) {
    timer = setInterval(updateTimer, 1000);
    setButton("Pause");
  } else {
    stopTimer();
    setButton("Resume");
  }
}

function resetTimer() {
    stopTimer();
    minutes = studyMinutes;
    seconds = 0;
    setButton("Start");
    showTime();
}

function chooseTime() {
    const newTime = prompt("New study cycle [mins]:");
    if (newTime === null) return;             // Cancel was pressed
    const value = Number(newTime);
    if (Number.isInteger(value) && value > 0) {
        studyMinutes = value;
        restartTimer();
    } else {
        alert("Please enter a whole number greater than 0.");
    }
}

showTime();
