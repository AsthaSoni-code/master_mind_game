const r = require("raylib");
const { create: createIndicator } = require("./indicator.js");
const { isEqual } = require("./isEqual");
const { create: createPegs } = require("./peg");

const running = () => {
  return !r.WindowShouldClose();
};

const changeColor = (pegs, colorPallet, currentPosition) => {
  const { row, column } = currentPosition;

  const currentPeg = pegs[row][column];
  currentPeg.color = colorPallet[r.GetKeyPressed()] ?? currentPeg.color;

  return pegs;
};

const switchColumns = (currentPosition) => {
  const { column } = currentPosition;

  if (r.IsKeyPressed(r.KEY_RIGHT) && column < 3) currentPosition.column++;
  if (r.IsKeyPressed(r.KEY_LEFT) && column > 0) currentPosition.column--;

  return currentPosition;
};

const switchRows = (currentPosition) => {
  currentPosition.row++;
  currentPosition.column = 0;
  return currentPosition;
};

const update = (world) => {
  const { pegs, colorPallet, currentPosition } = world;
  const { row, column } = currentPosition;

  world.currentPosition = switchColumns(currentPosition);

  const filled = pegs[row].every((peg) => !isEqual(peg.color, r.GRAY));

  if (r.IsKeyPressed(r.KEY_ENTER) && filled && row < 9) {
    world.currentPosition = switchRows(currentPosition);
  }

  world.pegs = changeColor(pegs, colorPallet, currentPosition);
  world.posIndicator = { ...pegs[row][column], color: r.BLACK };
};

const drawPegs = (rows) => {
  const drawColumns = (peg) => r.DrawCircleV(peg, peg.radius, peg.color);
  rows.forEach(drawColumns);
};

const drawIndicators = (rows) => {
  const drawColumns = (indicator) =>
    r.DrawCircleV(indicator, indicator.radius, indicator.color);
  rows.forEach(drawColumns);
};

const draw = (world) => {
  const { posIndicator } = world;
  r.BeginDrawing();
  r.ClearBackground(world.window.BG);

  world.pegs.forEach(drawPegs);
  world.indicators.forEach(drawIndicators);
  r.DrawRing(
    posIndicator,
    posIndicator.radius,
    posIndicator.radius + 5,
    0,
    360,
    30,
    posIndicator.color,
  );

  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

const setup = () => {
  const window = {
    WIDTH: 480,
    HEIGHT: 1000,
    TITLE: "Mastermind",
    FPS: 120,
    BG: r.WHITE,
  };

  const colorPallet = {
    49: r.RED, // for 1 it is ascii value
    50: r.PURPLE, // 2
    51: r.GOLD, // 3
    52: r.BLUE, // 4
    53: r.PINK, // 5
  };

  r.SetConfigFlags(r.FLAG_WINDOW_HIGHDPI);
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(window.WIDTH, window.HEIGHT, window.TITLE);
  r.SetTargetFPS(window.FPS);

  const pegs = createPegs();
  const currentPosition = { column: 0, row: 0 };

  const posIndicator = { ...pegs[0][0], color: r.BLACK };
  const indicators = createIndicator();

  return {
    window,
    pegs,
    colorPallet,
    currentPosition,
    posIndicator,
    indicators,
  };
};

module.exports = { running, setup, update, draw, teardown };
