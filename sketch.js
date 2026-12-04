const r = require("raylib");
const { create: createIndicator } = require("./indicator.js");
const { isEqual } = require("./isEqual");
const { create: createPegs } = require("./peg");
const { getIndication } = require("./check_matching.js");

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

const changeIndicatorColor = (indicatorRow, indicatorColor) => {
  for (let i = 0; i < indicatorRow.length; i++) {
    indicatorRow[i].color =
      indicatorColor[i] === undefined ? r.GRAY : indicatorColor[i].color;
  }
  return indicatorRow;
};

const update = (world) => {
  const { pegs, colorPallet, currentPosition, indicators } = world;
  const { row, column } = currentPosition;
  if (world.game.win || world.game.loose) return;

  world.currentPosition = switchColumns(currentPosition);
  world.pegs = changeColor(pegs, colorPallet, currentPosition);

  const filled = pegs[row].every((peg) => !isEqual(peg.color, r.GRAY));
  if (r.IsKeyPressed(r.KEY_ENTER) && filled && row < 10) {
    const indicatorColors = getIndication(pegs[row], world.colourCode);
    indicators[row] = changeIndicatorColor(indicators[row], indicatorColors);

    world.game.win =
      indicatorColors.every((indicatorColor) =>
        isEqual(indicatorColor.color, r.GREEN),
      ) && indicatorColors.length === 4;

    world.currentPosition = switchRows(currentPosition);
    world.game.loose = currentPosition.row === 10 && !world.game.win;
  }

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

  if (world.game.win) {
    r.DrawText("Win", 100, r.GetScreenHeight() / 2, 60, r.GREEN);
  }

  if (world.game.loose) {
    r.DrawText("Loose", 100, r.GetScreenHeight() / 2, 60, r.GREEN);
  }

  r.DrawRectangle(50, 900, 50, 50, r.RED);
  r.DrawRectangle(100, 900, 50, 50, r.PURPLE);
  r.DrawRectangle(150, 900, 50, 50, r.GOLD);
  r.DrawRectangle(200, 900, 50, 50, r.BLUE);
  r.DrawRectangle(250, 900, 50, 50, r.PINK);

  r.DrawText("1", 50 + 10, 900 + 10, 25, r.BLACK);
  r.DrawText("2", 100 + 10, 900 + 10, 25, r.BLACK);
  r.DrawText("3", 150 + 10, 900 + 10, 25, r.BLACK);
  r.DrawText("4", 200 + 10, 900 + 10, 25, r.BLACK);
  r.DrawText("5", 250 + 10, 900 + 10, 25, r.BLACK);

  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

const getRandomColor = () => {
  const result = [];
  const colourCode = [
    { color: r.PINK },
    { color: r.BLUE },
    { color: r.GOLD },
    { color: r.PURPLE },
  ];

  const someRandom = [
    [1, 2, 3, 0],
    [2, 3, 0, 1],
    [0, 3, 2, 1],
  ];

  const random = r.GetRandomValue(0, 2);

  for (const value of someRandom[random]) {
    result.push(colourCode[value]);
  }
  return result;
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

  // r.SetConfigFlags(r.FLAG_WINDOW_HIGHDPI);
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(window.WIDTH, window.HEIGHT, window.TITLE);
  r.SetTargetFPS(window.FPS);

  const pegs = createPegs();
  const currentPosition = { column: 0, row: 0 };

  const posIndicator = { ...pegs[0][0], color: r.BLACK };
  const indicators = createIndicator();

  // const colourCode = [
  //   { color: r.PINK },
  //   { color: r.BLUE },
  //   { color: r.GOLD },
  //   { color: r.PURPLE },
  // ];

  const colourCode = getRandomColor();
  console.log(colourCode);

  const game = { win: false, loose: false };

  return {
    game,
    window,
    pegs,
    colorPallet,
    currentPosition,
    posIndicator,
    indicators,
    colourCode,
  };
};

module.exports = { running, setup, update, draw, teardown };
