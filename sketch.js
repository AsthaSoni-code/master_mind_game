const r = require("raylib");
const { isEqual } = require("./isEqual");
const { getResultColors } = require("./check_matching.js");

const {
  create: createFeedbackPegs,
  draw: drawFeedbackPeg,
  update: updateFeedbackPegs,
} = require("./feedback_pegs.js");

const {
  create: createPegs,
  draw: drawPegs,
  update: updatePegs,
} = require("./peg");

const running = () => {
  return !r.WindowShouldClose();
};

const switchColumns = (currentPosition, noOfColumns) => {
  const { column } = currentPosition;

  if (r.IsKeyPressed(r.KEY_RIGHT) && column < noOfColumns - 1)
    currentPosition.column++;
  if (r.IsKeyPressed(r.KEY_LEFT) && column > 0) currentPosition.column--;

  return currentPosition;
};

const switchRows = (currentPosition) => {
  currentPosition.row++;
  currentPosition.column = 0;
  return currentPosition;
};

const hasPlayerWon = (resultColors, noOfColumns) => {
  return (
    resultColors.every((indicatorColor) =>
      isEqual(indicatorColor.color, r.GREEN),
    ) && resultColors.length === noOfColumns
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

  world.currentPosition = switchColumns(currentPosition, world.noOfColumns);
  world.pegs = updatePegs(pegs, colorPallet, currentPosition);

  if (shouldMoveToNextRow(pegs[row])) {
    const resultColors = getResultColors(pegs[row], world.colorCode);
    world.feedbackPegs = updateFeedbackPegs(feedbackPegs, resultColors, row);
    world.currentPosition = switchRows(currentPosition);
    game.win = hasPlayerWon(resultColors, world.noOfColumns);
    game.loose = currentPosition.row === world.noOfRows && !game.win;
  }

  world.activeSlot = getActiveSlot(pegs[row][column]);
};

const drawColorPallet = (colorPallet) => {
  const y = 10;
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

  drawPegs(world.pegs);
  drawFeedbackPeg(world.feedbackPegs);
  drawActiveSlot(world.activeSlot);
  drawColorPallet(world.colorPallet);

  if (world.game.win) {
    r.DrawText("Win", 100, r.GetScreenHeight() / 2, 60, r.GREEN);
  }

  if (world.game.loose) {
    r.DrawText("Loose", 100, r.GetScreenHeight() / 2, 60, r.RED);
  }

  r.EndDrawing();
};

const teardown = () => {
  r.CloseWindow();
};

const setup = () => {
  const window = {
    WIDTH: 500,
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

  const noOfColumns = 5;
  const noOfRows = 12;
  const pegs = createPegs(noOfRows, noOfColumns);
  const feedbackPegs = createFeedbackPegs(noOfRows, noOfColumns);
  const currentPosition = { column: 0, row: 0 };
  const activeSlot = getActiveSlot(pegs[0][0]);

  const colorCode = [
    { color: r.PINK },
    { color: r.BLUE },
    { color: r.GOLD },
    { color: r.PURPLE },
    { color: r.RED },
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
    colorCode,
    noOfColumns,
    noOfRows,
  };
};

module.exports = { running, setup, update, draw, teardown };
