// Encode and decode text
// Explained at https://base64solutions.com/guides/base64-encode-decode-in-csharp
// Expected output:
//   SGVsbG8sIFdvcmxkIQ==
//   Hello, World!

using System;
using System.Text;

string text = "Hello, World!";

string encoded = Convert.ToBase64String(Encoding.UTF8.GetBytes(text));
Console.WriteLine(encoded);

string decoded = Encoding.UTF8.GetString(Convert.FromBase64String(encoded));
Console.WriteLine(decoded);
