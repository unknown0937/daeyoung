"""Build index.html: resize images, embed them as base64, inject into src template."""
import base64, io, json, pathlib
from PIL import Image, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
A = ROOT / 'assets'
IMGS = {
    'wallpaper': ('wallpaper.jpg', 900), 'g1': ('gallery/1.jpg', 900), 'g2': ('gallery/2.jpg', 900),
    'g3': ('gallery/3.jpg', 900), 'g4': ('gallery/4.jpg', 900), 'g5': ('gallery/5.jpg', 900),
    'story': ('story.jpg', 900), 'selfie': ('selfie.jpg', 900), 'dyProfile': ('daeyoung-profile.jpg', 360),
    'wyProfile': ('wooyoung-profile.jpg', 360), 'wySelfie': ('wooyoung-selfie.jpg', 900),
    't1': ('trash/1.jpg', 900), 't2': ('trash/2.jpg', 900), 't3': ('trash/3.jpg', 900),
    'post1': ('post-1.jpg', 900), 'post2': ('post-2.jpg', 900), 'gumiProfile': ('gumi-profile.jpg', 360), 'sakuyaProfile': ('sakuya-profile.jpg', 360), 'sionProfile': ('sion-profile.jpg', 360), 'raewonProfile': ('raewon-profile.jpg', 200), 'suaProfile': ('sua-profile.jpg', 200), 'sakuyaPost': ('sakuya-post.jpg', 900), 'mijiSky': ('miji-sky.jpg', 600), 'mijiProfile': ('miji-profile.jpg', 360), 'ryeowonIg': ('ryeowon-ig.jpg', 360), 'mijiCurtain': ('miji-curtain.jpg', 600),
}

def enc(path, edge):
    im = ImageOps.exif_transpose(Image.open(path)).convert('RGB')
    im.thumbnail((edge, edge), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'JPEG', quality=78, optimize=True, progressive=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()

imgs = {k: enc(A / f, e) for k, (f, e) in IMGS.items()}
src = (ROOT / 'build' / 'app.html').read_text(encoding='utf-8')
data = (ROOT / 'build' / 'data.js').read_text(encoding='utf-8')
js = (ROOT / 'build' / 'app.js').read_text(encoding='utf-8')
out = src.replace('/*@DATA@*/', data).replace('/*@APP@*/', js).replace('/*@IMAGES@*/', 'const IMG = ' + json.dumps(imgs) + ';')
(ROOT / 'index.html').write_text(out, encoding='utf-8')
print('index.html', round(len(out.encode()) / 1024), 'KB')
