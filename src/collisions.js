export function overlapsRect(circle, rect) {
  const nearestX = clamp(circle.x, rect.x, rect.x + rect.width);
  const nearestY = clamp(circle.y, rect.y, rect.y + rect.height);
  const distanceX = circle.x - nearestX;
  const distanceY = circle.y - nearestY;

  return distanceX * distanceX + distanceY * distanceY <= circle.radius * circle.radius;
}

export function bounceFromPaddle(ball, paddle) {
  const paddleCenter = paddle.x + paddle.width / 2;
  const offset = (ball.x - paddleCenter) / (paddle.width / 2);
  const speed = Math.hypot(ball.dx, ball.dy);
  const angle = offset * 0.95;

  ball.dx = Math.sin(angle) * speed;
  ball.dy = -Math.abs(Math.cos(angle) * speed);
  ball.y = paddle.y - ball.radius - 1;
}

export function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}
