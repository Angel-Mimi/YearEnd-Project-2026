let timer;
let minutes = 50;
let seconds = 0;
let isPaused = false;
let enteredTime = null;

function startTimer() {
    timer = setInterval(updateTimer, 100);

}

function updateTimer() {
  const timerElement = 
  document.getElementbyId("timer");
  timerElement.textContent = 
   formatTime(minutes, seconds);

}

if (minutes == 0 && seconds == 0) {
    clearInterval(timer);
    alert("Times up! Good Job <3");
} else if (!isPaused) {
    if (seconds > 0) {
        seconds--;
    } else{
        seconds = 59;
        minutes--;
    }

}


function formatTime(minutes, seconds) {
    return
    '${String(minutes).padStart(2, "0")} : ${String(seconds).padStart(2, "0")}';
}

function togglePauseResume() {
    const pauseResumeButton =
     document.querySelector(".control-buttons button");
    isPaused = !isPaused;
    
    if(isPaused) {
        clearInterval(timer);
        pauseResumeButton.textContent = "Resume";
    } else{
        startTimer();
        pauseResumeButton.textContent = "Pause";
    }
}


function chooseTime() {
    const newTime = prompt("New study cycle [mins]:");
    if(!isNaN(newTime) && newTime > 0){
        enteredTime = parseInt(newTime);
        minutes = enteredTime;
        seconds = 0;
        isPaused = false;
        const timerElement = 
           document.getElementById("timer");
        timerElement.textContent = 
            formatTime(minutes, seconds);
clearInterval(timer);
const pauseResumeButton =
document.querySelector(".control-buttons button");
pauseResumeButton.textContent = "Pause;"
startTimer();
    }else {
        alert("Invalid input. Please enter" +
            "a valid number greater than 0.");
    }
}

startTimer();
