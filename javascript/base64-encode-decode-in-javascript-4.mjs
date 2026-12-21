// Node.js
// Explained at https://base64solutions.com/guides/base64-encode-decode-in-javascript
// Expected output:
//   SGVsbG8sIFdvcmxkIQ==
//   Hello, World!
//   -__-

const encoded = Buffer.from("Hello, World!", "utf8").toString("base64");
console.log(encoded);
console.log(Buffer.from(encoded, "base64").toString("utf8"));

// URL-safe variant
console.log(Buffer.from([0xfb, 0xff, 0xfe]).toString("base64url"));
