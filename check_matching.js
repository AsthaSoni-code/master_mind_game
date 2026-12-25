const r = require("raylib");
const { isEqual } = require("./isEqual");

const isColorPresent = (userInput, colorCode) => {
  const remainingCode = [...colorCode];
  let exactMatch = 0;
  let exist = 0;

  for (let i = 0; i < userInput.length; i++) {
    for (let j = 0; j < remainingCode.length; j++) {
      if (isEqual(userInput[i], remainingCode[j])) {
        i === j ? exactMatch++ : exist++;
        remainingCode[j] = null;
        break;
      }
    }
  }

  return {
    exactMatch,
    exist,
    missing: colorCode.length - (exactMatch + exist),
  };
};

const getResults = (blocks, colorCode) => {
  const userInputColour = blocks.map((n) => n.color);
  const codeColor = colorCode.map((a) => a.color);

  return isColorPresent(userInputColour, codeColor);
};

module.exports = { getResults };
