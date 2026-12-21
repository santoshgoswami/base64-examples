// What is different
// Explained at https://base64solutions.com/guides/base64url-vs-base64
// Expected output:
//   +/8=
//   -_8

const bytes = Buffer.from([0xfb, 0xff]);
console.log(bytes.toString("base64"));
console.log(bytes.toString("base64url"));
