const r = require("raylib");
const { isEqual } = require("./isEqual");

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

const getFeedbackPegsColor = (blocks, colourCode) => {
  const userInputColour = blocks.map((n) => n.color);
  const codeColour = colourCode.map((a) => a.color);

  return isColorPresent(userInputColour, codeColour);
};

module.exports = { getFeedbackPegsColor };
