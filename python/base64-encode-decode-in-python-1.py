# Encode and decode text
# Explained at https://base64solutions.com/guides/base64-encode-decode-in-python
# Expected output:
#   SGVsbG8sIFdvcmxkIQ==
#   Hello, World!

import base64

text = "Hello, World!"

encoded = base64.b64encode(text.encode("utf-8")).decode("ascii")
print(encoded)

decoded = base64.b64decode(encoded).decode("utf-8")
print(decoded)
