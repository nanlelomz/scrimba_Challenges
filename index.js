let homeScore = 0
let guestScore = 0

let homeEl = document.getElementById("home-score")
let guestEl = document.getElementById("guest-score")
let homeBox = document.getElementById("home-box")
let guestBox = document.getElementById("guest-box")

// ------------------- SCORE FUNCTIONS -------------------

function addHome(points) {
    homeScore += points
    updateScore(homeEl, homeScore)
    highlightLeader()
}

function addGuest(points) {
    guestScore += points
    updateScore(guestEl, guestScore)
    highlightLeader()
}

function updateScore(element, score) {
    element.textContent = score

    // Pop animation
    element.classList.add("pop")
    setTimeout(() => {
        element.classList.remove("pop")
    }, 150)
}

function resetScore() {
    homeScore = 0
    guestScore = 0
    homeEl.textContent = 0
    guestEl.textContent = 0
    highlightLeader()
}

// Highlight which team is leading
function highlightLeader() {
    homeBox.classList.remove("leading")
    guestBox.classList.remove("leading")

    if (homeScore > guestScore) {
        homeBox.classList.add("leading")
    } else if (guestScore > homeScore) {
        guestBox.classList.add("leading")
    }
}

// ------------------- TIMER -------------------

let time = 12 * 60  // 12:00 minutes
let timerInterval = null

function updateTimerDisplay() {
    let minutes = Math.floor(time / 60)
    let seconds = time % 60
    document.getElementById("timer").textContent =
        `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`
}

function startTimer() {
    if (timerInterval) return  // prevent multiple intervals
    timerInterval = setInterval(() => {
        if (time > 0) {
            time--
            updateTimerDisplay()
        } else {
            pauseTimer()
        }
    }, 1000)
}

function pauseTimer() {
    clearInterval(timerInterval)
    timerInterval = null
}

function resetTimer() {
    pauseTimer()
    time = 12 * 60
    updateTimerDisplay()
}
