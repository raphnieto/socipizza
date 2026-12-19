# One-time / on-demand: shrink oversized originals and make 480w + 960w copies for srcset.
# Run locally after adding images:  python3 scripts/gen-images.py
import glob, os
from PIL import Image
ROOT = 'public/images'
for f in glob.glob(f'{ROOT}/**/*.webp', recursive=True):
    if '/_w/' in f: continue
    im = Image.open(f); w, h = im.size
    if w > 1600:  # cap originals at 1600px wide
        im2 = im.resize((1600, round(h * 1600 / w)), Image.LANCZOS)
        tmp = f + '.tmp.webp'; im2.save(tmp, 'WEBP', quality=80, method=6)
        if os.path.getsize(tmp) < os.path.getsize(f): os.replace(tmp, f); im = im2; w, h = im.size
        else: os.remove(tmp)
    rel = os.path.relpath(f, ROOT)
    for tw in (480, 720, 960):
        if w <= tw * 1.15: continue
        out = os.path.join(ROOT, '_w', str(tw), rel)
        if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(f): continue
        os.makedirs(os.path.dirname(out), exist_ok=True)
        im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB').resize((tw, round(h * tw / w)), Image.LANCZOS).save(out, 'WEBP', quality=78, method=6)
