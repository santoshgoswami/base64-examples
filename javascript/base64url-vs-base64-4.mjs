// Where you meet it: JWT
// Explained at https://base64solutions.com/guides/base64url-vs-base64
// Expected output:
//   {"sub":"1234567890","name":"John Doe","iat":1516239022}

const payload = "eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ";
console.log(Buffer.from(payload, "base64url").toString());
