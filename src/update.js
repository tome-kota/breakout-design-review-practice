import { CANVAS_HEIGHT, CANVAS_WIDTH, createBricks, resetBallAndPaddle } from "./gameState.js";
import { bounceFromPaddle, clamp, overlapsRect } from "./collisions.js";

const POWER_UP_SIZE = 18;

export function launchBall(state) {
  if (state.status === "game-over" || state.status === "won") {
    return;
  }

  state.status = "playing";
  state.ball.stuck = false;
}

export function updateGame(state, deltaSeconds) {
  if (state.status !== "playing" && state.status !== "ready") {
    return;
  }

  updatePaddle(state, deltaSeconds);
  updatePowerUps(state, deltaSeconds);

  if (state.ball.stuck) {
    state.ball.x = state.paddle.x + state.paddle.width / 2;
    state.ball.y = state.paddle.y - state.ball.radius - 1;
    return;
  }

  updateBall(state, deltaSeconds);
}

function updatePaddle(state, deltaSeconds) {
  const { paddle, input } = state;

  if (input.pointerX !== null) {
    paddle.x = input.pointerX - paddle.width / 2;
  }

  if (input.left) {
    paddle.x -= paddle.speed * deltaSeconds;
  }

  if (input.right) {
    paddle.x += paddle.speed * deltaSeconds;
  }

  paddle.x = clamp(paddle.x, 0, CANVAS_WIDTH - paddle.width);

  if (paddle.powerTimer > 0) {
    paddle.powerTimer -= deltaSeconds;
    if (paddle.powerTimer <= 0) {
      paddle.width = paddle.baseWidth;
      paddle.x = clamp(paddle.x, 0, CANVAS_WIDTH - paddle.width);
    }
  }
}

function updateBall(state, deltaSeconds) {
  const { ball, paddle } = state;

  ball.x += ball.dx * deltaSeconds;
  ball.y += ball.dy * deltaSeconds;

  if (ball.x - ball.radius <= 0 || ball.x + ball.radius >= CANVAS_WIDTH) {
    ball.dx *= -1;
    ball.x = clamp(ball.x, ball.radius, CANVAS_WIDTH - ball.radius);
  }

  if (ball.y - ball.radius <= 0) {
    ball.dy *= -1;
    ball.y = ball.radius;
  }

  if (ball.dy > 0 && overlapsRect(ball, paddle)) {
    bounceFromPaddle(ball, paddle);
  }

  for (const brick of state.bricks) {
    if (!overlapsRect(ball, brick)) {
      continue;
    }

    brick.hits -= 1;
    ball.dy *= -1;

    if (brick.hits <= 0) {
      state.score += 10;
      maybeSpawnPowerUp(state, brick);
    }

    state.bricks = state.bricks.filter((candidate) => candidate.hits > 0);
    break;
  }

  if (state.bricks.length === 0) {
    state.level += 1;
    state.status = "ready";
    state.bricks = createBricks(state.level);
    resetBallAndPaddle(state);
  }

  if (ball.y - ball.radius > CANVAS_HEIGHT) {
    state.lives -= 1;
    state.status = state.lives <= 0 ? "game-over" : "ready";
    resetBallAndPaddle(state);
  }
}

function updatePowerUps(state, deltaSeconds) {
  for (const powerUp of state.powerUps) {
    powerUp.y += powerUp.speed * deltaSeconds;

    if (overlapsRect({ ...powerUp, radius: POWER_UP_SIZE / 2 }, state.paddle)) {
      state.paddle.width = Math.min(state.paddle.baseWidth * 1.45, 180);
      state.paddle.powerTimer = 8;
      powerUp.collected = true;
    }
  }

  state.powerUps = state.powerUps.filter(
    (powerUp) => !powerUp.collected && powerUp.y < CANVAS_HEIGHT + POWER_UP_SIZE
  );
}

function maybeSpawnPowerUp(state, brick) {
  const index = Number(brick.id.split("-").at(-1));
  if ((state.score + index) % 7 !== 0) {
    return;
  }

  state.powerUps.push({
    kind: "wide-paddle",
    x: brick.x + brick.width / 2,
    y: brick.y + brick.height / 2,
    width: POWER_UP_SIZE,
    height: POWER_UP_SIZE,
    speed: 95
  });
}
