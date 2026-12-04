const r = require("raylib");

const create = () => {
  const rows = 10;
  const column = 4;

  const addNew = (acc, ele) => {
    const x = acc.at(-1).x + 80;
    return [...acc, { x, y: 100, radius: 30, color: r.GRAY }];
  };

  return " "
    .repeat(column - 1)
    .split("")
    .reduce(addNew, [{ x: 40, y: 100, radius: 30, color: r.GRAY }]);

  // return [{ x: 100, y: 100, radius: 30, color: r.GRAY }];
};

module.exports = { create };
