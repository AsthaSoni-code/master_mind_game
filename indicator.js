const r = require("raylib");

const create = () => {
  const rows = 10;
  const column = 4;

  const addFeedbackPeg = (acc) => {
    const x = acc.at(-1).x + 30;
    return [...acc, { x, y: 40, radius: 10, color: r.GRAY }];
  };

  const addRows = (acc) => {
    const newColumn = acc
      .at(-1)
      .map((indicator) => ({ ...indicator, y: indicator.y + 80 }));
    return [...acc, newColumn];
  };

  const feedbackPegColumn = " "
    .repeat(column - 1)
    .split("")
    .reduce(addFeedbackPeg, [{ x: 350, y: 40, radius: 10, color: r.GRAY }]);

  const feedbackPegs = " "
    .repeat(rows - 1)
    .split("")
    .reduce(addRows, [feedbackPegColumn]);

  return feedbackPegs;
};

module.exports = { create };
