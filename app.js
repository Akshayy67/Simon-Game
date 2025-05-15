let original = [];
let selected = [];
let start = false;
let level = 0;
let isPlaying = false;
const buttons = ["red", "green", "blue", "yellow"];
const h3 = document.querySelector("h3");
const btns = document.querySelectorAll(".btn");

for (let b of btns) {
  b.addEventListener("click", () => {
    if (start && !isPlaying) {
      b.classList.add("pressed");
      setTimeout(() => b.classList.remove("pressed"), 100);
      selected.push(b.id);
      let idx = selected.length - 1;
      if (original[idx] !== selected[idx]) {
        resetGame();
      } else if (original.length === selected.length) {
        setTimeout(levelUp, 500);
      }
    }
  });
}

document.addEventListener("keydown", (e) => {
  if (!start && e.key === "Enter") {
    start = true;
    levelUp();
  }
});

function levelUp() {
  selected = [];
  level++;
  h3.textContent = `Level: ${level}`;
  let num = Math.floor(Math.random() * 4);
  original.push(buttons[num]);
  playSequence();
}

function playSequence() {
  isPlaying = true;
  let i = 0;
  let interval = setInterval(() => {
    if (i >= original.length) {
      clearInterval(interval);
      isPlaying = false;
      return;
    }
    let btn = document.querySelector(`#${original[i]}`);
    flash(btn);
    i++;
  }, 500);
}

function flash(button) {
  button.classList.add("flash");
  setTimeout(() => button.classList.remove("flash"), 250);
}

function resetGame() {
  h3.innerHTML = `Game Over! Your score was ${level}.<br> Press Enter to restart.`;

  document.body.classList.add("game-over");
  setTimeout(() => document.body.classList.remove("game-over"), 200);
  level = 0;
  original = [];
  selected = [];
  start = false;
}
