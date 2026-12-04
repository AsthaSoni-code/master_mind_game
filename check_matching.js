const r = require("raylib");
const { isEqual } = require("./isEqual");

const blocks = [
  { x: 100, y: 100, w: 200, h: 100, colour: r.RED },
  { x: 100, y: 100, w: 200, h: 100, colour: r.BLUE },
  { x: 100, y: 100, w: 200, h: 100, colour: r.GREEN },
  { x: 100, y: 100, w: 200, h: 100, colour: r.GOLD },
];

const colourCode = [
  { colour: r.GREEN },
  { colour: r.BLUE },
  { colour: r.GOLD },
  { colour: r.PURPLE },
];

const isColourPresent = (array1, array2) => {
  const result = [];

  for (let i = 0; i < array1.length; i++) {
    for (let j = 0; j < array2.length; j++) {
      if (isEqual(array1[i], array2[j])) {
        const colour = i === j ? { green: r.GREEN } : { orange: r.ORANGE };
        result.push(colour);
      }
    }
  }

  return result;
};

const getIndication = (blocks, colourCode) => {
  const userInputColour = blocks.map((n) => n.colour);
  const codeColour = colourCode.map((a) => a.colour);

  return isColourPresent(userInputColour, codeColour);
};

console.log(getIndication(blocks, colourCode));
