# Validation and padding
# Explained at https://base64solutions.com/guides/base64-encode-decode-in-python
# Expected output:
#   b'Hello'
#   Only base64 data is allowed

import base64, binascii

print(base64.b64decode("SGVs bG8="))

try:
    base64.b64decode("SGVs bG8=", validate=True)
except binascii.Error as error:
    print(error)
