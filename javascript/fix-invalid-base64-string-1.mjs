// A repair function in JavaScript
// Explained at https://base64solutions.com/guides/fix-invalid-base64-string
// Expected output:
//   Hello?>

function normalizeBase64(input) {
  let text = input.trim()
    .replace(/^data:[^,]*,/, "")   // data URL prefix
    .replace(/\s+/g, "")           // spaces and line breaks
    .replace(/-/g, "+")            // URL-safe characters
    .replace(/_/g, "/");

  if (text.length % 4 === 1) {
    throw new Error("Truncated Base64: the length can never be valid");
  }
  return text + "=".repeat((4 - (text.length % 4)) % 4);
}

const fixed = normalizeBase64("SGVsbG8_Pg");
console.log(atob(fixed));
