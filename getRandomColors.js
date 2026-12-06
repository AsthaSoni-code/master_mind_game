const { GetRandomValue } = require("raylib");

const createColorCode = (colorPallet, noOfColumns) => {
  const availbleColors = Object.values(colorPallet);
  const colorCode = [];

  for (let index = 0; index < noOfColumns; index++) {
    const number = GetRandomValue(0, availbleColors.length - 1);
    colorCode.push({ color: availbleColors[number] });
    availbleColors.splice(number, 1);
  }

  return colorCode;
};

module.exports = { createColorCode };
