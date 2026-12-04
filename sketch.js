const { create: createPegs } = require("./peg");
const r = require("raylib");

const running = () => {
  return !r.WindowShouldClose();
};

const update = (world) => {};

const drawPegs = (rows) => {
  const drawColumns = (peg) => r.DrawCircleV(peg, peg.radius, peg.color);
  rows.forEach(drawColumns);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(world.window.BG);

  world.pegs.forEach(drawPegs);

  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

const setup = () => {
  const window = {
    WIDTH: 400,
    HEIGHT: 800,
    TITLE: "Mastermind",
    FPS: 120,
    BG: r.WHITE,
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(window.WIDTH, window.HEIGHT, window.TITLE);
  r.SetTargetFPS(window.FPS);

  const pegs = createPegs();

  return { window, pegs };
};

module.exports = { running, setup, update, draw, teardown };
