# Validation and padding
# Explained at https://base64solutions.com/guides/base64-encode-decode-in-python
# Expected output:
#   b'Hello'

import base64

def add_padding(text):
    return text + "=" * (-len(text) % 4)

print(base64.b64decode(add_padding("SGVsbG8")))
