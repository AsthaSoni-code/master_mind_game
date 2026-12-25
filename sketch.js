const r = require("raylib");
const { getResults } = require("./check_matching.js");
const { generateCode } = require("./getRandomColors.js");

const {
  create: createFeedbackPegs,
  draw: drawFeedbackPeg,
  update: updateFeedbackPegs,
} = require("./feedback_pegs.js");

const { create: createPegs } = require("./peg");

const running = () => {
  return !r.WindowShouldClose();
};

const switchColumns = (currentPos, noOfColumns) => {
  const { column } = currentPos;

  if (r.IsKeyPressed(r.KEY_RIGHT) && column < noOfColumns - 1)
    currentPos.column++;
  if (r.IsKeyPressed(r.KEY_LEFT) && column > 0) currentPos.column--;

  return currentPos;
};

const switchRows = ({ row }) => ({ row: row + 1, column: 0 });

const hasPlayerWon = (results, noOfCol) => results.exactMatch === noOfCol;

const shouldMoveToNextRow = (pegs) => {
  const filled = pegs.every((peg) => peg.code !== 1);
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

  const { pegs, colorPallet, currentPos, feedbackPegs, game } = world;
  const { row, column } = currentPos;

  world.currentPos = switchColumns(currentPos, world.noOfColumns);
  pegs.update(colorPallet, currentPos);

  if (shouldMoveToNextRow(pegs.get()[row])) {
    world.results = getResults(pegs.get()[row], world.colorCode, world.results);
    world.feedbackPegs = updateFeedbackPegs(feedbackPegs, row, world.results);
    world.currentPos = switchRows(currentPos);
    game.win = hasPlayerWon(world.results, world.noOfColumns);
    game.loose = currentPos.row === world.noOfRows && !game.win;
  }

  world.activeSlot = getActiveSlot(pegs.get()[row][column]);
};

const drawColorPallet = (colorPallet) => {
  const y = 10;
  const colors = Object.values(colorPallet).slice(1);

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

  world.pegs.draw();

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
    1: r.GRAY,
    49: r.RED, // for 1 it is ascii value
    50: r.PURPLE, // 2
    51: r.GOLD, // 3
    52: r.BLUE, // 4
    53: r.PINK, // 5
    54: r.BROWN, //6
  };

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(window.WIDTH, window.HEIGHT, window.TITLE);
  r.SetTargetFPS(window.FPS);

  const noOfColumns = 5;
  const noOfRows = 12;
  const pegs = createPegs(noOfRows, noOfColumns);
  const feedbackPegs = createFeedbackPegs(noOfRows, noOfColumns);
  const currentPos = { column: 0, row: 0 };
  const activeSlot = getActiveSlot(pegs.get()[0][0]);
  const colorCode = generateCode(colorPallet, noOfColumns);
  const game = { win: false, loose: false };
  const results = { exactMatch: 0, exist: 0, missing: 0 };

  return {
    window,
    game,
    pegs,
    colorPallet,
    currentPos,
    activeSlot,
    feedbackPegs,
    colorCode,
    noOfColumns,
    noOfRows,
    results,
  };
};

module.exports = { running, setup, update, draw, teardown };
