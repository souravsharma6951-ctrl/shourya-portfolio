// SH_ PORTFOLIO INTERACTIONS
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.textContent = "☰";
}));

// Tic Tac Toe
const cells = [...document.querySelectorAll("[data-cell]")];
const ticMessage = document.getElementById("ticMessage");
const resetTic = document.getElementById("resetTic");
const wins = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let board = Array(9).fill("");
let current = "X";
let finished = false;

function checkWinner() {
  const line = wins.find(([a,b,c]) => board[a] && board[a] === board[b] && board[b] === board[c]);
  if (line) {
    finished = true;
    ticMessage.textContent = `${current} wins! 🎉`;
    line.forEach(i => cells[i].classList.add("winner"));
  } else if (board.every(Boolean)) {
    finished = true;
    ticMessage.textContent = "It's a draw. Play again!";
  } else {
    current = current === "X" ? "O" : "X";
    ticMessage.textContent = `${current}'s turn`;
  }
}
cells.forEach(cell => cell.addEventListener("click", () => {
  const i = Number(cell.dataset.cell);
  if (finished || board[i]) return;
  board[i] = current;
  cell.textContent = current;
  checkWinner();
}));
resetTic.addEventListener("click", () => {
  board = Array(9).fill("");
  current = "X";
  finished = false;
  ticMessage.textContent = "X's turn";
  cells.forEach(cell => { cell.textContent = ""; cell.classList.remove("winner"); });
});

// Reaction timer
const reactionBox = document.getElementById("reactionBox");
const reactionResult = document.getElementById("reactionResult");
let reactionState = "idle";
let startTime = 0;
let waitTimeout;
let bestTime = null;

reactionBox.addEventListener("click", () => {
  if (reactionState === "idle" || reactionState === "result") {
    clearTimeout(waitTimeout);
    reactionState = "waiting";
    reactionBox.className = "reaction-box waiting";
    reactionBox.textContent = "Wait for green…";
    reactionResult.textContent = "Get ready.";
    waitTimeout = setTimeout(() => {
      if (reactionState !== "waiting") return;
      reactionState = "ready";
      startTime = performance.now();
      reactionBox.className = "reaction-box ready";
      reactionBox.textContent = "TAP NOW!";
    }, 1500 + Math.random() * 3000);
  } else if (reactionState === "waiting") {
    clearTimeout(waitTimeout);
    reactionState = "result";
    reactionBox.className = "reaction-box";
    reactionBox.textContent = "Too early! Try again";
    reactionResult.textContent = "False start — wait for green.";
  } else if (reactionState === "ready") {
    const score = Math.round(performance.now() - startTime);
    bestTime = bestTime === null ? score : Math.min(bestTime, score);
    reactionState = "result";
    reactionBox.className = "reaction-box";
    reactionBox.textContent = `${score} ms — again?`;
    reactionResult.textContent = `Your best time: ${bestTime} ms`;
  }
});

// Simple Web Audio piano. Audio is created only after a user gesture.
let audioContext;
const frequencies = {
  "C4":261.63,"C#4":277.18,"D4":293.66,"D#4":311.13,
  "E4":329.63,"F4":349.23,"F#4":369.99,"G4":392.00,
  "G#4":415.30,"A4":440.00,"A#4":466.16,"B4":493.88
};
function playNote(note, button) {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  audioContext ||= new AudioContextClass();
  if (audioContext.state === "suspended") audioContext.resume();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequencies[note];
  gain.gain.setValueAtTime(0.0001, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.22, audioContext.currentTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioContext.currentTime + 0.55);
  oscillator.connect(gain);
  gain.connect(audioContext.destination);
  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.56);
  button.classList.add("active");
  setTimeout(() => button.classList.remove("active"), 130);
}
document.querySelectorAll("[data-note]").forEach(button => {
  button.addEventListener("pointerdown", event => {
    event.preventDefault();
    playNote(button.dataset.note, button);
  });
});
document.addEventListener("keydown", event => {
  if (event.repeat || ["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) return;
  const key = event.key.toUpperCase();
  const button = document.querySelector(`[data-key="${key}"]`);
  if (button) playNote(button.dataset.note, button);
});
