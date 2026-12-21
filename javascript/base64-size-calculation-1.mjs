// The formula
// Explained at https://base64solutions.com/guides/base64-size-calculation
// Expected output:
//   4
//   136
//   1398104

const base64Length = (bytes) => 4 * Math.ceil(bytes / 3);

console.log(base64Length(3));
console.log(base64Length(100));
console.log(base64Length(1048576));
