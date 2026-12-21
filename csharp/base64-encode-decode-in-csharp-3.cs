// Handling invalid input
// Explained at https://base64solutions.com/guides/base64-encode-decode-in-csharp
// Expected output:
//   True 5
//   False

using System;

Span<byte> buffer = new byte[16];

bool ok = Convert.TryFromBase64String("SGVsbG8=", buffer, out int written);
Console.WriteLine($"{ok} {written}");

bool bad = Convert.TryFromBase64String("not base64!", buffer, out _);
Console.WriteLine(bad);
