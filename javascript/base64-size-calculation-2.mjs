// From Base64 back to bytes
// Explained at https://base64solutions.com/guides/base64-size-calculation
// Expected output:
//   5
//   1048576

function decodedBytes(base64) {
  const padding = (base64.match(/=+$/) ?? [""])[0].length;
  return (base64.length * 3) / 4 - padding;
}

console.log(decodedBytes("aGVsbG8="));
console.log(decodedBytes("A".repeat(1398104 - 2) + "=="));
