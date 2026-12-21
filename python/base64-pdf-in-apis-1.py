# Checking a received document
# Explained at https://base64solutions.com/guides/base64-pdf-in-apis
# Expected output:
#   True

import base64

def looks_like_pdf(base64_text):
    data = base64.b64decode(base64_text, validate=True)
    return data[:5] == b"%PDF-"

print(looks_like_pdf("JVBERi0xLjQ="))
