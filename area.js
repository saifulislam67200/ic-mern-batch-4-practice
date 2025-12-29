/* const secret = 123;

function getCircleArea (r) {
  return Math.PI * r * r;
}
function getSquareArea (r) {
  return r * r;
}
const a = 5;
module.exports = {
  getCircleArea,
  getSquareArea,
  a: a,
}

console.log('area', module.exports); */




const secret = 123;
const a = 5;

module.exports = {
  getCircleArea: (r) => Math.PI * r * r,
  getSquareArea: (r) => r * r,
  a,
}
console.log('area', module.exports);