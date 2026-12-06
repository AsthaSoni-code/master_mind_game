const r = require("raylib");
const { isEqual } = require("./isEqual");

const isColorPresent = (userInput, codeColor) => {
  const array1 = [...userInput];
  const array2 = [...codeColor];
  const greens = [];
  const oranges = [];

  for (let i = 0; i < array1.length; i++) {
    for (let j = 0; j < array2.length; j++) {
      if (isEqual(array1[i], array2[j])) {
        if (i === j) {
          greens.push({ color: r.GREEN });
        } else {
          oranges.push({ color: r.ORANGE });
        }
        array2.splice(j, 1, " ");
        continue;
      }
    }
  }

  return greens.concat(oranges);
};

const getResultColors = (blocks, colorCode) => {
  const userInputColour = blocks.map((n) => n.color);
  const codeColor = colorCode.map((a) => a.color);

  return isColorPresent(userInputColour, codeColor);
};

module.exports = { getResultColors };
