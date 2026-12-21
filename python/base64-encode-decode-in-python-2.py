# URL-safe Base64
# Explained at https://base64solutions.com/guides/base64-encode-decode-in-python
# Expected output:
#   b'+//+'
#   b'-__-'

import base64

data = bytes([0xFB, 0xFF, 0xFE])
print(base64.b64encode(data))
print(base64.urlsafe_b64encode(data))
