// The safe way for any text
// Explained at https://base64solutions.com/guides/base64-encode-decode-in-javascript
// Expected output:
//   4KSo4KSu4KS44KWN4KSk4KWH
//   नमस्ते

function encodeText(text) {
  const bytes = new TextEncoder().encode(text);
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");
  return btoa(binary);
}

function decodeText(base64) {
  const binary = atob(base64);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

const encoded = encodeText("नमस्ते");
console.log(encoded);
console.log(decodeText(encoded));
