# Building it in code
# Explained at https://base64solutions.com/guides/base64-image-in-json
# Expected output:
#   {"fileName": "pixel.png", "contentType": "image/png", "data": "iVBORw0KGgoAAAANS

import base64, json

png_bytes = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR4nGPwv6z9HwAFDwJNiWCsVgAAAABJRU5ErkJggg==")

payload = {
    "fileName": "pixel.png",
    "contentType": "image/png",
    "data": base64.b64encode(png_bytes).decode("ascii"),
}

print(json.dumps(payload)[:80])
