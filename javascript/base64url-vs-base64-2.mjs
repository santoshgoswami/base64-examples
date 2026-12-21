// Convert between them
// Explained at https://base64solutions.com/guides/base64url-vs-base64
// Expected output:
//   -_8
//   +/8=

const toBase64Url = (b64) => b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const toBase64 = (url) => {
  const b64 = url.replace(/-/g, "+").replace(/_/g, "/");
  return b64 + "=".repeat((4 - (b64.length % 4)) % 4);
};

console.log(toBase64Url("+/8="));
console.log(toBase64("-_8"));
