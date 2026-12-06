const r = require("raylib");

const create = (noOfRows, noOfColumns) => {
  const addFeedbackPeg = (acc) => {
    const x = acc.at(-1).x + 30;
    return [...acc, { x, y: 100, radius: 10, color: r.GRAY }];
  };

  const addRows = (acc) => {
    const newColumn = acc
      .at(-1)
      .map((indicator) => ({ ...indicator, y: indicator.y + 70 }));
    return [...acc, newColumn];
  };

  const feedbackPegColumn = " "
    .repeat(noOfColumns - 1)
    .split("")
    .reduce(addFeedbackPeg, [{ x: 350, y: 100, radius: 10, color: r.GRAY }]);

  const feedbackPegs = " "
    .repeat(noOfRows - 1)
    .split("")
    .reduce(addRows, [feedbackPegColumn]);

  return feedbackPegs;
};

const drawEachRow = (rows) => {
  const drawFeedbackPeg = (feedbackPeg) =>
    r.DrawCircleV(feedbackPeg, feedbackPeg.radius, feedbackPeg.color);
  rows.forEach(drawFeedbackPeg);
};

const draw = (feedbackPegs) => {
  feedbackPegs.forEach(drawEachRow);
};

const colorIt = (feedbackPegRow, resultColors) => {
  for (let i = 0; i < feedbackPegRow.length; i++) {
    feedbackPegRow[i].color =
      resultColors[i] === undefined ? r.GRAY : resultColors[i].color;
  }
  return feedbackPegRow;
};

const update = (feedbackPegs, resultColors, row) => {
  feedbackPegs[row] = colorIt(feedbackPegs[row], resultColors);
  return feedbackPegs;
};

module.exports = { create, draw, update };
