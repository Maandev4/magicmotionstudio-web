"""Blog posts (Phase 1 step 5): smaller webp versions (640/1080 px) of each rolled-out post's first image, for srcset.
The original file and its src stay exactly as live. Usage: python3 scripts/post-images.py"""
import json, os, re
from PIL import Image
roll = json.load(open('content/blog-rollout.json'))
paths = [p for k, v in roll.items() if not k.startswith('_') for p in v]
os.makedirs('public/blog-img', exist_ok=True)
for p in paths:
    d = json.load(open(f"content/posts/{p.strip('/')}.json"))
    m = re.search(r'<img[^>]*\bsrc="(/wp-content/uploads/[^"]+\.(?:jpe?g|png|webp))"', ''.join(s['html'] for s in d['sections']))
    if not m:
        print(p, 'no image'); continue
    src = m.group(1); f = 'public' + src
    if not os.path.exists(f):
        print(p, 'missing file', src); continue
    im = Image.open(f).convert('RGB'); base = os.path.splitext(os.path.basename(src))[0]
    out = []
    for w in (640, 1080):
        if im.width <= w: continue
        o = f'public/blog-img/{base}-{w}.webp'
        im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(o, 'WEBP', quality=55 if w == 640 else 74, method=6)
        out.append(f'{w}:{os.path.getsize(o)//1024}KB')
    print(p, src.split('/')[-1], f'{im.width}px {os.path.getsize(f)//1024}KB ->', ', '.join(out))
