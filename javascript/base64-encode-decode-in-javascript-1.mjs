// btoa and atob, and their catch
// Explained at https://base64solutions.com/guides/base64-encode-decode-in-javascript
// Expected output:
//   aGVsbG8=
//   hello

console.log(btoa("hello"));
console.log(atob("aGVsbG8="));
