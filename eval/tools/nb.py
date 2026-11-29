"""Generate one image with Nano Banana 2 (gemini-3.1-flash-image).

usage: GEMINI_API_KEY=... python3 -I eval/tools/nb.py <prompt.txt> <out.png> [reference.jpg ...]
References go first, in order, so the prompt can call them Image 1, Image 2.
"""

import base64
import json
import os
import sys
import urllib.request

MODEL = "gemini-3.1-flash-image"


def main() -> None:
    if len(sys.argv) < 3:
        sys.exit(__doc__)
    prompt, out, refs = open(sys.argv[1]).read(), sys.argv[2], sys.argv[3:]
    parts = [
        {"inline_data": {"mime_type": "image/jpeg", "data": base64.b64encode(open(r, "rb").read()).decode()}}
        for r in refs
    ] + [{"text": prompt}]
    body = {
        "contents": [{"parts": parts}],
        "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"imageSize": "2K"}},
    }
    req = urllib.request.Request(
        f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent",
        data=json.dumps(body).encode(),
        headers={"Content-Type": "application/json", "x-goog-api-key": os.environ["GEMINI_API_KEY"]},
    )
    reply = json.load(urllib.request.urlopen(req, timeout=300))
    for part in reply["candidates"][0]["content"]["parts"]:
        if "inlineData" in part:
            open(out, "wb").write(base64.b64decode(part["inlineData"]["data"]))
            print(out)
            return
    sys.exit(f"no image in reply: {json.dumps(reply)[:500]}")


if __name__ == "__main__":
    main()
