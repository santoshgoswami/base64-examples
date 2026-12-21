// Convert between them
// Explained at https://base64solutions.com/guides/base64url-vs-base64
// Expected output:
//   +/8=
//   -_8

using System.Buffers.Text;

byte[] bytes = [0xFB, 0xFF];
Console.WriteLine(Convert.ToBase64String(bytes));
Console.WriteLine(Base64Url.EncodeToString(bytes));
