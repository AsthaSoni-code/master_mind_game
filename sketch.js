const r = require("raylib");
const { create: createFeedbackPegs } = require("./indicator.js");
const { isEqual } = require("./isEqual");
const { create: createPegs } = require("./peg");
const { getFeedbackPegsColor } = require("./check_matching.js");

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

const hasPlayerWon = (indicatorColors) => {
  return (
    indicatorColors.every((indicatorColor) =>
      isEqual(indicatorColor.color, r.GREEN),
    ) && indicatorColors.length === 4
  );
};

const shouldMoveToNextRow = (pegs) => {
  const filled = pegs.every((peg) => !isEqual(peg.color, r.GRAY));
  return r.IsKeyPressed(r.KEY_ENTER) && filled;
};

const getActiveSlot = (currentPeg) => {
  const { x, y, radius } = currentPeg;
  return {
    x,
    y,
    rIn: radius,
    rOut: radius + 5,
    startAngle: 0,
    endAngle: 360,
    segs: 30,
    color: r.BLACK,
  };
};

const update = (world) => {
  if (world.game.win || world.game.loose) return;

  const { pegs, colorPallet, currentPosition, feedbackPegs, game } = world;
  const { row, column } = currentPosition;

  world.currentPosition = switchColumns(currentPosition);
  world.pegs = changeColor(pegs, colorPallet, currentPosition);

  if (shouldMoveToNextRow(pegs[row])) {
    const feedbackPegColors = getFeedbackPegsColor(pegs[row], world.colourCode);
    feedbackPegs[row] = changeIndicatorColor(
      feedbackPegs[row],
      feedbackPegColors,
    );

    world.currentPosition = switchRows(currentPosition);
    game.win = hasPlayerWon(feedbackPegColors);
    game.loose = currentPosition.row === 10 && !game.win;
  }

  world.activeSlot = getActiveSlot(pegs[row][column]);
};

const drawPegs = (rows) => {
  const drawColumns = (peg) => r.DrawCircleV(peg, peg.radius, peg.color);
  rows.forEach(drawColumns);
};

const drawFeedbackPegs = (rows) => {
  const drawFeedbackPeg = (feedbackPeg) =>
    r.DrawCircleV(feedbackPeg, feedbackPeg.radius, feedbackPeg.color);
  rows.forEach(drawFeedbackPeg);
};

const drawColorPallet = (colorPallet) => {
  const y = r.GetScreenHeight() - 180;
  const colors = Object.values(colorPallet);
  for (let index = 0; index < colors.length; index++) {
    const x = (index + 1) * 50 + index * 10;

    r.DrawRectangle(x, y, 50, 50, colors[index]);
    r.DrawText(`${index + 1}`, x + 10, y + 10, 25, r.BLACK);
  }
};

const drawActiveSlot = (activeSlot) => {
  const { x, y, rIn, rOut, startAngle, endAngle, segs, color } = activeSlot;
  r.DrawRing({ x, y }, rIn, rOut, startAngle, endAngle, segs, color);
};

const draw = (world) => {
  r.BeginDrawing();
  r.ClearBackground(world.window.BG);

  world.pegs.forEach(drawPegs);
  world.feedbackPegs.forEach(drawFeedbackPegs);
  drawActiveSlot(world.activeSlot);
  if (world.game.win) {
    r.DrawText("Win", 100, r.GetScreenHeight() / 2, 60, r.GREEN);
  }

  if (world.game.loose) {
    r.DrawText("Loose", 100, r.GetScreenHeight() / 2, 60, r.RED);
  }

  drawColorPallet(world.colorPallet);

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

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(window.WIDTH, window.HEIGHT, window.TITLE);
  r.SetTargetFPS(window.FPS);

  const pegs = createPegs();
  const currentPosition = { column: 0, row: 0 };
  const activeSlot = getActiveSlot(pegs[0][0]);
  const feedbackPegs = createFeedbackPegs();

  // const colourCode = getRandomColor();
  const colourCode = [
    { color: r.PINK },
    { color: r.BLUE },
    { color: r.GOLD },
    { color: r.PURPLE },
  ];

  const game = { win: false, loose: false };

  return {
    window,
    game,
    pegs,
    colorPallet,
    currentPosition,
    activeSlot,
    feedbackPegs,
    colourCode,
  };
};

module.exports = { running, setup, update, draw, teardown };
