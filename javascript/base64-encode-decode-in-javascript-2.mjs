// btoa and atob, and their catch
// Explained at https://base64solutions.com/guides/base64-encode-decode-in-javascript
// Expected output:
//   InvalidCharacterError

try {
  btoa("नमस्ते");
} catch (error) {
  console.log(error.name);
}
