import test from "node:test";
import assert from "node:assert/strict";

import { createInitialState } from "../src/gameState.js";
import { launchBall, updateGame } from "../src/update.js";

test("launchBall starts play from ready state", () => {
  const state = createInitialState();

  launchBall(state);

  assert.equal(state.status, "playing");
  assert.equal(state.ball.stuck, false);
});

test("clearing all bricks advances to the next level", () => {
  const state = createInitialState();
  state.status = "playing";
  state.ball.stuck = false;
  state.bricks = [];

  updateGame(state, 0.016);

  assert.equal(state.level, 2);
  assert.equal(state.status, "ready");
  assert.ok(state.bricks.length > 0);
});

test("missing the ball removes a life", () => {
  const state = createInitialState();
  state.status = "playing";
  state.ball.stuck = false;
  state.ball.y = 540;
  state.ball.dy = 250;

  updateGame(state, 0.016);

  assert.equal(state.lives, 2);
  assert.equal(state.status, "ready");
});
