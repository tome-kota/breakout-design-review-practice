import { createInitialState } from "./gameState.js";
import { render } from "./render.js";
import { launchBall, updateGame } from "./update.js";

const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const score = document.querySelector("#score");
const lives = document.querySelector("#lives");
const level = document.querySelector("#level");
const message = document.querySelector("#message");
const restart = document.querySelector("#restart");

let state = createInitialState();
let lastTime = performance.now();

function tick(time) {
  const deltaSeconds = Math.min((time - lastTime) / 1000, 0.033);
  lastTime = time;

  updateGame(state, deltaSeconds);
  render(ctx, state);
  syncHud();

  requestAnimationFrame(tick);
}

function syncHud() {
  score.textContent = String(state.score);
  lives.textContent = String(state.lives);
  level.textContent = String(state.level);

  if (state.status === "ready") {
    message.textContent = "Press Space to launch";
  } else if (state.status === "game-over") {
    message.textContent = "Press Space or Restart to try again";
  } else {
    message.textContent = state.paddle.powerTimer > 0 ? "Wide paddle active" : "Clear every brick";
  }
}

function restartGame() {
  state = createInitialState();
  lastTime = performance.now();
}

window.addEventListener("keydown", (event) => {
  if (event.code === "ArrowLeft" || event.code === "KeyA") {
    state.input.left = true;
  }

  if (event.code === "ArrowRight" || event.code === "KeyD") {
    state.input.right = true;
  }

  if (event.code === "Space") {
    event.preventDefault();
    if (state.status === "game-over") {
      restartGame();
    } else {
      launchBall(state);
    }
  }
});

window.addEventListener("keyup", (event) => {
  if (event.code === "ArrowLeft" || event.code === "KeyA") {
    state.input.left = false;
  }

  if (event.code === "ArrowRight" || event.code === "KeyD") {
    state.input.right = false;
  }
});

canvas.addEventListener("pointermove", (event) => {
  const rect = canvas.getBoundingClientRect();
  state.input.pointerX = ((event.clientX - rect.left) / rect.width) * canvas.width;
});

canvas.addEventListener("pointerleave", () => {
  state.input.pointerX = null;
});

restart.addEventListener("click", restartGame);

requestAnimationFrame(tick);
