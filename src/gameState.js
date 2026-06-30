export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 520;

export function createInitialState() {
  const paddleWidth = 112;

  return {
    status: "ready",
    score: 0,
    lives: 3,
    level: 1,
    input: {
      left: false,
      right: false,
      pointerX: null
    },
    ball: {
      x: CANVAS_WIDTH / 2,
      y: CANVAS_HEIGHT - 82,
      radius: 8,
      dx: 230,
      dy: -250,
      stuck: true
    },
    paddle: {
      x: CANVAS_WIDTH / 2 - paddleWidth / 2,
      y: CANVAS_HEIGHT - 42,
      width: paddleWidth,
      baseWidth: paddleWidth,
      height: 14,
      speed: 520,
      powerTimer: 0
    },
    bricks: createBricks(1),
    powerUps: []
  };
}

export function createBricks(level) {
  const rows = Math.min(4 + level, 7);
  const columns = 10;
  const gap = 8;
  const top = 58;
  const left = 44;
  const width = 64;
  const height = 20;
  const bricks = [];

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      bricks.push({
        id: `${level}-${row}-${column}`,
        x: left + column * (width + gap),
        y: top + row * (height + gap),
        width,
        height,
        hits: row === 0 && level > 1 ? 2 : 1,
        colorIndex: row
      });
    }
  }

  return bricks;
}

export function resetBallAndPaddle(state) {
  state.ball.x = CANVAS_WIDTH / 2;
  state.ball.y = CANVAS_HEIGHT - 82;
  state.ball.dx = 210 + state.level * 20;
  state.ball.dy = -250 - state.level * 18;
  state.ball.stuck = true;
  state.paddle.width = state.paddle.baseWidth;
  state.paddle.x = CANVAS_WIDTH / 2 - state.paddle.width / 2;
  state.paddle.powerTimer = 0;
  state.powerUps = [];
}
