const { GetRandomValue } = require("raylib");

const generateCode = (colorPallet, noOfColumns) => {
  const avilbleCode = Object.keys(colorPallet);
  const code = [];

  for (let index = 0; index < noOfColumns; index++) {
    const number = GetRandomValue(0, avilbleCode.length - 1);
    code.push(Number(avilbleCode[number]));
    avilbleCode.splice(number, 1);
  }

  return code;
};

module.exports = { generateCode };
