const r = require("raylib");

const create = (noOfRows, noOfColumns) => {
  const colorPallet = {
    0: r.GREEN,
    1: r.ORANGE,
    2: r.GRAY,
  };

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

  const drawEachRow = (rows) => {
    const drawFeedbackPeg = (feedbackPeg) =>
      r.DrawCircleV(feedbackPeg, feedbackPeg.radius, feedbackPeg.color);
    rows.forEach(drawFeedbackPeg);
  };

  const draw = () => {
    feedbackPegs.forEach(drawEachRow);
  };

  const colorIt = (row, pegCodes) => {
    const currentRowPegs = feedbackPegs[row];
    for (let i = 0; i < currentRowPegs.length; i++) {
      currentRowPegs[i].color = colorPallet[pegCodes[i]];
    }

    return currentRowPegs;
  };

  const update = (row, results) => {
    // console.log(results, row);

    const pegCodes = getPegCodes(results);
    feedbackPegs[row] = colorIt(row, pegCodes);
  };

  return { draw, update };
};

const getPegCodes = (results) => {
  const pegCodes = [];
  const types = Object.keys(results);

  types.forEach((type, i) => {
    for (let index = 0; index < results[type]; index++) {
      pegCodes.push(i);
    }
  });

  return pegCodes;
};

module.exports = { create };
