const r = require("raylib");

const create = () => {
  const rows = 10;
  const column = 4;

  const addNewPeg = (acc) => {
    const x = acc.at(-1).x + 80;
    return [...acc, { x, y: 40, radius: 30, color: r.GRAY }];
  };

  const addRows = (acc) => {
    const newColumn = acc.at(-1).map((peg) => ({ ...peg, y: peg.y + 80 }));
    return [...acc, newColumn];
  };

  const pegColumn = " "
    .repeat(column - 1)
    .split("")
    .reduce(addNewPeg, [{ x: 40, y: 40, radius: 30, color: r.GRAY }]);

  const allPegs = " "
    .repeat(rows - 1)
    .split("")
    .reduce(addRows, [pegColumn]);

  return allPegs;
};

const drawEachRow = (rows) => {
  const drawPeg = (peg) => r.DrawCircleV(peg, peg.radius, peg.color);
  rows.forEach(drawPeg);
};

const draw = (pegs) => {
  pegs.forEach(drawEachRow);
};

module.exports = { create, draw };
