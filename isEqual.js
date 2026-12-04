const areObjectsEqual = function (a, b) {
  if (Object.keys(a).length !== Object.keys(b).length) return false;
  for (const key in a) {
    if (!(key in b)) return false;
    if (!isEqual(a[key], b[key])) return false;
  }
  return true;
};

const type = function (element) {
  if (Number.isNaN(element)) return "NaN";
  if (Array.isArray(element)) return "array";
  if (element === null) return "null";
  return typeof element;
};

const areBothSameType = function (a, b) {
  return type(a) === type(b);
};

const isEqual = function (a, b) {
  if (a === b) return true;
  if (!areBothSameType(a, b)) return false;

  switch (type(a)) {
    case "object":
      return areObjectsEqual(a, b);
    case "array":
      return areObjectsEqual(a, b);
  }
  return false;
};

module.exports = { isEqual };
