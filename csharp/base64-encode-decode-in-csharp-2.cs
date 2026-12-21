// URL-safe Base64
// Explained at https://base64solutions.com/guides/base64-encode-decode-in-csharp
// Expected output:
//   +//+
//   -__-

using System;
using System.Buffers.Text;

byte[] data = { 0xFB, 0xFF, 0xFE };

Console.WriteLine(Convert.ToBase64String(data));
Console.WriteLine(Base64Url.EncodeToString(data));
