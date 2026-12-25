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

const colorIt = (feedbackPegRow, colors) => {
  for (let i = 0; i < feedbackPegRow.length; i++) {
    feedbackPegRow[i].color = colors[i];
  }
  return feedbackPegRow;
};

const getColors = (results, matchStatusColors) => {
  const colors = [];
  const types = Object.keys(results);

  types.forEach((type) => {
    for (let index = 0; index < results[type]; index++) {
      colors.push(matchStatusColors[type]);
    }
  });

  return colors;
};

const update = (feedbackPegs, results, row, matchStatusColors) => {
  const colors = getColors(results, matchStatusColors);
  feedbackPegs[row] = colorIt(feedbackPegs[row], colors);
  return feedbackPegs;
};

module.exports = { create, draw, update };
