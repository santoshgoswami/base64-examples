// Common errors
// Explained at https://base64solutions.com/guides/base64url-vs-base64
// Expected output:
//   InvalidCharacterError
//   2

const toBase64 = (url) => {
  const b64 = url.replace(/-/g, "+").replace(/_/g, "/");
  return b64 + "=".repeat((4 - (b64.length % 4)) % 4);
};

try {
  atob("-_8");
} catch (error) {
  console.log(error.name);
}
console.log(atob(toBase64("-_8")).length);
