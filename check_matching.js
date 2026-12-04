const r = require("raylib");
const { isEqual } = require("./isEqual");

const blocks = [
  { x: 40, y: 40, radius: 30, color: { r: 230, g: 41, b: 55, a: 255 } },
  {
    x: 120,
    y: 40,
    radius: 30,
    color: { r: 200, g: 122, b: 255, a: 255 },
  },
  {
    x: 200,
    y: 40,
    radius: 30,
    color: { r: 255, g: 203, b: 0, a: 255 },
  },
  {
    x: 280,
    y: 40,
    radius: 30,
    color: r.GREEN,
  },
];

const colourCode = [
  { color: r.GREEN },
  { color: r.BLUE },
  { color: r.GOLD },
  { color: r.PURPLE },
];

const isColorPresent = (userInput, codeColour) => {
  const array1 = [...userInput];
  const array2 = [...codeColour];

  const result = [];

  for (let i = 0; i < array1.length; i++) {
    for (let j = 0; j < array2.length; j++) {
      if (isEqual(array1[i], array2[j])) {
        const color = i === j ? r.GREEN : r.ORANGE;
        result.push({ color });
        array2.splice(j, 1, " ");
        continue;
      }
    }
  }

  return result;
};

const getIndication = (blocks, colourCode) => {
  const userInputColour = blocks.map((n) => n.color);
  const codeColour = colourCode.map((a) => a.color);

  return isColorPresent(userInputColour, codeColour);
};

module.exports = { getIndication };
