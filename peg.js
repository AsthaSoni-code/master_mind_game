const r = require("raylib");

const create = (noOfRows, noOfColumns) => {
  const addNewPeg = (acc) => {
    const x = acc.at(-1).x + 60;
    return [...acc, { x, y: 100, radius: 25, color: r.GRAY, code: 1 }];
  };

  const addRows = (acc) => {
    const newColumn = acc.at(-1).map((peg) => ({ ...peg, y: peg.y + 70 }));
    return [...acc, newColumn];
  };

  const pegColumn = " "
    .repeat(noOfColumns - 1)
    .split("")
    .reduce(addNewPeg, [{ x: 40, y: 100, radius: 25, color: r.GRAY, code: 1 }]);

  const allPegs = " "
    .repeat(noOfRows - 1)
    .split("")
    .reduce(addRows, [pegColumn]);

  const drawEachRow = (rows) => {
    const drawPeg = (peg) => r.DrawCircleV(peg, peg.radius, peg.color);
    rows.forEach(drawPeg);
  };

  const draw = () => {
    allPegs.forEach(drawEachRow);
  };

  const update = (colorPallet, currentPosition) => {
    const { row, column } = currentPosition;
    const currentPeg = allPegs[row][column];
    const validCodes = [49, 50, 51, 52, 53, 54];
    const key = r.GetKeyPressed();

    currentPeg.code = validCodes.includes(key) ? key : currentPeg.code;
    currentPeg.color = colorPallet[currentPeg.code];
    return allPegs;
  };

  const get = () => [...allPegs];

  return { draw, update, get };
};

module.exports = { create };
