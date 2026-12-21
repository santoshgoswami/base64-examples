# The same in Python
# Explained at https://base64solutions.com/guides/fix-invalid-base64-string
# Expected output:
#   b'Hello?>'

import base64, re

def normalize_base64(text):
    text = re.sub(r"^data:[^,]*,", "", text.strip())
    text = re.sub(r"\s+", "", text).replace("-", "+").replace("_", "/")
    if len(text) % 4 == 1:
        raise ValueError("Truncated Base64: the length can never be valid")
    return text + "=" * (-len(text) % 4)

print(base64.b64decode(normalize_base64("SGVsbG8_Pg"), validate=True))
