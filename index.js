let homeScore = 0
let awayScore = 0



homeEl = document.getElementById("home")
awayEl = document.getElementById("away")

function hAddOne() {
  homeScore += 1
  homeEl.textContent = homeScore
}

function hAddTwo() {
  homeScore += 2
  homeEl.textContent = homeScore
}

function hAddThree() {
  homeScore += 3
  homeEl.textContent = homeScore
}

function aAddOne() {
  awayScore += 1
  awayEl.textContent = awayScore
}

function aAddTwo() {
  awayScore += 2
  awayEl.textContent = awayScore
}

function aAddThree() {
  awayScore += 3
  awayEl.textContent = awayScore
}