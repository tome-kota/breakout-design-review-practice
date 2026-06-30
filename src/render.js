import { CANVAS_HEIGHT, CANVAS_WIDTH } from "./gameState.js";

const brickColors = ["#ff6b6b", "#ffcf5a", "#5bd5a7", "#58a6ff", "#c08cff", "#f38ab7", "#8bd3e6"];

export function render(ctx, state) {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  drawBackground(ctx);
  drawBricks(ctx, state.bricks);
  drawPowerUps(ctx, state.powerUps);
  drawPaddle(ctx, state.paddle);
  drawBall(ctx, state.ball);

  if (state.status === "game-over") {
    drawOverlay(ctx, "Game Over");
  }
}

function drawBackground(ctx) {
  ctx.fillStyle = "#151a23";
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.strokeStyle = "#242b3a";
  ctx.lineWidth = 1;
  for (let x = 0; x <= CANVAS_WIDTH; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, CANVAS_HEIGHT);
    ctx.stroke();
  }
}

function drawBricks(ctx, bricks) {
  for (const brick of bricks) {
    ctx.fillStyle = brickColors[brick.colorIndex % brickColors.length];
    ctx.fillRect(brick.x, brick.y, brick.width, brick.height);

    if (brick.hits > 1) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      ctx.fillRect(brick.x + 6, brick.y + 6, brick.width - 12, 4);
    }
  }
}

function drawPaddle(ctx, paddle) {
  ctx.fillStyle = "#f4f7fb";
  ctx.fillRect(paddle.x, paddle.y, paddle.width, paddle.height);
  ctx.fillStyle = "#58a6ff";
  ctx.fillRect(paddle.x, paddle.y, paddle.width, 4);
}

function drawBall(ctx, ball) {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
  ctx.fillStyle = "#ffcf5a";
  ctx.fill();
}

function drawPowerUps(ctx, powerUps) {
  for (const powerUp of powerUps) {
    ctx.fillStyle = "#5bd5a7";
    ctx.fillRect(powerUp.x - powerUp.width / 2, powerUp.y - powerUp.height / 2, powerUp.width, powerUp.height);
    ctx.fillStyle = "#10131a";
    ctx.fillRect(powerUp.x - 6, powerUp.y - 2, 12, 4);
  }
}

function drawOverlay(ctx, text) {
  ctx.fillStyle = "rgba(16, 19, 26, 0.72)";
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
  ctx.fillStyle = "#f4f7fb";
  ctx.font = "700 42px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(text, CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2);
}
