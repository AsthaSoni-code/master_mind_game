const r = require("raylib");
const { isEqual } = require("./isEqual");

const isColorPresent = (userInput, code) => {
  const remainingCode = [...code];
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

  console.log({
    exactMatch,
    exist,
    missing: code.length - (exactMatch + exist),
  });

  return {
    exactMatch,
    exist,
    missing: code.length - (exactMatch + exist),
  };
};

const getResults = (blocks, code) => {
  const userInputCode = blocks.map((n) => n.code);

  return isColorPresent(userInputCode, code);
};

module.exports = { getResults };
