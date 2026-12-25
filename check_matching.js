const r = require("raylib");
const { isEqual } = require("./isEqual");

const getResults = (userInput, code, results) => {
  const userInputCode = userInput.map((n) => n.code);
  const remainingCode = [...code];
  const updatedResult = { ...results };

  for (let i = 0; i < userInputCode.length; i++) {
    for (let j = 0; j < remainingCode.length; j++) {
      if (isEqual(userInputCode[i], remainingCode[j])) {
        i === j ? updatedResult.exactMatch++ : updatedResult.exist++;
        remainingCode[j] = null;
        break;
      }
    }
  }

  updatedResult.missing =
    code.length - (updatedResult.exactMatch + updatedResult.exist);
  return updatedResult;
};

module.exports = { getResults };
